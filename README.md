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
  js/main.js         menu, reveals, lightbox, booking sheet, nav state, West Africa Time clock
  fonts/             self-hosted woff2 (Fraunces, Instrument Sans, IBM Plex Mono)
  img/               14 photos, 1700px + 850px versions
  favicon.svg
```

## Set

- **Photographer / studio owner:** Alaka Godson J. (studio brand: AGTakes Pictures)
- **Main studio:** Ila-Orangun, Osun State
- **Also takes commissions in:** Osogbo, Osun State; Akure, Ondo State
- **All current photos were shot in:** Ila-Orangun, Osun State
- **Mobile / WhatsApp:** `+234 703 608 2126` (`tel:+2347036082126`, `wa.me/2347036082126`)

### Changing the contact details for the booking sheet

The “Book a sitting” button (header on desktop, menu on mobile) opens a booking sheet. On submit it builds a WhatsApp message and opens `wa.me` with the details pre-filled. To change the number or fallback email, edit the `data-whatsapp` and `data-email` attributes on `<dialog id="booking">` in `index.html` (and the visible numbers in the contact section and footer if they change too).

## Still placeholder — replace before going live

- **Email:** `hello@agtakes.pictures` (header CTA, booking sheet fallback, contact section)
- **Instagram:** `@agtakes_pictures`
- **Rates:** ₦10,000 portrait sitting / ₦50,000 editorial / ₦150,000 campaign / ₦300,000 weddings (from); ₦8,000 retouch note
- **Availability:** "Jan — Mar 2027", "Two commissions a month. One is taken for February."
- **Quote:** Tolu A., June 2026 (or remove the section)
- **Series names, dates and captions:** Ònà Bínrin, Pearl Season, Blue Hour, Ila Light
- **Photographer facts:** since 2019, Canon R5, 35mm / 85mm

## Notes

- Photos are in `assets/img` named by series; originals remain untouched in `~/Downloads`.
- Lightbox works on every frame (click, ← →, Esc, click outside). 14 frames.
- Booking sheet: name, phone, sitting type (required), preferred date, location, notes → opens WhatsApp (`+234 703 608 2126`) with the note pre-written, or sends the same note by email.
- Deployed repo: https://github.com/blksapphire/ajphotos
- Live site: https://ajphotos-rho.vercel.app/

## Social preview

`assets/img/og-cover.jpg` (1200×630) is the card shown when the link is shared on WhatsApp, X, Facebook, LinkedIn, etc. The Open Graph and Twitter tags live in the `<head>` of `index.html` and point at the live Vercel URL (`https://ajphotos-rho.vercel.app/`).

If you attach a custom domain or the Vercel URL changes, replace every `https://ajphotos-rho.vercel.app` in `index.html` (canonical, `og:url`, `og:image`, `og:image:secure_url`, `twitter:image`) and the date in the footer if needed.

Preview caches are sticky: after changing the card or copy, paste the URL into Facebook's Sharing Debugger / X Card Validator, or share it with `?v=2` appended to force a fresh scrape.
- Respects `prefers-reduced-motion`, has skip link, focus styles and alt text.
- No analytics, no tracking, no external requests at runtime. All fonts are local.
- Fonts: Fraunces, Instrument Sans, IBM Plex Mono (SIL Open Font License).
