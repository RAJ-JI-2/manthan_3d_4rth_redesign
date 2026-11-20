# Saatvik Jyotish · Nadi, Numerology & Palmistry

Marketing site and consultation portal for **Saatvik Jyotish** — Manthan Aneja's
practice of Nadi astrology, numerology and palmistry (Karnal, Haryana), built
around the *Trikal Darshan* method: three independent sciences must confirm the
same dates, or the reading is refunded.

Built with **Vite + React 19 + TypeScript + Tailwind CSS v4** and
**React Router**, styled with a parchment/maroon Vedic palette.

## Getting started

```bash
npm install
npm run dev      # local development
npm run build    # type-check (tsc -b) + production bundle in dist/
npm run preview  # serve the production build
```

## Structure

```
index.html               document head: fonts, meta, favicon
src/
  main.tsx               React root
  App.tsx                routes: / · /assets · /spec · /book · /sitting
  index.css              Tailwind import + the site's custom design system
  components/
    Shell.tsx            header, navigation, vedic loader, footer, ambient
                         music toggle, WhatsApp desk button, site loader
  pages/
    Home.tsx             landing page: hero reel, badge wall, Trikal method,
                         the manthan section, consultations, chamber map,
                         lineage, reels, reviews, FAQ
    BookPage.tsx         reservation form (WhatsApp hand-off)
    ManagePage.tsx       "open an existing sitting" ledger
    AssetsPage.tsx       filterable thirty-asset method archive
    SpecPage.tsx         spec book + public ledger
  lib/
    types.ts             content types for every API payload
    context.ts           useSiteContext() — site ledger from the outlet
    format.ts            currency formatting (INR / USD)
    api.ts               /api/bookings client with an in-memory session fallback
public/
  api/*.json             static content: site ledger, assets, reviews
  images · videos · audio · fonts
```

## Data & API

* `GET /api/site.json`, `/api/assets.json`, `/api/reviews.json` are served
  statically from `public/api/` and loaded by the shell and pages.
* `GET/PUT/DELETE /api/bookings` back the sitting ledger on `/sitting`. When the
  endpoint is not deployed, `src/lib/api.ts` transparently falls back to an
  in-memory copy held for the session so the page stays fully interactive.
* No external database or storage service is required: every content payload is
  static JSON in `public/api/`, and the project ships with zero cloud SDKs.

## Notes

* Ambient classical music autoplays at 42% volume (browser policies permitting)
  and can be toggled with the floating note button.
* A floating WhatsApp desk button links to the chamber with a prefilled message.
* Reduced-motion users get the loader without the long signature animation.
