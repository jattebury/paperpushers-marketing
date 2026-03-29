# paperpushers-marketing

Marketing website for NewCo — a family office corporate structure management platform.

## Pages

- `/` — Homepage
- `/product` — Product features
- `/pricing` — Pricing tiers and comparison table
- `/security` — Security & trust
- `/demo` — Demo request form

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deployed independently on Vercel. This repo has no connection to the main application repo (`paperpushers`).

To deploy:
1. Connect this repo to Vercel
2. Vercel auto-detects Next.js — no additional configuration needed
3. Set a custom domain as needed

## Content

All marketing copy lives in the page files under `src/app/`. Page-level metadata (title, description) is defined in each page's `export const metadata`.
