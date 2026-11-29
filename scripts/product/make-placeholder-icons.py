"""Draws the placeholder app icon: a monogram coin (accent circle, geometric "P").

Original artwork, drawn from shapes in code (no font, no third-party art). Replace assets/product/
with the real icon once the product is named. Run: python3 scripts/product/make-placeholder-icons.py
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "assets", "product")
ACCENT = (16, 132, 254, 255)  # #1084fe
INK = (245, 245, 245, 255)


def coin(size: int) -> Image.Image:
    s = 4  # supersample for smooth edges
    n = size * s
    img = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pad = round(n * 0.06)
    d.ellipse([pad, pad, n - pad, n - pad], fill=ACCENT)
    # Geometric P: a stem plus a bowl ring.
    stem_w = n * 0.12
    x0, top, bottom = n * 0.36, n * 0.26, n * 0.74
    d.rounded_rectangle([x0, top, x0 + stem_w, bottom], radius=stem_w / 2, fill=INK)
    bowl_h = n * 0.30
    bx0, by0, bx1, by1 = x0, top, n * 0.70, top + bowl_h
    d.rounded_rectangle([bx0, by0, bx1, by1], radius=bowl_h / 2, fill=INK)
    inset = stem_w
    d.rounded_rectangle(
        [bx0 + inset, by0 + inset, bx1 - inset, by1 - inset],
        radius=(bowl_h - 2 * inset) / 2,
        fill=ACCENT,
    )
    d.rectangle([x0 + stem_w * 0.5, by0 + inset, x0 + stem_w, by1 - inset], fill=INK)
    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    big = coin(1024)
    big.save(os.path.join(OUT, "icon.png"))
    for px, name in [
        (16, "favicon-16x16.png"),
        (32, "favicon-32x32.png"),
        (180, "apple-touch-icon.png"),
        (192, "icon-192x192.png"),
        (256, "icon-256x256.png"),
        (512, "icon-512x512.png"),
    ]:
        coin(px).save(os.path.join(OUT, name))
    coin(256).save(
        os.path.join(OUT, "favicon.ico"),
        sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    big.save(os.path.join(OUT, "icon.icns"))


if __name__ == "__main__":
    main()
