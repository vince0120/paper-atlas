"""Export a public repository or a static Pages site into a fresh directory.

Requires only Python's standard library. Run from a local or public checkout.
"""
from __future__ import annotations

import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = "data/public/"
CC = "https://creativecommons.org/licenses/by/4.0/"
EXTERNAL = re.compile(r"https://static\.topconf-paper-figure-gallery\.cn/images/[a-z]+/final/[-A-Za-z0-9_.]+\.jpg")
CROP = re.compile(r"assets/papers/([0-9a-f]{16})/((?:figure|table)\d+\.webp)")
PRIVATE = re.compile(rb"(?i)(?:\b[a-z]:[\\/]+(?:users|zpm|programdata|windows)[\\/]|"
                     rb"/(?:Users|home)/[^/\s]+/\.codex|file:///[A-Za-z]:/|"
                     rb"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|github_pat_[A-Za-z0-9_]{40,})")
FRONT = ("app.js projects.js planner.js planner.css bilingual-content.js bilingual.css style.css hero.png hero.webp hud.svg vz.svg v.svg "
         "data/writing.js start/index.html start/landing.js start/landing.css").split()
SCREENSHOTS = ("cover.jpg", "gallery.jpg", "board.jpg", "plan.jpg")
SCREEN_HASHES = "docs/release-sha256.json"
LANG = ("i18n.js topics-en.js data/topics-en.js data/i18n.js data/writing-en.js "
        "data/notes-en.js notes-en.js").split()
SOURCE = ("requirements.txt .github/workflows/pages.yml .gitignore .gitattributes "
          "data/exclude.json data/figure-exclude.json data/table-exclude.json "
          "data/plots.json").split()
TOOLS = ("batch build corpus enrich extract gallery iclr27 multimedia papers "
         "preprints public_crops release topics update").split()


def require(test, message):
    if not test:
        raise ValueError(message)


def load(name):
    p = ROOT / name
    require(p.resolve() == p and p.is_file(), f"Missing file or unsafe path: {name}")
    b = p.read_bytes()
    if name.endswith(".webp"):
        require(b[:4] == b"RIFF" and b[8:12] == b"WEBP", f"Invalid WebP: {name}")
    elif name.endswith(".png"):
        require(b.startswith(b"\x89PNG\r\n\x1a\n"), "Invalid PNG")
    elif name.endswith(".jpg"):
        require(b.startswith(b"\xff\xd8\xff") and b.endswith(b"\xff\xd9"), f"Invalid JPEG: {name}")
    else:
        require(not PRIVATE.search(b), f"Possible private path or key in {name}")
        if name.startswith(PUBLIC):
            require(b"work/pdf/" not in b and b'"local":"work/' not in b,
                    f"Nonpublic reference in {name}")
    return b


def js(name, prefix, suffix):
    raw = load(PUBLIC + name)
    require(raw.startswith(prefix) and raw.endswith(suffix), f"Invalid wrapper: {name}")
    return raw, json.loads(raw[len(prefix):-len(suffix)])


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf8")


def documentation(public_checkout):
    """Never fill gaps in an incomplete review directory with local screenshots."""
    docs = {"docs/guide.md": load("docs/guide.md")}
    review = ROOT / "docs" / "release"
    from_repo = public_checkout and not review.exists()
    source = "docs/" if from_repo else "docs/release/"
    hashes = {}
    for name in SCREENSHOTS:
        raw = load(source + name)
        hashes[name] = hashlib.sha256(raw).hexdigest()
        docs["docs/" + name] = raw
    if from_repo:
        require(json.loads(load(SCREEN_HASHES)) == hashes,
                "Public screenshots differ from the approved release")
    elif not public_checkout:
        original = ROOT / "docs" / "gallery.jpg"
        if original.is_file():
            private_hash = hashlib.sha256(original.read_bytes()).hexdigest()
            require(private_hash not in hashes.values(), "Refusing to export the local gallery screenshot")
    docs[SCREEN_HASHES] = dump(hashes)
    return docs


def allowed_crops(home):
    allow = json.loads(load("data/public-allow.json"))
    receipts = json.loads(load("data/released-crops.json"))
    by_id = {}
    for receipt in receipts:
        title = receipt["title"]
        norm = re.sub("[^a-z0-9]", "", title.lower()) or title
        slug = hashlib.sha256(norm.encode("utf8")).hexdigest()[:16]
        by_id[slug] = receipt
    used = {}
    for p in home:
        for a in p.get("art", []):
            path = a["f"]
            require("local" not in a, f"Private PDF reference: {p['id']}")
            if EXTERNAL.fullmatch(path):
                continue
            match = CROP.fullmatch(path)
            require(match and p.get("a"), f"Invalid or unattributed crop: {path}")
            slug, file = match.groups()
            proof = allow[slug]
            receipt = by_id[slug]
            sha = receipt["sha256"]
            require(proof["license"] == a.get("license") == receipt.get("license") == CC
                    and proof["sha256"] == sha and a.get("sha") == sha[:12]
                    and re.fullmatch(r"[a-f0-9]{64}", sha)
                    and a["u"] == receipt["url"]
                    and a["u"].startswith(("https://aclanthology.org/", "https://export.arxiv.org/pdf/"))
                    and any(i["file"] == file and i["page"] == a["p"] for i in receipt["items"]),
                    f"No matching CC BY 4.0 receipt: {path}")
            used.setdefault(slug, set()).add(file)
    local = {f"assets/papers/{s}/{f}" for s, files in used.items() for f in files}
    trimmed = [dict(by_id[s], items=[i for i in by_id[s]["items"] if i["file"] in files])
               for s, files in used.items()]
    return local, {s: allow[s] for s in used}, trimmed


