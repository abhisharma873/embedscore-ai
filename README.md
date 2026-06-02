# EmbedScore AI

**The Stripe for Small Business Lending** — AI-powered alternative credit scoring
for Filipino online sellers, freelancers, and social-commerce entrepreneurs.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy to Vercel (free, no domain needed)

**Option A — GitHub + Vercel (recommended for the demo)**
1. Create a new repo on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "EmbedScore AI"
   git branch -M main
   git remote add origin https://github.com/<you>/embedscore.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New Project** → import the repo.
3. Vercel auto-detects Vite. Framework preset: **Vite**. Build command `npm run build`,
   output dir `dist`. Click **Deploy**. You get a free `*.vercel.app` URL.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel        # follow prompts, accept defaults
vercel --prod
```

## How the EmbedScore™ model works
`src/lib/score.ts` blends three digital signals into a 0–100 score:
- **Revenue Scale (45%)** — log curve on monthly GMV
- **Transaction Consistency (30%)** — log curve on monthly transaction count
- **Customer Reputation (25%)** — scaled rating (penalizes < 3.5★)

Score drives the risk band, an indicative monthly rate, and a suggested loan
(a revenue multiple that grows with score quality, capped at ₱500,000).
Illustrative only — production underwriting would ingest live platform APIs.

## LLMs used
- **Claude (Anthropic)** — full site architecture, the EmbedScore scoring model,
  React/TypeScript components, Tailwind theming, and copy.
