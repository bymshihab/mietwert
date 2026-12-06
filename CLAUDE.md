MietWert // project and brand name

Bilingual (nl/en) static marketing site for a fictional company that buys rented property. Goal: owners leave their details via the lead form. The brief called the company "Huurbaken"; the owner chose MietWert instead. All data is test data.

## Commands
- `npm run dev` runs the site at http://localhost:4321
- `npm run build` writes static output to `dist/`; `npm run preview` serves it

## Stack
Astro (static) · Tailwind CSS v4 · Netlify Forms · deployed on Netlify (`netlify.toml`)

## Layout
- `src/i18n/nl.ts` is the source of truth for copy. `en.ts` is typed against it, so add every key to both.
- `src/i18n/index.ts` has `href()` and `staticPaths()`; every page lives in `src/pages/[lang]/`.
- `src/components/LeadForm.astro` is the Netlify form `owner-lead`. Keep the same field names in the compact and full variants, because Netlify merges forms by name.
- `src/styles/global.css` holds the brand tokens.
- Logo and favicon files are in `public/`.

## Brand
Navy `#0F2A43`, amber `#E8A33D`, paper `#F7F5F0`, slate ink `#3D4B5A`. Fraunces for headings, Inter for body.

## Rules
- Every user-facing string goes in both languages.
- Do not use another company's name, logo or copy.
