#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL only).

Stone-blue facade vitrine mirroring the real page: dark blue ground,
skyline strip, showcase facade cards with lit windows and big scores.
Deterministic: fixed data, no randomness.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
BG = (8, 19, 31)
PANEL = (16, 36, 56)
STONE = (111, 159, 199)
LIGHT = (143, 184, 216)
PALE = (207, 231, 250)
TEXT = (232, 242, 251)
MUTED = (159, 196, 228)
DARK_WIN = (16, 37, 60)

# (name, city, year, score, condition) — the demo showcase, chronological
FACADES = [
    ("Fortress Gatehouse", "Porto das Pedras", 1587, 80.4, 47),
    ("Stone Bridge Arch", "Vila do Rio", 1610, 80.8, 62),
    ("Blue Stone Town Hall", "Pedra Azul", 1784, 93.5, 78),
    ("Hilltop Manor House", "Alto do Sino", 1796, 81.0, 88),
    ("Merchants' Row Facades", "Pedra Azul", 1831, 79.6, 66),
    ("Market Square Arcade", "Alto do Sino", 1856, 85.6, 71),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            continue
    return ImageFont.load_default()


def facade(d, x, y, w, h, item, highlight=False):
    name, city, year, score, condition = item
    edge = PALE if highlight else (51, 88, 124)
    d.rounded_rectangle([x, y, x + w, y + h], radius=14, fill=PANEL, outline=edge, width=3 if highlight else 2)
    d.polygon([(x, y + 34), (x + w / 2, y + 2), (x + w, y + 34)], fill=(74, 117, 156) if highlight else (51, 88, 124))
    lit = round(condition / 100 * 15)
    cols, rows = 5, 3
    ww = (w - 36 - (cols - 1) * 6) / cols
    for r in range(rows):
        for c in range(cols):
            wx = x + 18 + c * (ww + 6)
            wy = y + 48 + r * 30
            on = r * cols + c < lit
            d.rounded_rectangle([wx, wy, wx + ww, wy + 22], radius=4,
                                fill=PALE if on else DARK_WIN, outline=LIGHT if on else (36, 69, 95))
    d.text((x + 18, y + 144), f"{score:.1f}".rstrip("0").rstrip("."), font=font(38, True), fill=TEXT)
    words, lines, cur = name.split(), [], ""
    for wd in words:
        trial = (cur + " " + wd).strip()
        if d.textlength(trial, font=font(16, True)) <= w - 30 or not cur:
            cur = trial
        else:
            lines.append(cur); cur = wd
    lines.append(cur)
    for i, ln in enumerate(lines[:2]):
        d.text((x + 18, y + 192 + i * 21), ln, font=font(16, True), fill=TEXT)
    d.text((x + 18, y + 238), f"{city} · {year}", font=font(13), fill=MUTED)


def frame(highlight=-1, title="Historic Cities Curator"):
    img = Image.new("RGB", (1280, 800), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([880, -260, 1420, 280], fill=(20, 48, 78))
    d.rounded_rectangle([56, 44, 470, 80], radius=18, outline=(44, 79, 115), width=2)
    d.text((74, 52), "ARA 1385 · local & private · 127.0.0.1:13850", font=font(16), fill=MUTED)
    d.text((56, 96), title, font=font(46, True), fill=TEXT)
    d.text((56, 154), "A stone-blue showcase of facades — six pieces, four cities, four centuries.",
           font=font(20), fill=MUTED)
    # skyline strip
    heights = [62, 94, 76, 116, 70, 102, 56, 108, 84, 120, 74, 96]
    bw = (1280 - 112) / len(heights)
    for i, hh in enumerate(heights):
        x = 56 + i * bw
        d.rectangle([x + 3, 300 - hh, x + bw - 3, 300], fill=(51, 88, 124) if i % 3 == 1 else (26, 53, 80),
                    outline=(51, 88, 124))
        for wy in range(int(300 - hh) + 12, 288, 22):
            for wx in range(int(x) + 12, int(x + bw) - 14, 20):
                d.rectangle([wx, wy, wx + 9, wy + 12], fill=PALE if (wx + wy) % 3 == 0 else DARK_WIN)
    d.line([56, 300, 1224, 300], fill=(44, 79, 115), width=3)
    cw = (1280 - 112 - 5 * 16) / 6
    for i, item in enumerate(FACADES):
        facade(d, 56 + i * (cw + 16), 336, cw, 268, item, highlight=(i == highlight))
    pills = ["6/6 items", "4 cities", "4 centuries", "269 years of span", "83.5 average score"]
    x = 56
    for p in pills:
        w = d.textlength(p, font=font(17, True)) + 34
        d.rounded_rectangle([x, 640, x + w, 682], radius=21, fill=(20, 44, 70), outline=(44, 79, 115), width=2)
        d.text((x + 17, 650), p, font=font(17, True), fill=PALE)
        x += w + 14
    d.text((56, 716), "Route: 1587 → 1610 → 1784 → 1796 → 1831 → 1856   ·   EN / PT / ES",
           font=font(19), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    frame(highlight=2).save(ASSETS / "print.png")
    frames = [frame(highlight=i) for i in range(len(FACADES))]
    frames += [frame(highlight=-1)] * 2
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=650, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
