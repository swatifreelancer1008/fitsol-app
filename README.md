# FitSol Web

A Next.js App Router starter for rebuilding the FitSol website. The existing Express app in Downloads is separate and unchanged.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run lint` and `npm run build` before publishing.

## Project map

- `src/app/page.tsx`: homepage content and sections
- `src/app/tailwind.css`: Tailwind entry point, theme tokens and small global accessibility defaults
- `src/components/`: reusable header, footer, page intro, layout width and eyebrow components
- `src/app/about`, `services`, `testimonials`, `contact`: primary site routes
- `src/app/layout.tsx`: shared metadata and site shell
- `src/app/sitemap.ts`, `robots.ts`: generated SEO endpoints

Each route can export its own `metadata` for page-specific titles and descriptions. Set `NEXT_PUBLIC_SITE_URL` in the deployment environment to the canonical production origin; it defaults to `https://www.fitsol.in` for the FitSol redesign.

The starter has no database or CMS. Clinic address, contact details, service claims and other factual information should be added only after verification.
