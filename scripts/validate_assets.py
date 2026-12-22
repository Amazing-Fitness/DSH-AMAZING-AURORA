"""Validate self-contained SVG artwork, image fixtures and JSON manifests."""
from pathlib import Path
from lxml import etree
from PIL import Image
import json

ROOT = Path(__file__).resolve().parent.parent
for rel, expected_size in (("docs/preview.svg", ("640", "300")), ("icon.svg", ("36", "36"))):
    tree = etree.parse(str(ROOT / rel))
    root = tree.getroot()
    assert root.tag == "{http://www.w3.org/2000/svg}svg"
    assert (root.get("width"), root.get("height")) == expected_size
    raw = (ROOT / rel).read_text(encoding="utf-8").lower()
    assert all(("<" + tag) not in raw for tag in ("script", "style", "foreignobject", "animate")), rel
    print("SVG_OK", rel, expected_size, (ROOT / rel).stat().st_size)
im = Image.open(ROOT / "examples/custom-feed-demo.gif")
assert im.format == "GIF" and im.size == (640, 400) and getattr(im, "n_frames", 1) == 36
print("IMAGE_OK examples/custom-feed-demo.gif", im.format, im.size, im.n_frames)
for rel in ("package.json", "locale/zh.json", "locale/en.json", "examples/custom-transition-example.json", "examples/custom-transition-template.json"):
    data = json.loads((ROOT / rel).read_text(encoding="utf-8"))
    assert isinstance(data, dict)
    print("JSON_OK", rel)
print("README_BYTES", (ROOT / "README.md").stat().st_size)
