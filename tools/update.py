"""Rebuild the local or public paper library using verified source caches."""
from __future__ import annotations
import argparse
import concurrent.futures
import contextlib
import json
import os
from pathlib import Path
import random
import re
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "work"
DEPS = WORK / "deps"
PARQUET = ("cvpr2026 iclr2026 icml2026 cvpr2025 iccv2025 eccv2026 iclr2025 "
           "icml2025 neurips2025 acl2026 acl2025 emnlp2025 emnlp2026").split()
AI = "AAAI2025 AAAI2026 NeurIPS2026 CVPR2026 ICML2026 ICLR2026 ICCV2025".split()
HF = "https://huggingface.co/datasets/"


def read(path):
    return json.loads(path.read_text("utf8"))


def write(path, value):
    tmp = path.with_name(path.name + ".new")
    tmp.write_text(json.dumps(value, ensure_ascii=False), encoding="utf8")
    tmp.replace(path)


def setup(args):
    if DEPS.is_dir() and (os.name == "nt" or args.bootstrap or any(DEPS.glob("*.so"))):
        sys.path.insert(0, str(DEPS))
        os.environ["PYTHONPATH"] = os.pathsep.join(filter(None, [str(DEPS), os.getenv("PYTHONPATH")]))
    if args.bootstrap:
        probe = "import duckdb,requests,PIL,pymupdf,numpy"
        if subprocess.run([sys.executable, "-c", probe], capture_output=True).returncode:
            if args.offline:
                raise RuntimeError("首次安装依赖需要联网。请联网运行一次更新资料库.cmd")
            if os.getenv("ATLAS_DEPS_RETRY"):
                raise RuntimeError("依赖加载失败。请检查 Python 版本与环境。")
            subprocess.run([sys.executable, "-m", "pip", "install", "--target", str(DEPS),
                            "--upgrade", "--only-binary=:all:", "-r", "requirements.txt"], check=True)
            os.environ["ATLAS_DEPS_RETRY"] = "1"
            os.execv(sys.executable, [sys.executable, "-X", "utf8", *sys.argv])


