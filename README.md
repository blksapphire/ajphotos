# AGTakes Pictures — studio site

Hand-written static site (HTML + CSS + vanilla JS). No framework, no build step, no dependencies.

## View it

```bash
cd /home/sapphire/agtakes-pictures
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

Or just open `index.html` in a browser. All paths are relative.

## Structure

```
index.html
assets/
  css/style.css      one hand-written stylesheet
  js/main.js         menu, reveals, lightbox, nav state, Lagos clock
  fonts/             self-hosted woff2 (Fraunces, Instrument Sans, IBM Plex Mono)
  img/               14 photos, 1700px + 850px versions
  favicon.svg
```

## Before going live — placeholder details to replace

The design and all 14 photos are real; the business details below are written to be edited:

- **Email:** `hello@agtakes.pictures` (appears in header CTA, contact section, mobile menu, footer logic)
- **WhatsApp:** `+234 803 000 0000` and the `wa.me/2348030000000` link — currently zeros
- **Instagram:** `@agtakes_pictures`
- **Location:** Ibadan, Oyo State (swap if the studio is elsewhere)
- **Rates:** ₦150,000 / ₦400,000 / ₦850,000 and the ₦8,000 retouch note
- **Availability:** "Jan — Mar 2027", "Two commissions a month. One is taken for February."
- **Quote:** Tolu A., June 2026 (or remove the section)
- **Series names, dates and captions:** Ònà Bínrin, Pearl Season, Blue Hour, Lagos Light
- **Photographer facts:** since 2019, Canon R5, 35mm / 85mm

## Notes

- Photos are in `assets/img` named by series; originals remain untouched in `~/Downloads`.
- Lightbox works on every frame (click, ← →, Esc, click outside). 14 frames.
- Respects `prefers-reduced-motion`, has skip link, focus styles and alt text.
- No analytics, no tracking, no external requests at runtime. All fonts are local.
- Fonts: Fraunces, Instrument Sans, IBM Plex Mono (SIL Open Font License).
- Not pushed to GitHub.
