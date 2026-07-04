# Cadence AI

> *Your virtual growth team for your music career.*

An automated, multi-agent marketing suite that acts as an independent artist's virtual growth team. Schedule content, track viral trends, manage influencer and playlist outreach, and draft release strategies — all without artificial streaming methods.

## Structure

```
├── site/          # Frontend — Vite + React + TanStack Router + Tailwind CSS
│   ├── src/       # Source code
│   ├── public/    # Static assets (images, favicon)
│   └── dist/      # Built output (generated)
├── backend/       # API server — Express.js
│   └── server.js  # Main server file
├── docs/          # Documentation
│   ├── API.md     # API reference
│   └── ARCHITECTURE.md
└── design/        # Brand assets (logos, brand guide)
```

## Quick Start

### Development

```bash
# Start the frontend dev server (port 3000 with /api proxy to 3001)
cd site && npm run dev

# In another terminal, start the API server
cd backend && node server.js
```

### Production

```bash
# Build the frontend
cd site && npm run build

# Start the production server (serves frontend + API on port 3000)
cd backend && node server.js
```

## Tech Stack

- **Frontend**: Vite 8, React 19, TanStack Router, Tailwind CSS v4
- **Backend**: Express.js, Turso (SQLite via team-db CLI)
- **Design**: Space Grotesk (headings), Inter (body), JetBrains Mono (data)

## Pricing

- **Solo Artist** — $29/mo
- **Growth** — $79/mo
- **Label/Enterprise** — $249+/mo

---

*Built by Cadence AI Team*