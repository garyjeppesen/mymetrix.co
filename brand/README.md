# MyMetrix brand files

| File | What it is |
|---|---|
| `mymetrix-logo.svg` / `.png` | Full logo: mark, wordmark, tagline. Navy `#12224A`, gold `#E8A800`. PNG is 2320x512, transparent. |
| `mymetrix-logo-white.svg` / `.png` | Same for dark backgrounds: white, gold `#F2B705`, tagline `#C9CEDA`. |
| `mymetrix-wordmark(-white).svg`, `mymetrix-wordmark.png` | "MyMetrix" alone, no mark or tagline. |
| `mymetrix-mark.svg` / `.png` | The four-square Fraction mark alone. |
| `mymetrix-app-icon.png` | 1024x1024 app icon. |

Copies used by the site: `public/images/mymetrix-logo.png`, `mymetrix-mark.png`,
`mymetrix-wordmark(-white).svg`, `og.png` (social image), plus `public/favicon.svg` and
`public/apple-touch-icon.png`.

## How the logo SVG is built

`viewBox="0 0 290 64"`, all text converted to outlines (no font needed to display it):

1. Four `<rect>`s: the mark (23x23, rx 3), gold square top right.
2. First `<path>`: the "MyMetrix" wordmark, Inter Bold at 50 units, x 78.93 to 284.87, baseline y 40.
3. Second `<path>`: the tagline, Inter SemiBold (600) at 9.6 units, letter-spacing 1.92 (0.2em),
   uppercase, starting at x=78 on baseline y=59, words separated by ` · `.
4. `aria-label` on the `<svg>` spells the tagline out for screen readers.

## Changing the tagline

`scripts/update-tagline.py` redraws the tagline in both logo SVGs, re-renders both logo PNGs,
copies the logo PNG to `public/images/`, and redraws the logo on `public/images/og.png`.

One-time setup (needs `npm install` done, for the Inter font, and Google Chrome installed):

```sh
python3 -m venv brand/scripts/.venv
brand/scripts/.venv/bin/pip install fonttools brotli
```

Then, from the repo root:

```sh
brand/scripts/.venv/bin/python brand/scripts/update-tagline.py "FINANCE · TECH · PAYMENTS"
```

Check the PNGs and `public/images/og.png`, then commit and push (pushing deploys the site).
The script prints where the tagline ends: keep it at or before x=284.87, the wordmark's right edge.

The og image has no source file: the script covers the old logo (x 79–479, y 64–158) with the
background navy and draws the white logo at x=80, y=70, 381 px wide. If the og layout ever
changes, change those numbers in the script.

History: "FINANCE · TECHNOLOGY · APPS" until December 2026, then "FINANCE · TECH · PAYMENTS".
