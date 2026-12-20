#!/usr/bin/env python3
"""Change the tagline under the MyMetrix wordmark ("FINANCE · TECH · PAYMENTS").

Usage (from the repo root; see brand/README.md for the one-time setup):

    brand/scripts/.venv/bin/python brand/scripts/update-tagline.py "FINANCE · TECH · PAYMENTS"

What it does:
  1. Draws the tagline as outlines in Inter SemiBold (600), 9.6 units, letter-spacing 1.92
     (0.2em), starting at x=78 on baseline y=59 of the 290x64 logo viewBox, and puts it in the
     second <path> of brand/mymetrix-logo.svg and brand/mymetrix-logo-white.svg (aria-label too).
  2. Renders brand/mymetrix-logo.png and brand/mymetrix-logo-white.png (2320x512, transparent)
     with headless Chrome and copies the logo PNG to public/images/mymetrix-logo.png.
  3. Redraws the logo on public/images/og.png (the white logo at x=80, y=70, 381 wide, on the
     #12224A background); the rest of the social image is left as it is.
"""
import base64, re, shutil, subprocess, sys, tempfile
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parents[2]
BRAND = ROOT / "brand"
FONT = ROOT / "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# Tagline geometry, measured from the original logo (matches it to 0.01 units).
WEIGHT, SIZE, TRACKING, X0, BASELINE = 600, 9.6, 1.92, 78, 59
NAVY = "#12224A"


def tagline_path(text):
    font = instantiateVariableFont(TTFont(FONT), {"wght": WEIGHT})
    glyphs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    scale, pen_x, out = SIZE / font["head"].unitsPerEm, X0, ""
    for ch in text:
        name = cmap[ord(ch)]
        if ch != " ":
            pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}")
            glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, pen_x, BASELINE)))
            out += pen.getCommands()
        pen_x += hmtx[name][0] * scale + TRACKING
    print(f"tagline ends at x={pen_x - TRACKING:.2f} (wordmark ends at 284.87)")
    return out


def update_svg(path, d, label):
    svg = path.read_text()
    paths = re.findall(r'<path fill="[^"]*" d="[^"]*"/>', svg)
    assert len(paths) == 2, f"{path.name}: expected 2 paths (wordmark, tagline)"
    tag = re.sub(r'd="[^"]*"', f'd="{d}"', paths[1])
    svg = svg.replace(paths[1], tag)
    svg = re.sub(r'aria-label="[^"]*"', f'aria-label="MyMetrix: {label}"', svg)
    path.write_text(svg)


def screenshot(html, out, width, height, transparent):
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "page.html"
        page.write_text(html)
        args = [CHROME, "--headless", "--disable-gpu", "--hide-scrollbars",
                f"--window-size={width},{height}", f"--screenshot={out}"]
        if transparent:
            args.append("--default-background-color=00000000")
        subprocess.run(args + [page.as_uri()], check=True, capture_output=True)


def data_uri(path, mime):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


def page(body, bg="transparent"):
    return ("<!DOCTYPE html><html><head><style>html,body{margin:0;overflow:hidden;"
            f"background:{bg}}}img{{display:block;position:absolute}}</style></head>"
            f"<body>{body}</body></html>")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    text = sys.argv[1].upper()
    label = ", ".join(w.strip().title() for w in text.split("·"))
    d = tagline_path(text)
    for name in ("mymetrix-logo", "mymetrix-logo-white"):
        svg = BRAND / f"{name}.svg"
        update_svg(svg, d, label)
        img = f'<img src="{data_uri(svg, "image/svg+xml")}" width="2320" height="512">'
        screenshot(page(img), BRAND / f"{name}.png", 2320, 512, transparent=True)
    shutil.copy(BRAND / "mymetrix-logo.png", ROOT / "public/images/mymetrix-logo.png")

    og = ROOT / "public/images/og.png"
    white = BRAND / "mymetrix-logo-white.svg"
    body = (f'<img src="{data_uri(og, "image/png")}" style="left:0;top:0" width="1200" height="630">'
            f'<div style="position:absolute;left:79px;top:64px;width:400px;height:94px;background:{NAVY}"></div>'
            f'<img src="{data_uri(white, "image/svg+xml")}" style="left:80px;top:70px" width="381">')
    screenshot(page(body), og, 1200, 630, transparent=False)
    print("Updated:", ", ".join(["brand/mymetrix-logo.svg/png", "brand/mymetrix-logo-white.svg/png",
                                  "public/images/mymetrix-logo.png", "public/images/og.png"]))


if __name__ == "__main__":
    main()
