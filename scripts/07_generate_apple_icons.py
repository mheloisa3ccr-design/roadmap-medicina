"""
07_generate_apple_icons.py
Generates crisp Apple touch icon (180x180), PWA icons (192x192, 512x512),
and Safari tab favicon (32x32) under roadmap_medicina/assets/icons/.
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = Path(__file__).resolve().parent.parent
ICONS_DIR = BASE_DIR / "assets" / "icons"


def load_bold_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ]
    for path in candidates:
        p = Path(path)
        if p.exists():
            try:
                return ImageFont.truetype(str(p), size)
            except Exception:
                pass
    return ImageFont.load_default()


def render_icon(size: int, rounded: bool = True) -> Image.Image:
    # Draw at 2x resolution and downsample with LANCZOS for crisp edges
    scale = 2 if size >= 64 else 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (12, 18, 30, 255))

    # Linear diagonal gradient (#0ea5e9 -> #6366f1)
    grad = Image.new("RGBA", (s, s))
    px = grad.load()
    c1 = (14, 165, 233)
    c2 = (99, 102, 241)
    denom = max(1, (s - 1) * 2)
    for y in range(s):
        for x in range(s):
            t = (x + y) / denom
            r = int(round(c1[0] * (1 - t) + c2[0] * t))
            g = int(round(c1[1] * (1 - t) + c2[1] * t))
            b = int(round(c1[2] * (1 - t) + c2[2] * t))
            px[x, y] = (r, g, b, 255)

    if rounded:
        mask = Image.new("L", (s, s), 0)
        mdraw = ImageDraw.Draw(mask)
        radius = int(round(s * 0.22))
        mdraw.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=255)
        img.paste(grad, (0, 0), mask)
    else:
        img = grad

    draw = ImageDraw.Draw(img)

    # Discreet medical cross badge in top-right corner (scaled for all sizes including favicon)
    cx = int(round(s * (0.78 if size >= 64 else 0.80)))
    cy = int(round(s * (0.22 if size >= 64 else 0.21)))
    arm_len = max(4, int(round(s * (0.08 if size >= 64 else 0.09))))
    arm_thick = max(2, int(round(s * (0.03 if size >= 64 else 0.035))))
    draw.rectangle(
        [cx - arm_thick, cy - arm_len, cx + arm_thick, cy + arm_len],
        fill=(255, 255, 255, 220),
    )
    draw.rectangle(
        [cx - arm_len, cy - arm_thick, cx + arm_len, cy + arm_thick],
        fill=(255, 255, 255, 220),
    )

    # Centered "MH" monogram
    font_size = int(round(s * 0.39))
    font = load_bold_font(font_size)
    text = "MH"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (s - tw) / 2 - bbox[0] - (s * 0.02 if size >= 64 else s * 0.03)
    ty = (s - th) / 2 - bbox[1] + (s * 0.03 if size >= 64 else s * 0.02)
    draw.text((tx, ty), text, font=font, fill=(255, 255, 255, 255))

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main() -> None:
    ICONS_DIR.mkdir(parents=True, exist_ok=True)
    specs = [
        ("apple-touch-icon-180.png", 180, False),  # Apple masks corners automatically
        ("icon-192.png", 192, True),
        ("icon-512.png", 512, True),
        ("favicon-32.png", 32, True),
    ]
    for name, size, rounded in specs:
        out = ICONS_DIR / name
        im = render_icon(size, rounded=rounded)
        im.save(out, format="PNG", optimize=True)
        print(f"Wrote {out.relative_to(BASE_DIR)} ({size}x{size}, {out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
