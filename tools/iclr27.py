"""Build ICLR 2027 submission/decision index from public OpenReview exports.

Usage: python tools/iclr27.py [--offline].  Update atomically, retaining
the last good JSON if validation or network access fails. Research use only.
"""
from __future__ import annotations

import argparse
import ast
import csv
import gzip
import hashlib
import json
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "work"
REPO = "ngocquanofficial/iclr2027-submissions"
SOURCE = "https://huggingface.co/datasets/" + REPO
API = "https://huggingface.co/api/datasets/" + REPO
CSV = WORK / "iclr27.csv.gz"
INDEX = WORK / "iclr27.json"
META = WORK / "iclr27_manifest.json"
KNOWN_SHA256 = "e44e9a968d1339399f86c1d44986c27b20450c7ebbac51b87b457db5fc3a3ad9"
KNOWN_REV = "063d1e8e2404221fee796fbeb90058763265818e"


def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for part in iter(lambda: fh.read(1 << 20), b""):
            h.update(part)
    return h.hexdigest()


def sync(offline):
    local_hash = digest(CSV) if CSV.exists() else None
    if offline:
        if local_hash == KNOWN_SHA256:
            return KNOWN_REV, local_hash, "2026-12-22T04:16:52.000Z"
        if META.exists():
            m = json.loads(META.read_text("utf-8"))
            if local_hash and m["sha256"] == local_hash:
                return m["revision"], local_hash, m["last_modified"]
        raise RuntimeError("No verified ICLR 2027 cache available")
    with requests.Session() as s:
        s.mount("https://", HTTPAdapter(max_retries=Retry(
            total=2, backoff_factor=1, status_forcelist=[429, 502, 503, 504])))

        def read_api(path):
            r = s.get(API + path, timeout=(10, 30))
            r.raise_for_status()
            return r.json()

        meta = read_api("")
        revision = meta["sha"]
        tree = read_api("/tree/" + revision + "/data")
        item = next(x for x in tree if x["path"] == "data/papers_full.csv.gz")
        expected = item["lfs"]["oid"]
        if local_hash != expected:
            dest = CSV.with_suffix(".gz.part")
            url = f"{SOURCE}/resolve/{revision}/{item['path']}"
            with s.get(url, stream=True, timeout=(15, 90)) as r:
                r.raise_for_status()
                with dest.open("wb") as f:
                    for chunk in r.iter_content(131072):
                        f.write(chunk)
            if dest.stat().st_size != item["size"] or digest(dest) != expected:
                raise ValueError("ICLR 2027 data checksum failed")
            dest.replace(CSV)
        return revision, expected, meta["lastModified"]


def names(raw):
    # OpenReview rows store semicolon-separated profile dictionaries. Retain
    # only published names, never profile IDs or additional contact details.
    if not raw.startswith("{"):
        return raw.strip() if not raw.startswith("[") else ""
    result = []
    for item in re.split(r"(?<=\});\s*(?=\{)", raw):
        try:
            obj = ast.literal_eval(item)
        except (ValueError, SyntaxError):
            continue
        if isinstance(obj, dict) and isinstance(obj.get("fullname"), str):
            result.append(obj["fullname"].strip())
    return ", ".join(x for x in result if x)


def scores(raw):
    values = [int(s.strip()) for s in raw.split(";") if s.strip()]
    if any(not 1 <= x <= 4 for x in values):
        raise ValueError("Unexpected ICLR 2027 rating scale")
    return values


def records():
    seen = set()
    with gzip.open(CSV, "rt", encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            forum = row["forum"]
            if forum in seen or not re.fullmatch(r"[0-9a-zA-Z_-]{7,20}", forum):
                raise ValueError("Missing or repeated forum ID")
            seen.add(forum)
            # All papers with a decision retain the old under_review venue
            # in this export. Explicit decision takes precedence.
            status = row["decision"].strip() or {
                "withdrawn": "Withdrawn", "desk_rejected": "Desk Reject"
            }.get(row["status"], "Unknown")
            if status not in {"Accept", "Conditional Accept", "Reject", "Withdrawn", "Desk Reject", "Unknown"}:
                raise ValueError("Unexpected ICLR 2027 decision: " + status)
            pdf_path = f"pdfs/{forum[0].lower()}/{forum}.pdf"
            ratings = scores(row["ratings"])
            if len(ratings) != int(row["n_reviews"] or 0):
                raise ValueError("Review count mismatch for " + forum)
            yield {
                "forum": forum, "title": row["title"].strip(),
                "abstract": row["abstract"].strip(), "authors": names(row["authors"]),
                "url": "https://openreview.net/forum?id=" + forum,
                "pdf": "https://openreview.net/pdf?id=" + forum,
                "pdf_mirror": f"{SOURCE}/resolve/main/{pdf_path}" if row["pdf_path"] == pdf_path else "",
                "ratings": ratings, "ratings_initial": scores(row["ratings_initial"]),
                "status": status, "keywords": row["keywords"].strip(), "source": SOURCE,
                "primary_area": row["primary_area"].strip(), "tldr": row["tldr"].strip(),
            }


def main(offline=False):
    WORK.mkdir(exist_ok=True)
    revision, sha, date = sync(offline)
    counts = Counter()
    n = Counter()
    path = INDEX.with_suffix(".json.part")
    with path.open("w", encoding="utf-8", buffering=4 << 20, newline="\n") as f:
        f.write("[")
        for i, row in enumerate(records()):
            counts[row["status"]] += 1
            n["papers"] += 1
            for key in ("abstract", "title", "tldr", "authors", "ratings", "ratings_initial", "pdf_mirror"):
                n[key] += bool(row[key])
            for key in ("ratings", "ratings_initial"):
                n[key + "_count"] += len(row[key])
            if i:
                f.write(",\n")
            f.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")))
        f.write("]\n")
    if n["papers"] < 42000 or n["title"] != n["papers"] or counts["Accept"] < 10000:
        raise ValueError("ICLR 2027 export incomplete. Last index retained.")
    info = {
        "source": SOURCE, "revision": revision, "last_modified": date,
        "sha256": sha, "output_sha256": digest(path),
        "checked": datetime.now(timezone.utc).isoformat(),
        "counts": counts, "coverage": n,
    }
    if sha == KNOWN_SHA256:
        info.update(initial_snapshot="2026-11-06", decision_snapshot="2026-12-21")
    tmp = META.with_suffix(".json.part")
    tmp.write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")
    path.replace(INDEX)
    tmp.replace(META)
    print("ICLR 2027:", dict(counts), dict(n))
    return info


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true", help="Use the verified local source")
    main(parser.parse_args().offline)
