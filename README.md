# JP-OS

Portfolio of **John Patrick de las Alas** — full-stack developer (Laravel, React, EHR, HL7 v2), styled as a calm 90s desktop OS.

Live: https://jpadelasalas-portfoliov2.vercel.app

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Framer Motion. No other runtime dependencies.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Editing content

All copy, projects, career entries, skills and stats live in [`src/data/PortfolioData.js`](src/data/PortfolioData.js). Components only render that data. Project screenshots go in `public/` and are referenced by path.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and Open Graph image |
| `GITHUB_TOKEN` | Optional, server-only. Enables live GitHub stats (merged PRs, yearly contributions), refreshed daily. Without it the values in `PortfolioData.js` are shown |
| `NEXT_PUBLIC_USE_EMAILJS` + `NEXT_PUBLIC_EMAILJS_*` | Optional. `true` sends the contact form via EmailJS; otherwise it opens a `mailto:` link |

## SEO

Server-rendered content, metadata and Open Graph tags, generated OG image, JSON-LD (`ProfilePage`, `Person`, project list), `robots.txt`, `sitemap.xml` and a web manifest. Content stays visible with JavaScript disabled.
