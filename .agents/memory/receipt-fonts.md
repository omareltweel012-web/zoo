---
name: Receipt number font (Vodafone/etslat)
description: Which web font matches the Arabic-Indic digit shapes in the omarcash Vodafone Cash receipt screenshots
---

# Receipt digit font

The Vodafone Cash ("عملية ناجحة" / etslat method) receipt in the omarcash reference screenshots renders Arabic-Indic digits (٣٢٠٠٠, phone numbers, dates, reference numbers) in **Tajawal**.

**How to identify:** the distinctive tells are (1) zeros drawn as small *slanted rhombi/parallelograms* (not round dots), and (2) angular, geometric digit forms with a sharp "V" for ٧. Cairo — the app's default — draws round-dot zeros, so it never matches; Almarai/El Messiri are close but Tajawal's proportions match best.

**Why:** user repeatedly rejected the redrawn overlay numbers with "الخط مش نفس الخط" (font doesn't match) until the numeric spans were switched to Tajawal.

**How to apply:** the etslat receipt's numeric overlay spans (amount, جنيه, recipient, date, reference) use `fontFamily: "'Tajawal','Cairo',sans-serif"`. Tajawal is loaded via the Google Fonts `<link>` in `index.html`. If adding new redrawn number overlays on any Vodafone-style receipt, use Tajawal, not Cairo.
