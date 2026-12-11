# SorrisiLand · sito web

New website for **SorrisiLand**: playground, lounge bar and ristorante-pizzeria in Ripalta Guerina (CR).
This repository belongs to the SorrisiLand project only.

It is a single, fast static page in Italian. It needs no build step, framework, cookies or third-party requests.

## Structure

```
index.html              the page (all sections)
assets/css/style.css    styles (palette: logo jungle green + playground neon)
assets/js/main.js       mobile menu, scroll reveal, "aperto ora" badge (Europe/Rome, incl. Italian holidays)
assets/img/             logo, favicons, social image and venue photos (optimised WebP)
assets/fonts/           self-hosted Fredoka + Nunito (no Google Fonts requests, GDPR-friendly)
privacy/privacy_policy.pdf
robots.txt, sitemap.xml
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Business details used

| | |
|---|---|
| Address | Via Stradoncello, 3, 26010 Ripalta Guerina (CR) |
| Phone / WhatsApp | +39 380 469 5086 |
| Email | info@sorrisiland.com · direzione@sorrisiland.com · amministratore@sorrisiland.com |
| P.IVA | 01822470199 |
| Hours | Mon closed · Tue 17:00–23:30 · Wed–Thu 16:00–23:30 · Fri–Sat 16:00–01:00 · Sun 11:00–00:30 |

Prices (ingressi, abbonamento, compleanni) come from the current sorrisiland.com pages.
To change them, edit the matching section in `index.html`.

## Deploy

Any static host works (Cloudflare Pages, Netlify, GitHub Pages…): publish the repository root as-is.
