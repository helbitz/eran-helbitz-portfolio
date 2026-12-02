"""Generate the 1200x630 social card (public/og.png).

Design mirrors the site: near-black field, cyan glow, dot constellation,
CV identity and stack. Run with the bundled Python:
    python scripts/make-og.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (6, 8, 16)
ACCENT = (125, 224, 255)
ACCENT_STRONG = (56, 189, 248)
TEXT_HI = (242, 245, 250)
TEXT_LO = (128, 139, 161)
RULE = (26, 34, 52)

FONT_DIR = Path(r"C:\Windows\Fonts")
OUT = Path(__file__).resolve().parent.parent / "public" / "og.png"


def font(name: str, size: int):
    return ImageFont.truetype(str(FONT_DIR / name), size)


SANS_BOLD = font("segoeuib.ttf", 90)
ROLE = font("segoeui.ttf", 30)
BODY = font("segoeui.ttf", 22)
MONO = font("consola.ttf", 19)
MONO_SM = font("consola.ttf", 14)
LOGO = font("consola.ttf", 24)


def make_glow():
    y, x = np.mgrid[0:H, 0:W]
    d = np.sqrt((x - 960) ** 2 + (y - 80) ** 2)
    return np.clip(1 - d / 640, 0, 1) ** 2


def make_constellation(draw: ImageDraw.ImageDraw):
    rng = np.random.default_rng(20261201)
    pts = [(rng.integers(690, 1160), rng.integers(150, 520)) for _ in range(34)]
    for i, (x1, y1) in enumerate(pts):
        for x2, y2 in pts[i + 1:]:
            if (x1 - x2) ** 2 + (y1 - y2) ** 2 < 150 ** 2:
                draw.line((x1, y1, x2, y2), fill=(125, 224, 255, 22), width=1)
    for x, y in pts:
        r = 2 if rng.random() > 0.2 else 3
        draw.ellipse((x - r, y - r, x + r, y + r), fill=(125, 224, 255, 110))


def main():
    base = Image.new("RGB", (W, H), BG)
    arr = np.asarray(base).astype(np.float32)
    glow = make_glow()
    for i, ch in enumerate(ACCENT_STRONG):
        arr[:, :, i] += glow * ch * 0.17
    base = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Engineering grid.
    for x in range(0, W, 48):
        draw.line((x, 0, x, H), fill=(125, 224, 255, 9), width=1)
    for y in range(0, H, 48):
        draw.line((0, y, W, y), fill=(125, 224, 255, 9), width=1)

    make_constellation(draw)

    # Top meta line.
    draw.text((72, 54), "[EH]", font=LOGO, fill=ACCENT)
    draw.text((1128, 64), "PORTFOLIO / 2026", font=MONO_SM, fill=TEXT_LO, anchor="ra")
    draw.line((72, 104, 1128, 104), fill=RULE, width=1)

    # Identity.
    draw.text((70, 150), "Eran Helbitz", font=SANS_BOLD, fill=TEXT_HI)
    draw.text((72, 296), "Software Developer & AI Enthusiast", font=ROLE, fill=ACCENT)

    # Cyan rules under the name.
    grad = np.linspace(0, 1, 460)
    for x in range(460):
        t = grad[x]
        col = tuple(int(a + (b - a) * t) for a, b in zip(ACCENT, ACCENT_STRONG))
        draw.line((72 + x, 350, 72 + x, 350), fill=col + (255,), width=2)

    # Supporting lines.
    draw.text((72, 378), "full-stack software in Angular and .NET", font=BODY, fill=TEXT_LO)
    draw.text((72, 412), "AI-assisted development · local LLMs · agentic workflows", font=BODY, fill=TEXT_LO)

    # Stack row.
    stack = "ANGULAR  ·  .NET  ·  ASP.NET CORE  ·  SQL SERVER  ·  COBOL  ·  LLM"
    draw.ellipse((72, 468, 78, 474), fill=ACCENT)
    draw.text((94, 462), stack, font=MONO, fill=TEXT_LO)

    # Footer.
    draw.line((72, 548, 1128, 548), fill=RULE, width=1)
    draw.text((72, 566), "eran.helbitz@gmail.com", font=MONO, fill=TEXT_LO)
    draw.text((1128, 566), "github.com/helbitz", font=MONO, fill=TEXT_LO, anchor="ra")

    out = Image.alpha_composite(base.convert("RGBA"), overlay).convert("RGB")

    # Guard against text overflow (max x = 1128, margin 72).
    checks = [
        ("name", SANS_BOLD, "Eran Helbitz"),
        ("role", ROLE, "Software Developer & AI Enthusiast"),
        ("line1", BODY, "full-stack software in Angular and .NET"),
        ("line2", BODY, "AI-assisted development · local LLMs · agentic workflows"),
        ("stack", MONO, stack),
        ("footer", MONO, "eran.helbitz@gmail.com"),
    ]
    for label, f, text in checks:
        b = f.getbbox(text)
        if b[2] > 1128:
            raise SystemExit(f"OG text overflows: {label} right={b[2]}")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    out.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB, {W}x{H})")


if __name__ == "__main__":
    main()
