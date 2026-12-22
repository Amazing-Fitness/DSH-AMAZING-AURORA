"""Generate original demo motion assets for AURORA DECK (no external media)."""
from __future__ import annotations

import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
EXAMPLES = ROOT / "examples"
EXAMPLES.mkdir(exist_ok=True)

W, H, FRAMES = 640, 400, 36
NAVY = (5, 17, 31)
CYAN = (95, 227, 255)
GOLD = (255, 216, 77)
INK = (232, 247, 255)


def font(name: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for candidate in (rf"C:\Windows\Fonts\{name}", rf"C:\Windows\Fonts\msyh.ttc", r"C:\Windows\Fonts\segoeui.ttf"):
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


f_cn = font("msyhbd.ttc", 44)
f_en = font("bahnschrift.ttf", 18)
f_small = font("bahnschrift.ttf", 12)

frames: list[Image.Image] = []
for i in range(FRAMES):
    t = i / FRAMES
    img = Image.new("RGB", (W, H), NAVY)
    px = img.load()
    # Aurora gradient wash + subtle grid.
    for y in range(H):
        for x in range(W):
            d = ((x - 420) ** 2 + (y - 130) ** 2) ** 0.5
            glow = max(0.0, 1 - d / 360)
            glow2 = max(0.0, 1 - (((x - 90) ** 2 + (y - 360) ** 2) ** 0.5) / 300)
            r = int(5 + 12 * glow + 18 * glow2 * 0.45)
            g = int(17 + 52 * glow + 24 * glow2)
            b = int(31 + 74 * glow + 12 * glow2)
            px[x, y] = (min(r, 255), min(g, 255), min(b, 255))
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 40):
        d.line([(x, 0), (x, H)], fill=(95, 227, 255, 15), width=1)
    for y in range(0, H, 40):
        d.line([(0, y), (W, y)], fill=(95, 227, 255, 15), width=1)
    # HUD title.
    d.text((38, 34), "CUSTOM FEED", font=f_en, fill=CYAN)
    d.text((38, 70), "自定义训练开场", font=f_cn, fill=INK)
    d.text((40, 132), "IMPORTED MOTION / LOCAL ONLY", font=f_small, fill=(190, 226, 244, 190))
    # Orbital dials.
    cx, cy = 458, 221
    for r, col, wd, ph in ((120, CYAN, 2, 0.0), (101, GOLD, 3, 0.28), (82, CYAN, 1, 0.55)):
        start = (t + ph) * 360
        d.arc((cx - r, cy - r, cx + r, cy + r), start=start, end=start + 220, fill=col, width=wd)
    pulse = 0.5 + 0.5 * math.sin(t * math.tau)
    rr = 58 + 5 * pulse
    d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=(255, 216, 77, 230))
    d.ellipse((cx - 44, cy - 44, cx + 44, cy + 44), outline=(10, 30, 49, 150), width=2)
    # Dumbbell mark.
    d.rounded_rectangle((cx - 37, cy - 5, cx + 37, cy + 5), radius=5, fill=(10, 30, 49))
    for dx in (-28, 20):
        d.rounded_rectangle((cx + dx, cy - 20, cx + dx + 8, cy + 20), radius=4, fill=(10, 30, 49))
    for dx in (-39, 31):
        d.rounded_rectangle((cx + dx, cy - 12, cx + dx + 8, cy + 12), radius=4, fill=(10, 30, 49))
    # Bottom progress + moving comet.
    d.line([(40, 334), (600, 334)], fill=(95, 227, 255, 50), width=3)
    x = 40 + int(560 * t)
    d.line([(40, 334), (x, 334)], fill=GOLD, width=3)
    d.ellipse((x - 4, 330, x + 4, 338), fill=(255, 255, 255))
    d.text((40, 354), "PT STUDIO // AURORA DECK", font=f_small, fill=(190, 226, 244, 190))
    d.text((520, 354), f"{int(t * 100):03d}%", font=f_en, fill=GOLD)
    frames.append(img)

gif = EXAMPLES / "custom-feed-demo.gif"
frames[0].save(gif, save_all=True, append_images=frames[1:], duration=70, loop=0, optimize=True)

sample = {
    "schema": "dsh-aurora-transition@1",
    "name": "斜切双幕",
    "phase": "any",
    "duration": 820,
    "outgoing": [
        {"offset": 0, "opacity": 1, "clipPath": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", "transform": "translate3d(0,0,0)"},
        {"offset": 1, "opacity": 0.85, "clipPath": "polygon(100% 0%, 100% 0%, 0% 100%, 0% 100%)", "transform": "translate3d(-3%,0,0)"}
    ],
    "incoming": [
        {"offset": 0, "opacity": 0.35, "clipPath": "polygon(100% 0%, 100% 0%, 0% 100%, 0% 100%)", "transform": "translate3d(4%,0,0)"},
        {"offset": 1, "opacity": 1, "clipPath": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", "transform": "translate3d(0,0,0)"}
    ],
    "veil": {"color": "#5FE3FF", "frames": [{"offset": 0, "opacity": 0}, {"offset": 0.5, "opacity": 0.24}, {"offset": 1, "opacity": 0}]}
}
(EXAMPLES / "custom-transition-example.json").write_text(json.dumps(sample, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(EXAMPLES / "custom-transition-template.json").write_text(json.dumps(sample, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"gif={gif.stat().st_size} bytes frames={len(frames)}")
