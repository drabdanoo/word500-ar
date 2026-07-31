#!/usr/bin/env python3
"""Regenerate app icons for كلمة٥٠٠.

Concept: the game board compressed into a mark — one winning green tile
carrying «ك» (for كلمة٥٠٠) above the signature three count tiles showing
٥ ٠ ٠ (a perfect game, and the name's origin), on the app's dark #121213.

Run: python scripts/generate-icons.py   (requires Pillow)
Outputs into assets/: icon.png, android-icon-foreground.png,
android-icon-background.png, android-icon-monochrome.png, splash-icon.png,
favicon.png
"""
from PIL import Image, ImageDraw, ImageFont

try:
    # Proper Arabic shaping/bidi for rendered text (Pillow has no raqm here).
    # pip install arabic-reshaper python-bidi
    import arabic_reshaper
    from bidi.algorithm import get_display

    def ar(text: str) -> str:
        return get_display(arabic_reshaper.reshape(text))
except ImportError:
    def ar(text: str) -> str:  # fallback: unshaped (isolated letters)
        return text

BG = (18, 18, 19, 255)        # #121213
SURFACE = (30, 30, 32, 255)   # #1e1e20
GREEN = (83, 141, 78, 255)    # #538d4e
YELLOW = (181, 159, 59, 255)  # #b59f3b
RED = (192, 82, 82, 255)      # #c05252
WHITE = (255, 255, 255, 255)

FONT_BOLD = "C:/Windows/Fonts/tahomabd.ttf"  # isolated ك reads clearly in Tahoma
FONT_DIGITS = "C:/Windows/Fonts/arialbd.ttf"
LETTER = "ك"        # isolated form — correct rendering for a lone letter
DIGITS = ["5", "0", "0"]  # 5-0-0, Latin digits stay legible at icon sizes
TILE_COLORS = [GREEN, YELLOW, RED]
S = 1024


def rounded(draw, box, radius, fill):
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def center_text(draw, cx, cy, text, font, fill):
    box = draw.textbbox((0, 0), text, font=font)
    w, h = box[2] - box[0], box[3] - box[1]
    draw.text((cx - w / 2 - box[0], cy - h / 2 - box[1]), text, font=font, fill=fill)


def compose(draw, scale=1.0, cx=S / 2, cy=S / 2, mono=False):
    """Draw the composition centered at (cx, cy). Content ~500×680 at scale 1."""
    main = int(500 * scale)
    small = int(132 * scale)
    gap = int(28 * scale)
    vspace = int(50 * scale)
    total_h = main + vspace + small
    top = cy - total_h / 2

    # main tile with ك
    x0, y0 = cx - main / 2, top
    rounded(draw, (x0, y0, x0 + main, y0 + main), int(56 * scale), 255 if mono else GREEN)
    font = ImageFont.truetype(FONT_BOLD, int(340 * scale))
    center_text(draw, cx, y0 + main / 2, LETTER, font, 0 if mono else WHITE)

    # three count tiles ٥ ٠ ٠
    row_w = 3 * small + 2 * gap
    sx = cx - row_w / 2
    sy = y0 + main + vspace
    dfont = ImageFont.truetype(FONT_DIGITS, int(76 * scale))
    for i in range(3):
        tx = sx + i * (small + gap)
        rounded(draw, (tx, sy, tx + small, sy + small), int(24 * scale), 255 if mono else TILE_COLORS[i])
        center_text(draw, tx + small / 2, sy + small / 2, DIGITS[i], dfont, 0 if mono else WHITE)


def make_icon():
    img = Image.new("RGBA", (S, S), BG)
    compose(ImageDraw.Draw(img))
    img.convert("RGB").save("assets/icon.png")


def make_foreground():
    # adaptive-icon safe zone ≈ central 66% circle → scale composition down
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    compose(ImageDraw.Draw(img), scale=0.66)
    img.save("assets/android-icon-foreground.png")


def make_background():
    Image.new("RGB", (S, S), BG[:3]).save("assets/android-icon-background.png")


def make_monochrome():
    # alpha mask: shapes opaque, glyphs knocked out, rest transparent
    mask = Image.new("L", (S, S), 0)
    compose(ImageDraw.Draw(mask), scale=0.66, mono=True)
    img = Image.new("RGBA", (S, S), (255, 255, 255, 0))
    img.putalpha(mask)
    img.save("assets/android-icon-monochrome.png")


def make_splash():
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    compose(ImageDraw.Draw(img), scale=0.5)
    img.save("assets/splash-icon.png")


def make_favicon():
    img = Image.new("RGBA", (S, S), BG)
    compose(ImageDraw.Draw(img), scale=0.9)
    img.convert("RGB").resize((48, 48), Image.LANCZOS).save("assets/favicon.png")


def make_store_assets():
    import os
    os.makedirs("assets/store", exist_ok=True)

    # Play Console listing: 512×512 icon
    img = Image.new("RGBA", (S, S), BG)
    compose(ImageDraw.Draw(img))
    img.convert("RGB").resize((512, 512), Image.LANCZOS).save("assets/store/icon-512.png")

    # Play Console listing: 1024×500 feature graphic (composition on the
    # right, game title on the left — reads right-to-left)
    w, h = 1024, 500
    img = Image.new("RGBA", (w, h), BG)
    d = ImageDraw.Draw(img)
    compose(d, scale=0.62, cx=w * 0.78, cy=h / 2)
    title = ImageFont.truetype(FONT_BOLD, 110)
    center_text(d, w * 0.32, h * 0.42, ar("كلمة٥٠٠"), title, WHITE)
    sub = ImageFont.truetype(FONT_BOLD, 40)
    center_text(d, w * 0.32, h * 0.68, ar("لعبة تخمين الكلمات"), sub, (155, 155, 157, 255))
    img.convert("RGB").save("assets/store/feature-graphic.png")


if __name__ == "__main__":
    make_icon()
    make_foreground()
    make_background()
    make_monochrome()
    make_splash()
    make_favicon()
    make_store_assets()
    print("icons written to assets/ (store listing assets in assets/store/)")
