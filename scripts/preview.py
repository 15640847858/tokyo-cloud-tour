#!/usr/bin/env python3
"""Prepare the static files used by the production layout and serve locally."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def prepare(destination):
    for name in ("index.html", "cabin.html"):
        shutil.copy2(ROOT / name, destination / name)
    for source, target in (("builders_src.js", "builders.js"),
                           ("builders2_src.js", "builders2.js"),
                           ("airports_src.js", "airports.js"),
                           ("audio_src.js", "audio.js"),
                           ("news_src.js", "news.js")):
        shutil.copy2(ROOT / source, destination / target)
    data = ROOT / "data"
    for pattern in ("info_*.json", "i18n_ui.js", "narr_ui.js", "news.json", "favicon.svg"):
        for source in data.glob(pattern):
            shutil.copy2(source, destination / source.name)
    info = json.loads((data / "info.json").read_text())
    items = list(info.items())
    mid = (len(items) + 1) // 2
    for name, part in (("info.json", items[:mid]), ("info2.json", items[mid:])):
        (destination / name).write_text(json.dumps(dict(part), ensure_ascii=False))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="tokyo-atlas-") as directory:
        prepare(Path(directory))
        handler = partial(SimpleHTTPRequestHandler, directory=directory)
        with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
            print(f"Preview at http://127.0.0.1:{args.port}", flush=True)
            server.serve_forever()


if __name__ == "__main__":
    main()
