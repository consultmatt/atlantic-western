# Matt Project: Commercial Real Estate Advisory Site

Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| What | File |
| --- | --- |
| Properties / transactions (8 samples) | `data/properties.ts` |
| Firm name, phone, email, address, stats, services, team | `data/site.ts` |
| Colors and fonts (navy, ivory, brass; Cormorant Garamond + Inter) | `app/globals.css`, `app/layout.tsx` |
| Header / Footer | `components/Header.tsx`, `components/Footer.tsx` |
| Filterable Experience grid | `components/ExperienceBrowser.tsx` |

## Pages

- `/`: hero, stats bar, 3 featured properties (`featured: true` in the data), services
- `/experience`: all properties, category filter (deep-linkable: `/experience?category=Industrial`)
- `/experience/[slug]`: property detail with specs sidebar, highlights and gallery
- `/offerings`: active offerings only
- `/about`: approach, principles, team, services
- `/contact`: phone, email, office and inquiry types (no form yet)

## Before launch

- Firm name, contact details, stats and team in `data/site.ts` are **placeholders**.
- Photos are Unsplash placeholders loaded remotely (allowed in `next.config.ts`).
  Swap them for real photos in `/public/images` and update the `images` arrays.
- Fonts are self-hosted in `app/fonts` (no Google Fonts request at build time).
