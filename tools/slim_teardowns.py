#!/usr/bin/env python3
"""Make teardown pages light: move base64 images out of the HTML.

For every teardowns/**/*.html that still has `data:image/...;base64,` URIs:
  * each distinct image is written once to `<slug>_assets/NN.<ext>` next to the page
    (NN = order of first appearance in the page, so the result is deterministic);
  * PNG/JPEG larger than MIN_CONVERT bytes are re-encoded to WebP (quality 80,
    same pixel size, EXIF rotation applied, ICC profile kept) when that is
    noticeably smaller; otherwise the original bytes are kept unchanged;
  * existing WebP/GIF are written as is (no second lossy pass);
  * tiny images (< KEEP_INLINE bytes) stay inline - a request costs more than they do;
  * the URI in the page is replaced with the relative path;
  * every <img> after the first EAGER_IMAGES gets loading="lazy" decoding="async"
    (attributes that already exist are left alone).
Inline CSS (data:text/css) and all text are untouched.

Usage (from the repo root):
    python tools/slim_teardowns.py            # convert in place, print a size report
    python tools/slim_teardowns.py --report   # only print the size report
A page without data:image URIs is only checked for lazy attributes, so re-running is safe.
Needs Pillow with WebP support.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import io
import re
import shutil
import statistics
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TEARDOWNS = ROOT / "teardowns"

WEBP_QUALITY = 80
WEBP_METHOD = 6
MIN_CONVERT = 20 * 1024     # smaller PNG/JPEG are kept in their own format
KEEP_INLINE = 2 * 1024      # decoded size below which an image stays a data URI
GAIN = 0.90                 # WebP is used only if it is < 90% of the original
EAGER_IMAGES = 2            # first images of the page (first screen) stay eager

DATA_URI = re.compile(rb"data:image/(png|jpe?g|webp|gif);base64,([A-Za-z0-9+/=\s]+)")
IMG_TAG = re.compile(rb"<img\b[^>]*>", re.I)
EXT = {b"png": "png", b"jpeg": "jpg", b"jpg": "jpg", b"webp": "webp", b"gif": "gif"}


def encode(kind: bytes, raw: bytes) -> tuple[str, bytes]:
    """Return (extension, bytes) for one decoded image."""
    ext = EXT[kind]
    if ext not in ("png", "jpg") or len(raw) < MIN_CONVERT:
        return ext, raw
    try:
        im = Image.open(io.BytesIO(raw))
        im.load()
    except Exception:
        return ext, raw
    if getattr(im, "is_animated", False):
        return ext, raw
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im)  # browsers honour EXIF rotation in JPEG; WebP has none
    if im.mode == "P":
        im = im.convert("RGBA" if "transparency" in im.info else "RGB")
    elif im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGBA" if "A" in im.mode else "RGB")
    opts = {"method": WEBP_METHOD}
    if icc:
        opts["icc_profile"] = icc
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=WEBP_QUALITY, **opts)
    best = buf.getvalue()
    if ext == "png":  # flat graphics are often smaller (and exact) as lossless WebP
        buf = io.BytesIO()
        im.save(buf, "WEBP", lossless=True, quality=100, **opts)
        if len(buf.getvalue()) <= len(best) * 1.1:
            best = buf.getvalue()
    if len(best) < len(raw) * GAIN:
        return "webp", best
    return ext, raw


def add_lazy(html: bytes) -> bytes:
    count = 0

    def fix(m: re.Match) -> bytes:
        nonlocal count
        count += 1
        tag = m.group(0)
        if count <= EAGER_IMAGES:
            return tag
        extra = b""
        if not re.search(rb"\sloading\s*=", tag, re.I):
            extra += b' loading="lazy"'
        if not re.search(rb"\sdecoding\s*=", tag, re.I):
            extra += b' decoding="async"'
        if not extra:
            return tag
        return tag[:4] + extra + tag[4:]  # right after "<img"

    return IMG_TAG.sub(fix, html)


def slim(page: Path) -> dict:
    html = page.read_bytes()
    before = len(html)
    assets = page.with_name(page.stem + "_assets")
    names: dict[bytes, str] = {}
    files: dict[str, bytes] = {}

    def repl(m: re.Match) -> bytes:
        b64 = re.sub(rb"\s+", b"", m.group(2))
        raw = base64.b64decode(b64)
        if len(raw) < KEEP_INLINE:
            return m.group(0)
        key = hashlib.sha1(raw).digest()
        if key not in names:
            ext, data = encode(m.group(1).lower(), raw)
            name = f"{len(names) + 1:02d}.{ext}"
            names[key] = name
            files[name] = data
        return f"{assets.name}/{names[key]}".encode()

    new = DATA_URI.sub(repl, html)
    if files:  # fresh conversion: rebuild the asset folder from scratch
        if assets.exists():
            shutil.rmtree(assets)
        assets.mkdir()
        for name, data in files.items():
            (assets / name).write_bytes(data)
    new = add_lazy(new)
    if new != html:
        page.write_bytes(new)
    return {"page": page.relative_to(ROOT).as_posix(), "before": before}


def weight(page: Path) -> tuple[int, int]:
    """(html bytes, html + its asset folder bytes)"""
    h = page.stat().st_size
    assets = page.with_name(page.stem + "_assets")
    a = sum(f.stat().st_size for f in assets.iterdir()) if assets.is_dir() else 0
    return h, h + a


def mb(n: float) -> str:
    return f"{n / 1048576:.2f} MB"


def report(pages: list[Path], before: dict[str, int] | None) -> None:
    rows = [(p.relative_to(ROOT).as_posix(), *weight(p)) for p in pages]
    html = [r[1] for r in rows]
    total = [r[2] for r in rows]
    print(f"pages: {len(rows)}")
    if before:
        b = list(before.values())
        print(f"before  html: total {mb(sum(b))}, median {mb(statistics.median(b))}, max {mb(max(b))}")
    print(f"after   html: total {mb(sum(html))}, median {mb(statistics.median(html))}, max {mb(max(html))}")
    print(f"after   html+images: total {mb(sum(total))}, median {mb(statistics.median(total))}, max {mb(max(total))}")
    print("largest html now:")
    for name, h, t in sorted(rows, key=lambda r: -r[1])[:5]:
        print(f"  {mb(h):>10}  (with images {mb(t)})  {name}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--report", action="store_true", help="only print sizes, change nothing")
    args = ap.parse_args()
    pages = sorted(p for p in TEARDOWNS.rglob("*.html"))
    if not pages:
        print("no teardown pages found (sparse checkout? run: git sparse-checkout add teardowns)")
        return 1
    if args.report:
        report(pages, None)
        return 0
    with ProcessPoolExecutor() as ex:
        results = list(ex.map(slim, pages))
    report(pages, {r["page"]: r["before"] for r in results})
    return 0


if __name__ == "__main__":
    sys.exit(main())
