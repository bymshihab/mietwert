# MietWert

Bilingual (Dutch / English) marketing site for **MietWert**, a fictional German company that buys rented homes and buildings directly from owners. Primary goal: property owners leave their details so MietWert can contact them. All data is test data.

- **Live site:** https://loquacious-macaron-6e52da.netlify.app
- **Repository:** https://github.com/bymshihab/mietwert
- **Stack:** [Astro](https://astro.build) (static) · Tailwind CSS v4 · Netlify Forms for the lead form
- **Languages:** `/nl/` and `/en/`; the header switch keeps you on the same page; `/` redirects by browser language
- **Pages:** Home (hero with lead form, steps, benefits, FAQ), How it works, About, Sell (full form), Thank-you, Privacy, Legal notice, 404

## Brand

| | |
|---|---|
| Navy (primary) | `#0F2A43` |
| Deep navy (footer) | `#0A1C2E` |
| Amber (accent / CTA) | `#E8A33D` (hover `#CF8A22`) |
| Paper (background) | `#F7F5F0` |
| Slate ink (body text) | `#3D4B5A` |
| Headings font | Fraunces (variable serif) |
| Body font | Inter (variable sans-serif) |

Logo files are in [`public/`](public): `logo.svg`, `logo-light.svg` (for dark backgrounds), `logo-mark.svg`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. The wordmark is outlined, so it needs no font. The mark is a house with a keyhole: a home, opened.

Photos: [Unsplash](https://unsplash.com) (free licence), in `public/img/`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Lead form

`src/components/LeadForm.astro` posts to `/` with `form-name=owner-lead`, which [Netlify Forms](https://docs.netlify.com/forms/setup/) detects at build time. It has a honeypot (`bot-field`), required-field and consent validation, and falls back to a normal POST without JavaScript. Submissions appear in Netlify → Forms; enable email notifications there. Forms only work on Netlify, not in `npm run dev`.

## Translations

All copy lives in `src/i18n/nl.ts` and `src/i18n/en.ts`. `en.ts` is typed against `nl.ts`, so a missing key is a type error.

## Deploy

Netlify: build command `npm run build`, publish directory `dist` (see `netlify.toml`). HTTPS is automatic.
