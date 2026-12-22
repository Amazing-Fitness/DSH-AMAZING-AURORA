"""Embed the operator's original transparent logo-miracle.png, byte for byte.

Source: miniprogram/images/logo-miracle.png from the Amazing Fitness Studio
mini program. Encoding only; no pixel or metadata changes.
"""
from pathlib import Path
import base64
import re

root = Path(__file__).resolve().parent.parent
asset = root / "assets" / "logo-miracle.png"
client = root / "client.js"
raw = asset.read_bytes()
assert raw[:8] == b"\x89PNG\r\n\x1a\n"
uri = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")
src = client.read_text(encoding="utf-8")
pattern = re.compile(r"const BRAND_LOGO = '(?:__AURORA_BRAND_LOGO_DATA_URL__|data:image/png;base64,[A-Za-z0-9+/=]+)';")
if not pattern.search(src):
    raise SystemExit("BRAND_LOGO slot missing")
out = pattern.sub(lambda _: "const BRAND_LOGO = '" + uri + "';", src, count=1)
client.write_text(out, encoding="utf-8", newline="\n")
print(f"embedded original PNG {len(raw)} bytes -> {len(uri)} chars")
