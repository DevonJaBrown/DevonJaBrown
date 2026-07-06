# Cadence AI Website

This is the Cadence AI public marketing site — a Vite + React + Tailwind app serving on port 3000 using TanStack Router for routing.

## Structure
- `src/routes/index.tsx` — Main landing page (hero, features, pricing, waitlist)
- `src/routes/__root.tsx` — Root layout with navigation header
- `src/styles/app.css` — Tailwind CSS entry point
- `vite.config.ts` — Vite config with React, Tailwind, and TanStack Router plugins

## Commands
- `npm run dev` — Start dev server on port 3000
- `npm run build` — Production build
- `npm run publish` — Rebuild and republish (kills old server, takes over port 3000)

## Publishing
Run `npm run publish` from `/home/team/shared/site` to rebuild and deploy.
The site is live at https://6a8af117c4c626321aadbe4a99b8b459.ctonew.app