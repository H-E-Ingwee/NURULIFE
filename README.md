# NuruLife — Enhanced React Migration

A content-faithful React/Vite migration of the original NuruLife website with a refined, consistent UX and branding layer.

## Routes
- `/` — Home
- `/about` — About
- `/productions` — Productions
- `/fellowship` — Creative Fellowship
- `/services` — Production Services
- `/blog` — Blog & Podcast
- `/contact` — Contact
- `/donations` — Give & Support
- `/nuru` — Original legacy Nuru page

## Run locally
```bash
npm install
npm run dev
```

## Validate and build
```bash
npm run lint
npm run build
npm run preview
```

## Vercel deployment
The included `vercel.json` supplies SPA rewrites. Use the Vite preset, `npm run build`, and output directory `dist`.

## Content fidelity
The original body markup and page-scoped CSS are stored as generated modules under `src/generated`. Shared original CSS and JavaScript remain under `public/css` and `public/js`. Internal `.html` links map to clean React routes. Visible source content is preserved.

## Enhanced UX and branding
`public/css/enhancements.css` is a non-destructive presentation layer loaded after the original styles. It improves typography, hierarchy, navigation, spacing, cards, controls, responsive behavior, keyboard focus states, reduced-motion support, and brand consistency without changing the original visible content or route structure.
