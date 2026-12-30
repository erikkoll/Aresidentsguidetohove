#!/usr/bin/env python3
"""Generate 1200x630 share cards in the five Hove beach hut colours."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "og"
OUT_DIR.mkdir(parents=True, exist_ok=True)

WHITE = "#FFFFFF"
INK = "#1A1A1A"
GREEN = "#A0B4A3"
CHERRY = "#873F3D"
RULE = "#CCCCCC"

FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

CARDS = [
    (
        "can-i-change-my-windows.png",
        "Can I change my windows?",
        "The Avenues Article 4 Direction A4/24 · BN3",
    ),
    (
        "what-colour-can-i-paint-the-front.png",
        "What colour can I paint the front?",
        "Permitted BS 4800 colours in The Avenues · BN3",
    ),
    (
        "how-long-is-the-zone-n-queue.png",
        "How long is the Zone N queue?",
        "Central Hove resident and visitor permits · BN3",
    ),
    (
        "which-car-clubs-are-left.png",
        "Which car clubs are left?",
        "Co-wheels, Enterprise and break-even figures · BN3",
    ),
    (
        "can-my-block-get-flood-re.png",
        "Can my block get Flood Re cover?",
        "The four-flat rule and coastal flood searches · BN3",
    ),
    (
        "which-gate-for-west-hove-infant.png",
        "Which gate for West Hove Infant?",
        "Holland Road vs Portland Road admissions · BN3",
    ),
    (
        "february-2027.png",
        "For nine days in February, the London train goes via Littlehampton",
        "Brighton Main Line closure: 13 to 21 February 2027",
    ),
]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), candidate, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def render_card(filename: str, headline: str, subtitle: str) -> None:
    img = Image.new("RGB", (1200, 630), WHITE)
    draw = ImageDraw.Draw(img)

    # Top beach-hut stripes (scaled 2x from 14px / 5px header)
    draw.rectangle([(0, 0), (1200, 28)], fill=GREEN)
    draw.rectangle([(0, 28), (1200, 38)], fill=CHERRY)

    title_font = ImageFont.truetype(FONT_BOLD, 62 if len(headline) < 42 else 52)
    sub_font = ImageFont.truetype(FONT_REG, 30)
    brand_font = ImageFont.truetype(FONT_BOLD, 30)
    url_font = ImageFont.truetype(FONT_REG, 24)

    margin_x = 84
    max_width = 1200 - margin_x * 2

    lines = wrap_text(draw, headline, title_font, max_width)
    y = 125
    line_height = 78 if len(headline) < 42 else 66
    for line in lines:
        draw.text((margin_x, y), line, font=title_font, fill=INK)
        y += line_height

    y += 22
    draw.text((margin_x, y), subtitle, font=sub_font, fill=CHERRY)

    # Footer rule and publication identity
    draw.rectangle([(margin_x, 495), (1200 - margin_x, 497)], fill=RULE)
    draw.text((margin_x, 520), "A Resident's Guide to Hove", font=brand_font, fill=INK)
    draw.text(
        (margin_x, 560),
        "aresidentsguidetohove.vercel.app",
        font=url_font,
        fill=CHERRY,
    )

    out_path = OUT_DIR / filename
    img.save(out_path, "PNG", optimize=True)


def main() -> None:
    for filename, headline, subtitle in CARDS:
        render_card(filename, headline, subtitle)
    print(f"Generated {len(CARDS)} OG cards in {OUT_DIR}")


if __name__ == "__main__":
    main()
