---
name: Instapay receipt pixel-matching overlays
description: How dynamic values are overlaid on the instapay receipt background to match the original screenshot pixel-for-pixel
---

The instapay receipt (receipt.tsx, `data.method === "instapay"`) renders `/instapay-receipt-bg.jpg` (cropped 1080x2160) full-width with absolute-positioned overlay boxes (bg `#f4f7fe`) that cover the original baked-in text and redraw dynamic values.

**Measure, don't eyeball.** Use ImageMagick to get exact bounding boxes, then convert to %:
`magick bg.jpg -crop WxH+X+Y +repage -threshold 55% miff:- | magick - -bordercolor white -border 1 -fuzz 5% -trim -format "%wx%h+%X+%Y\n" info:`
Convert: left/right = px/1080; top/bottom = px/2160. On a 402-wide viewport the image is 402x804, so displayed px = pct * 804 vertically.

**Cover-box ghost rule.** A cover box must extend past the FULL original glyph run or leftovers peek (e.g. the orange "EGP" tail below the amount). Fix = make the box taller/wider to fully cover, then push the redrawn text back into place with `paddingBottom`/`paddingRight` + `boxSizing:"border-box"` instead of shrinking the box.

**Recipient number is intentionally clipped.** The original shows only the top sliver of the number (cut by the card edge). Reproduce with a short `overflow:hidden` box (~1.1% height) and `alignItems:flex-start` so only the top of the digits shows. Font size should match the name.

**Font sizing.** Digit cap-height ≈ 0.71 * fontSize. Original "32000" cap-height ≈ 8.7% of image width → fontSize ≈ 12.2vw on mobile, capped at ~56px.
