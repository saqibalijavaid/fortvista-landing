# FortVista Eatery & Lodges — Landing Page

**Live:** https://fortvista.vercel.app

A single-page, plain HTML/CSS landing page for **FortVista Eatery & Lodges**, the
rooftop restaurant and small hotel on Fort Road, behind the Badshahi Mosque in
Lahore's Walled City. No build step, no framework, no dependencies — open
`index.html` and it runs.

Built as a pitch piece, and reusable as a template for other restaurants.

Designed and developed by [Maltoki Dev](https://maltoki.dev).

**Contact details are placeholders** while this is a proposal awaiting the
restaurant's review: phone numbers read `+92 3XX XXX XXXX`, email reads
"Email coming soon", and every call, WhatsApp, email and social link points at
`#`, which `js/main.js` swallows so the tap does nothing. The reservation form
builds its WhatsApp message but does not open it while `WHATSAPP_NUMBER` in
`js/main.js` is empty. To go live: set `WHATSAPP_NUMBER`, put the real
`tel:`, `wa.me`, `mailto:` and Facebook links back in `index.html`, and remove
the three noindex switches below.

The site is deliberately kept out of search while it is an unapproved pitch
piece: `robots.txt`, a `noindex` meta tag, and an `X-Robots-Tag` header from
`vercel.json`. The URL still works when sent to someone directly. Remove all
three once the client approves going live.

---

## Files

```
index.html                       All content and structure
css/theme.css                    ← ALL branding lives here (colours, fonts, shape)
css/style.css                    Layout and components. Tokens only — no brand colours.
js/main.js                       Theme toggle, mobile menu, reveals, WhatsApp form
vercel.json                      Cache and security headers for the static deploy
dev/preview-responsive.html      Side-by-side phone / tablet preview
dev/preview-themes.html          All four themes side by side
RESEARCH.md                      Market research + everything sourced about FortVista
```

Nothing in `dev/` is referenced by the site — the files are local preview
harnesses that iframe `index.html` at fixed widths and themes.

`?v=6` on the CSS/JS links is cache-busting — bump it after editing a
stylesheet or the browser may serve a stale copy.

---

## What's real vs. what needs the client

**Real, sourced from public listings** (see RESEARCH.md for links):

- Name, address (2182/A Fort Road, backside Badshahi Mosque, Food Street,
  Lahore 54000). The phone, email and Facebook page are also sourced (see
  RESEARCH.md) but shown as placeholders on the pitch
- Tripadvisor rating 4.3/5 from 11 reviews, ranked #3 of 51 B&Bs/inns in Lahore
- The three guest quotes — real, public Tripadvisor reviews, attributed
- Dish names guests actually mention: Chicken Handi, Madrasi Handi, Rajasthani
  Handi, Madrasi Chicken Tikka, Chicken Ginger, Chicken Kebab, Badshahi Naan,
  BBQ Platter, Ras Malai
- Amenities: rooftop/outdoor seating, room service, minibar, AC, laundry,
  24-hour front desk, free self-parking, free WiFi
- Distances: Badshahi Mosque 0.1 mi, Lahore Fort 0.2 mi

**Still needs the client:**

- **Photography.** Every image is a stock Pexels photo — the mosque shots are
  the real landmark, but none are FortVista's own terrace, rooms or food.
  This is the single biggest upgrade before launch.
- **Prices.** Deliberately omitted rather than invented. The menu reads as a
  preview and points people to WhatsApp. To add them, put a
  `<span class="mrow__price">Rs 1,450</span>` after each `mrow__name`, and
  `<span class="dish__price">` inside `.dish__row` — both classes are already
  styled.
- **Opening hours.** Listed as "lunch through late dinner" because no
  reliable source gave exact times.
- **Instagram URL** — the footer link is a `#` placeholder.
- The rest of the continental and starter items are plausible for the venue
  but not individually sourced — confirm against their actual menu.

---

## Light / dark mode

The page ships as a **mughal (dark) + ivory (light)** pair.

- The toggle sits in the header, left of the Reserve button.
- First visit follows the device's `prefers-color-scheme`.
- The choice is saved to `localStorage` under `fv-theme`.
- An inline script in `<head>` applies the theme before first paint, so there's
  no flash of the wrong mode.

Change the pair in `js/main.js`:

```js
var THEME_DARK  = "mughal";
var THEME_LIGHT = "ivory";
```

Two extra presets ship in `css/theme.css` for reuse on other restaurants:

| Preset | Palette | Suits |
|---|---|---|
| `mughal` | deep emerald + gold | heritage venues, rooftops, banquets |
| `ivory` | warm ivory + bronze gold | the light half of the pair |
| `heritage` | warm charcoal + antique brass | fine dining, desi, evening-led |
| `steakhouse` | near-black + burnt copper | grill houses, BBQ, late-night |

Each theme defines **two** accents, and they must stay separate:

- `--accent` — on solid backgrounds
- `--accent-media` — on top of photography (hero, night band)

A bronze gold that reads beautifully on cream is unreadable over a dark hero
photo, which is why the light theme lifts `--accent-media` to a pale gold.
Anything that sits on a photo (the stat panels, hero italic, band heading) is
pinned to dark/light values rather than theme background tokens.

---

## Rebranding for a different restaurant

1. **Pick a theme pair** — edit `THEME_DARK` / `THEME_LIGHT` in `js/main.js`,
   or edit a preset's `--accent` and `--font-display` in `css/theme.css`.
2. **Swap the content** — search `index.html` for:

| Find | What it is |
|---|---|
| `FortVista` | brand name — header, footer wordmark, `<title>`, alt text |
| `923316999977` | WhatsApp number, digits only, country code, no `+` |
| `+92 331 699 9977` / `+92 42 3767 1754` | display phone numbers |
| `fortvistaeatery@gmail.com` | email |
| `images.pexels.com/...` | 16 photos |

3. **Update `js/main.js`:**

```js
var WHATSAPP_NUMBER = "923316999977";   // 0331 6999977 -> 923316999977
var RESTAURANT_NAME = "FortVista";
```

---

## What's built in

- **WhatsApp reservation form** — composes a pre-filled WhatsApp message
  (name, mobile, seating, guests, date, time, notes) instead of needing a
  server, database or mail provider. Nothing sends until the guest presses
  send. This is how Lahore restaurants actually take bookings.
- **Light/dark toggle** with no-flash first paint and saved preference.
- **Mobile menu** — full-screen overlay with serif links, a round close button,
  a Reserve CTA (the header one is hidden on mobile), Esc to close, and focus
  moved to the close button on open.
- **CSS-only menu tabs** — five categories, no JavaScript.
- **Stay section** covering the "& Lodges" half of the business.
- **Real Tripadvisor social proof** with the aggregate rating stated plainly.
- Sticky header, floating WhatsApp button, scroll reveals, film grain.
- Responsive to 390px, `prefers-reduced-motion` respected, print stylesheet.

---

## Local preview

```bash
cd Restaurants
python3 -m http.server 8931
# open http://localhost:8931
```

Opening `index.html` directly via `file://` also works.

Preview harnesses (serve the folder first, they need HTTP):

- `dev/preview-responsive.html` — 390px and 768px side by side
- `dev/preview-themes.html` — all four themes side by side

## Deployment

Static site, no build step. Deployed on Vercel from the `main` branch —
pushes to `main` publish automatically.

```bash
vercel        # preview deployment
vercel --prod # production
```