@contextlib.contextmanager
def lock():
    """OS lock is automatically released on interruption."""
    with (WORK / "update.lock").open("a+b") as fh:
        if os.name == "nt":
            import msvcrt
            fh.seek(0)
            msvcrt.locking(fh.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(fh, fcntl.LOCK_EX | fcntl.LOCK_NB)
        yield


def feeds(public):
    from build import OFFICIAL
    from gallery import SOURCE
    for k in PARQUET:
        v, y = k[:-4], k[-4:]
        yield k + ".parquet", HF + f"mengdanzhu/top_conference_paper_2024_2026/resolve/main/{v}/{y}/{v}_{y}.parquet"
    for k in AI:
        yield k + ".pq", HF + f"ai-conferences/{k}/resolve/main/data/train-00000-of-00001.parquet"
    if public:
        yield "public27.pq", HF + "nielsr/iclr-2027-reviews/resolve/main/data/submissions.parquet"
    for v, host in OFFICIAL.items():
        for y in ([2026] if v == "eccv" else [2025] if v == "iccv" else [2025, 2026]):
            yield v + str(y), f"https://{host}/static/virtual/data/{v}-{y}-orals-posters.json"
    yield "refdata", SOURCE


def verify_source(tmp, name):
    if name.endswith((".pq", ".parquet")):
        import duckdb
        with duckdb.connect() as db:
            r = db.read_parquet(str(tmp))
            cols = {"title", "abstract"}
            if name == "public27.pq":
                cols.update(["id", "license"])
            elif name.endswith(".parquet"):
                cols.update(["authors", "source_url", "pdf_url", "venue_short"])
            else:
                cols.add("authors")
            if not cols.issubset(r.columns) or r.count("*").fetchall()[0][0] < 500:
                raise ValueError("Incomplete Parquet")
    elif name == "refdata":
        rows = json.JSONDecoder().raw_decode(tmp.read_text("utf8").split("=", 1)[1].lstrip())[0]
        if len(rows) < 1000 or not all(isinstance(row.get("image"), str) for row in rows):
            raise ValueError("Gallery format changed")
    else:
        rows = read(tmp)["results"]
        if not rows or not all("name" in r and "authors" in r for r in rows):
            raise ValueError("Incomplete event feed")


def refresh(item):
    import requests
    name, url = item
    cache = WORK / name
    state = WORK / "http" / (name + ".json")
    headers = read(state) if state.is_file() and cache.is_file() else {}
    tmp = WORK / (name + ".download")
    try:
        with requests.get(url, headers=headers, stream=True, timeout=(12, 80)) as r:
            if r.status_code == 304 and cache.is_file():
                return "unchanged"
            r.raise_for_status()
            with tmp.open("wb") as fh:
                for block in r.iter_content(131072):
                    fh.write(block)
                    if fh.tell() > 160 * 1024**2:
                        raise ValueError("Source too large")
            verify_source(tmp, name)
            tmp.replace(cache)
            validators = {"If-None-Match": r.headers.get("ETag"),
                          "If-Modified-Since": r.headers.get("Last-Modified")}
            write(state, {k: v for k, v in validators.items() if v})
            return "received"
    except Exception as e:
        print("沿用缓存" if cache.exists() else "源不可用", name, str(e)[:120], flush=True)
        return "failed"
    finally:
        tmp.unlink(missing_ok=True)


def sync(public):
    import iclr27
    import multimedia
    (WORK / "http").mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        results = list(pool.map(refresh, feeds(public)))
    if all(r == "failed" for r in results):
        raise RuntimeError("全部数据源请求失败，未发布新版本")
    print("数据源已接收", results.count("received"), "未变更", results.count("unchanged"),
          "未刷新", results.count("failed"), flush=True)
    try:
        iclr27.main()
    except Exception as e:
        if not iclr27.INDEX.exists() or not iclr27.META.exists():
            raise
        print("ICLR 2027 沿用上一版", str(e)[:120], flush=True)
    for venue in ("MM", "ICME"):
        for year in (2025, 2026):
            path = WORK / f"{venue}{year}.json"
            try:
                multimedia.collect(venue, year)
            except Exception as e:
                if not path.exists():
                    raise
                print("Crossref 沿用缓存", path.name, str(e)[:120], flush=True)
    # Enrichment is optional. Restore its previous cache on timeout or invalid response.
    path = WORK / "openalex.json"
    prev = read(path) if path.exists() else {}
    try:
        subprocess.run([sys.executable, "-u", "tools/enrich.py"], timeout=240, check=True)
        if not isinstance(read(path), dict):
            raise ValueError("Invalid OpenAlex data")
    except Exception as e:
        write(path, prev)
        print("OpenAlex 沿用缓存", str(e)[:120])


def assets(args):
    import gallery
    import papers
    import batch
    if not args.offline:
        if args.image_limit:
            gallery.populate(args.image_limit, workers=3)
        # At most one PDF per request, and no concurrent requests to arXiv.
        if args.pdf_limit:
            import preprints
            sources = ["iclr27", "acl2026", "emnlp2026", "eccv2026",
                       "acl2025", "emnlp2025", *AI, "MM2026", "ICME2026", "MM2025", "ICME2025"]
            random.Random(int(time.time() // 21600)).shuffle(sources)
            queues = []
            existing = {f.stem for f in papers.PDF.glob("*.pdf")}
            for src in sources:
                try:
                    if src in AI or src.startswith(("MM", "ICME")):
                        if src in AI:
                            import duckdb
                            entries = duckdb.execute("select title,arxiv_id from read_parquet(?)",
                                                     [str(WORK / (src + ".pq"))]).fetchall()
                        else:
                            entries = preprints.picks(src)
                        rows = [dict(title=t, year=int(src[-4:]), venue=src[:-4],
                                     url="https://export.arxiv.org/pdf/" + a)
                                for t, a in entries if re.fullmatch(r"\d{4}\.\d{4,5}(?:v\d+)?", a or "")
                                and papers.localkey(t) not in existing]
                        rows.sort(key=gallery.priority, reverse=True)
                    else:
                        rows = papers.choose(src, args.pdf_limit)
                    if rows:
                        queues.append(iter(rows[:args.pdf_limit]))
                except Exception as e:
                    print("跳过 PDF 来源", src, str(e)[:90])
            papers.PDF.mkdir(exist_ok=True)
            attempts = 0
            while queues and attempts < args.pdf_limit:
                q = queues.pop(0)
                p = next(q, None)
                if not p:
                    continue
                queues.append(q)
                attempts += 1
                print("PDF", attempts, papers.download(p), p["title"][:55], flush=True)
                if p["url"].startswith("https://export.arxiv.org/"):
                    time.sleep(3.2)
    batch.run(workers=2)


def validate(stage, public, previous):
    meta = read(stage / "manifest.json")
    counts = meta["counts"]
    if meta["public"] != public or counts["index"] < 95000 or counts["withScores"] < 35000:
        raise ValueError("索引规模或公开范围异常")
    required = {k[:-4].upper() + k[-4:] for k in PARQUET + AI}
    required.update({"MM2025", "MM2026", "ICME2025", "ICME2026", "ICLR2027"})
    if required - {k.upper() for k in counts["by_venue"]}:
        raise ValueError("部分会议缺失")
    if previous.exists():
        previous_meta = read(previous)
        if previous_meta.get("public") != public:
            raise ValueError("不能混用公开版与本地版目录")
        old = previous_meta["counts"]
        for key in ("index", "art", "withScores"):
            if counts[key] < old[key] * .99:
                raise ValueError("数据量异常下降 " + key)
    def payload(file, prefix, suffix):
        text = file.read_text("utf8")
        if not text.startswith(prefix) or not text.endswith(suffix):
            raise ValueError(str(file))
        return json.loads(text[len(prefix):-len(suffix)])
    home = payload(stage / "atlas.js", "window.ATLAS=", ";")["home"]
    ids = {p["id"] for p in home}
    for name in meta["files"]:
        ids.update(p["id"] for p in payload(stage / name, "window.appendPapers(", ");"))
    if len(ids) != counts["index"] or not (stage / "stamp.js").exists():
        raise ValueError("分页不完整或论文重复")
    total = sum(len(payload(f, "window.loadText(", ");")) for f in (stage / "abstracts").glob("*.js"))
    if total != counts["withAbstract"]:
        raise ValueError("摘要不完整")
    for p in home:
        for a in p.get("art", []):
            if public and a["f"].startswith("https://static.topconf-paper-figure-gallery.cn/"):
                continue
            if not a["f"].startswith("assets/") or not Path(a["f"]).is_file():
                raise ValueError("缺少本地图表 " + a["f"])
    print("校验完成", counts["index"], "篇", counts["art"], "张", flush=True)


def run(args, target):
    WORK.mkdir(exist_ok=True)
    with lock():
        # Restore an interrupted publish before attempting any network operations.
        backup = target.with_name("." + target.name + ".atlas-previous")
        if backup.exists():
            if not (backup / "manifest.json").is_file() or backup.is_symlink():
                raise RuntimeError("备份位置已被占用 " + str(backup))
            if not target.exists():
                backup.replace(target)
            else:
                raise RuntimeError("存在上次未清理的备份 " + str(backup))
        if not args.offline:
            sync(args.public)
        for name in ("iclr27.json", "iclr27_manifest.json", "refdata"):
            if not (WORK / name).is_file():
                raise RuntimeError("缺少缓存 " + name)
        if args.public:
            if not Path("data/released-crops.json").is_file() or not (WORK / "public27.pq").exists():
                raise RuntimeError("缺少公开版授权记录或 ICLR 2027 公开数据")
        else:
            assets(args)
        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=".atlas-", dir=target.parent) as tmp:
            stage = Path(tmp) / "new"
            cmd = [sys.executable, "-u", "tools/build.py"] + (["--public"] if args.public else [])
            subprocess.run(cmd, env={**os.environ, "ATLAS_TARGET": str(stage)}, check=True)
            validate(stage, args.public, target / "manifest.json")
            if target.exists():
                if any(target.iterdir()):
                    target.replace(backup)
                else:
                    target.rmdir()
            try:
                stage.replace(target)
            except BaseException:
                if backup.exists():
                    backup.replace(target)
                raise
            if backup.exists():
                shutil.rmtree(backup, ignore_errors=True)
        print("更新成功，请刷新网页", target, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--public", action="store_true", help="Build public assets from the existing release list. No PDF downloads.")
    parser.add_argument("--loop", action="store_true", help="Repeat every six hours until Ctrl+C.")
    parser.add_argument("--offline", action="store_true", help="Use local caches only.")
    parser.add_argument("--dry-run", action="store_true", help="Print the plan without changing files or accessing the network.")
    parser.add_argument("--pdf-limit", type=int, default=8, help="Local PDF requests per round, default 8.")
    parser.add_argument("--image-limit", type=int, default=60, help="Local gallery requests per round, default 60.")
    parser.add_argument("--bootstrap", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args()
    os.chdir(ROOT)
    target = Path(os.getenv("ATLAS_TARGET", "data/public" if args.public else "data/local")).resolve()
    if target in (ROOT, WORK, ROOT / "data", ROOT / "assets") or (target.exists() and
            (not target.is_dir() or (any(target.iterdir()) and not (target / "manifest.json").is_file()))):
        parser.error("目标目录必须为空或已有资料库 manifest.json")
    if (target / "manifest.json").is_file():
        original = read(target / "manifest.json")
        if original.get("public") != args.public or not (target / "atlas.js").is_file():
            parser.error("目标不是匹配的本地版或公开版，未更改文件")
    if min(args.pdf_limit, args.image_limit) < 0:
        parser.error("下载数量不能为负数")
    print("公开版" if args.public else "本地版", target, "离线" if args.offline else "联网",
          "每 6 小时" if args.loop else "单次", "PDF 请求上限",
          0 if args.public or args.offline else args.pdf_limit, flush=True)
    if args.dry_run:
        return 0
    setup(args)
    while True:
        start = time.monotonic()
        try:
            run(args, target)
        except Exception as e:
            print("更新失败，保留原版", str(e)[:500], file=sys.stderr, flush=True)
            if not args.loop:
                return 1
        if not args.loop:
            return 0
        time.sleep(max(60, 21600 - (time.monotonic() - start)))


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("已停止更新")
