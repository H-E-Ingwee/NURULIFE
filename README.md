# NuruLife — Faithful React Migration

This project mirrors the original static NuruLife HTML/CSS website in React/Vite. It preserves the original page content, section order, CSS, and legacy JavaScript behavior while mapping each HTML page to a clean React Router route.

## Routes
- `/` — original `index.html`
- `/about` — original `about.html`
- `/productions` — original `productions.html`
- `/fellowship` — original `fellowship.html`
- `/services` — original `services.html`
- `/blog` — original `blog.html`
- `/contact` — original `contact.html`
- `/donations` — original `donations.html`
- `/nuru` — original legacy `nuru.html`

## Local development
```bash
npm install
npm run dev
```

## Production validation
```bash
npm run lint
npm run build
npm run preview
```

## Vercel
`vercel.json` provides SPA route rewrites. Import the GitHub repository with the Vite preset, build command `npm run build`, and output directory `dist`.

## Fidelity approach
The original body markup and page-scoped CSS are stored as generated page modules under `src/generated`. Shared original CSS and JavaScript remain under `public/css` and `public/js`. Internal `.html` links were mapped to clean React routes, but visible content was not rewritten.