def export(dest, site):
    stats = Counter()

    def put(name, content=None):
        raw = load(name) if content is None else content
        p = dest / name
        p.parent.mkdir(exist_ok=True, parents=True)
        p.write_bytes(raw)
        stats["files"] += 1
        stats["bytes"] += len(raw)

    original = load("tools/library.html" if (ROOT / "tools/library.html").is_file() and (ROOT / "data/local").exists() else "index.html")
    public_checkout = (b"data/public/atlas.js" in original and b"data/local/" not in original
                       and not (ROOT / "data/local").exists())
    html = original.replace(b"data/local/atlas.js", b"data/public/atlas.js")
    require(b"data/public/atlas.js" in html and b"data/local/" not in html,
            "Cannot verify the public bootstrap script")
    put("index.html", html)
    put(".nojekyll", b"")
    for name in FRONT + [n for n in LANG if (ROOT / n).exists()]:
        put(name)
    # Check the complete source package even when only publishing static files.
    docs = documentation(public_checkout)
    if not site:
        for name, raw in docs.items():
            put(name, raw)

    _, atlas = js("atlas.js", b"window.ATLAS=", b";")
    meta = json.loads(load(PUBLIC + "manifest.json"))
    require(meta.get("public") is True and atlas.get("public") is True
            and atlas["counts"] == meta["counts"] and atlas["files"] == meta["files"],
            "Inconsistent or private index")
    local, allow, receipts = allowed_crops(atlas["home"])
    # Featured slots in the desktop snapshot may point to nonredistributable images.
    featured = [f for f in atlas.get("featured", []) if f in local or EXTERNAL.fullmatch(f)]
    atlas["featured"] = meta["featured"] = featured
    put(PUBLIC + "atlas.js", b"window.ATLAS=" + dump(atlas) + b";")
    put(PUBLIC + "manifest.json", dump(meta))
    put(PUBLIC + "stamp.js")
    for path in sorted(local):
        put(path)
    stats["licensed_crops"] = len(local)
    index = {p["id"] for p in atlas["home"]}
    for name in meta["files"]:
        require(re.fullmatch(r"catalog-\d{2,4}\.js", name), f"Unexpected shard: {name}")
        raw, records = js(name, b"window.appendPapers(", b");")
        require(all(not p.get("art") for p in records), "Unverified images in catalog")
        index.update(p["id"] for p in records)
        put(PUBLIC + name, raw)
    require(len(index) == meta["counts"]["index"], "Missing or duplicate paper IDs")
    total = 0
    for f in sorted((ROOT / PUBLIC / "abstracts").glob("*.js")):
        if re.fullmatch("[a-f0-9]{2}\\.js", f.name):
            name = "abstracts/" + f.name
            raw, records = js(name, b"window.loadText(", b");")
            require(records.keys() <= index, "Unreferenced abstract")
            total += len(records)
            put(PUBLIC + name, raw)
    require(total == meta["counts"]["withAbstract"], "Missing abstract shards")
    for entry in ("index.html", "start/index.html"):
        page = dest / entry
        markup = page.read_text("utf8")
        for name in re.findall(r"""<(?:img|script|link)\b[^>]*?\b(?:src|href)=["']([^"']+)["']""", markup, re.I):
            url = urlsplit(name)
            if url.scheme in ("https", "data"):
                continue
            resource = (page.parent / unquote(url.path)).resolve()
            require(resource.is_relative_to(dest.resolve()) and resource.is_file(),
                    f"Missing or unsafe page dependency in {entry}: {name}")
    if not site:
        for name in SOURCE + ["tools/" + tool + ".py" for tool in TOOLS]:
            if name == ".gitignore":
                rules = [f"!/assets/papers/{s}/" for s in allow]
                rules += ["/assets/papers/*/*"] + ["!/" + f for f in sorted(local)]
                put(name, load(name).rstrip() + b"\n" + ("\n".join(rules) + "\n").encode("utf8"))
            else:
                put(name)
        for name in ("README.md", "README.en.md", "LICENSE", "tests/smoke.cjs"):
            if (ROOT / name).exists():
                put(name)
        for f in sorted((ROOT / "data").glob("curated*.json")):
            if re.fullmatch(r"curated(?:27|CV|ICME|MM|W)(?:-en)?\.json", f.name):
                put("data/" + f.name)
        put("data/public-allow.json", dump(allow))
        put("data/released-crops.json", dump(receipts))
        put("data/featured.json", dump(featured))
    return dict(stats)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--out", type=Path, required=True, help="New or empty output folder")
    cli.add_argument("--site", action="store_true", help="Only files required at runtime")
    args = cli.parse_args()
    target = args.out.expanduser().resolve()
    if target.exists() and (not target.is_dir() or any(target.iterdir())):
        cli.error("Output folder must be empty")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".release-", dir=target.parent) as temp:
        staged = Path(temp) / "package"
        staged.mkdir()
        stats = export(staged, args.site)
        if target.exists():
            target.rmdir()
        os.replace(staged, target)
    print("Published files prepared:", target, stats)


if __name__ == "__main__":
    main()
