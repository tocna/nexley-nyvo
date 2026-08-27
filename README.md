# NEXLEY — Powered by NYVO

Investor-demo prototype of NEXLEY's AI Food Operating System, built as a proper Vite + React + TypeScript + Tailwind app (no CDN Tailwind — compiled via PostCSS as recommended for production).

## Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS (PostCSS pipeline)
- lucide-react for icons

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build for production

```bash
npm run build
npm run preview
```

`npm run build` outputs a static bundle to `dist/` — this is what you'd deploy to Cloudflare Pages (build command `npm run build`, output directory `dist`).

## Project structure

```
src/
  components/     Reusable UI: StatCard, ProgressRing, MealCard, Sidebar, BottomNav, TopBar, MorningBrief
  screens/        Home, Chat, Meals, Pantry, Grocery, Progress
  data.ts         Seed content (meals, pantry items, stores, chat transcript, nav)
  types.ts        Shared TypeScript interfaces
  App.tsx         Screen router + shell layout (sidebar on desktop, bottom nav on mobile)
  index.css       Tailwind directives + design-token utility classes
tailwind.config.js  NEXLEY color tokens (green/paper/ink palette from the brand mockups)
```

## Next steps to wire up to real data
- Replace `src/data.ts` seed content with calls to your Django REST API (Railway backend).
- `Chat.tsx` currently simulates NYVO's reply after ~1.4s — swap that `setTimeout` for a real request to your AI endpoint.
- Auth/user context: replace the hardcoded `USER_NAME = "Alex"` in `App.tsx` with the logged-in household's session data.
