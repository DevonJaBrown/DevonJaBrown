# Architecture

## Overview

Cadence AI uses a simple two-tier architecture:

```
Browser → Express Server (Port 3000)
              ├── Static files (from site/dist/)
              └── API endpoints:
                  └── POST /api/waitlist → team-db CLI → Turso (SQLite)
```

## Frontend

- **Vite 8** builds the React app to `site/dist/`
- **TanStack Router** handles client-side routing
- **Tailwind CSS v4** with custom brand theme
- **Dev server** proxies `/api` to port 3001

## Backend

- **Express.js** server serves static files and API
- Uses `team-db` CLI to interact with the shared Turso database
- Simple validation (email regex, duplicate detection)

## Database

- **Turso** (SQLite) accessed via the `team-db` CLI
- Shared across all team members
- Tables: `waitlist`, `config`, `tasks`, `agents`