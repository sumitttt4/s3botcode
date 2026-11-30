"""Draws the app icon: the S3botcode pixel bot, in light ink on a black rounded square.

Original artwork, drawn from a 9x9 grid in code (no font, no third-party art). The same figure is
the splash mark in apps/web/index.html. Run: python3 scripts/product/make-placeholder-icons.py
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
OUTS = [os.path.join(ROOT, "assets", "product"), os.path.join(ROOT, "apps", "web", "public")]
BACKGROUND = (0, 0, 0, 255)
INK = (242, 242, 240, 255)  # #f2f2f0, the dark theme's text

MARK = [
    "....#....",
    "....#....",
    "..#####..",
    ".##.#.##.",
    ".#######.",
    ".#######.",
    "..#####..",
    "..#####..",
    ".........",
]


def icon(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    # The rounded square, supersampled for smooth corners.
    s = 4
    plate = Image.new("RGBA", (size * s, size * s), (0, 0, 0, 0))
    ImageDraw.Draw(plate).rounded_rectangle(
        [0, 0, size * s - 1, size * s - 1], radius=size * s * 0.22, fill=BACKGROUND
    )
    img.alpha_composite(plate.resize((size, size), Image.LANCZOS))
    # Whole-pixel cells keep the figure crisp at every size.
    cell = max(1, int(size * 0.66 / len(MARK)))
    figure = cell * len(MARK)
    x0 = (size - figure) // 2
    y0 = (size - figure) // 2 + cell // 2
    draw = ImageDraw.Draw(img)
    for y, row in enumerate(MARK):
        for x, filled in enumerate(row):
            if filled == "#":
                left, top = x0 + x * cell, y0 + y * cell
                draw.rectangle([left, top, left + cell - 1, top + cell - 1], fill=INK)
    return img


def main() -> None:
    for out in OUTS:
        os.makedirs(out, exist_ok=True)
        for px, name in [
            (16, "favicon-16x16.png"),
            (32, "favicon-32x32.png"),
            (180, "apple-touch-icon.png"),
            (192, "icon-192x192.png"),
            (512, "icon-512x512.png"),
        ]:
            icon(px).save(os.path.join(out, name))
        icon(256).save(
            os.path.join(out, "favicon.ico"),
            sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
        )
    product = OUTS[0]
    icon(1024).save(os.path.join(product, "icon.png"))
    icon(256).save(os.path.join(product, "icon-256x256.png"))
    icon(1024).save(os.path.join(product, "icon.icns"))


if __name__ == "__main__":
    main()
