"""Build the plugin icon directly from the original transparent Miracle logo.

The source is assets/logo-miracle.png (2048x2048 RGBA). DSH rejects plugin
icons at or above 256 KiB, so the icon embeds a full-resolution, 256-colour
palette-compressed copy of that source image. No resize, no crop, no screenshot,
no background, no filter, and no gold glow are applied.
"""
from pathlib import Path
import base64
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "assets" / "logo-miracle.png"
DERIVED = ROOT / "assets" / "icon-miracle-2048.png"
ICON = ROOT / "icon.svg"
LIMIT_BYTES = 256 * 1024


def main() -> None:
    with Image.open(SOURCE) as im:
        rgba = im.convert("RGBA")
    # Full source resolution; palette compression keeps the embedded SVG under DSH's 256 KiB limit.
    quantized = rgba.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    quantized.save(DERIVED, format="PNG", optimize=True, compress_level=9)
    raw = DERIVED.read_bytes()
    uri = base64.b64encode(raw).decode("ascii")
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
  <image x="1" y="1" width="34" height="34" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,{uri}"/>
</svg>
'''
    data = svg.encode("utf-8")
    if len(data) >= LIMIT_BYTES:
        raise SystemExit(f"icon.svg would be {len(data)} bytes, over the {LIMIT_BYTES}-byte DSH limit")
    ICON.write_bytes(data)
    print(f"source: {SOURCE.name} 2048x2048 RGBA, {SOURCE.stat().st_size} bytes")
    print(f"{DERIVED.name}: {len(raw)} bytes, 2048x2048, 256-colour palette, transparent background")
    print(f"icon.svg: {len(data)} bytes ({len(data) / 1024:.1f} KiB, limit {LIMIT_BYTES // 1024} KiB), no filter/no background")


if __name__ == "__main__":
    main()
