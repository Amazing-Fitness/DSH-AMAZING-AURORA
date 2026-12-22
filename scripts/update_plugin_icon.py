"""Build the 36px plugin icon from the original transparent Miracle logo."""
from pathlib import Path
import base64

root = Path(__file__).resolve().parent.parent
raw = (root / "assets" / "logo-miracle.png").read_bytes()
uri = base64.b64encode(raw).decode("ascii")
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
  <defs>
    <filter id="miracle-gold" x="-60%" y="-60%" width="220%" height="220%">
      <feDropShadow dx="0" dy="0" stdDeviation="1.35" flood-color="#FFD700" flood-opacity="0.72"/>
    </filter>
  </defs>
  <image x="1" y="1" width="34" height="34" preserveAspectRatio="xMidYMid meet" filter="url(#miracle-gold)" href="data:image/png;base64,{uri}"/>
</svg>
'''
(root / "icon.svg").write_text(svg, encoding="utf-8", newline="\n")
print(f"icon.svg written: {len(svg)} chars from {len(raw)} original PNG bytes")
