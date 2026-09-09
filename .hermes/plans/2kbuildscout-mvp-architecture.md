# 2KBuildScout MVP Architecture Plan

## Goal
Build the data + API foundation for 2KBuildScout MVP before any surface UI.

## Tech Stack
- Frontend: Astro 7 + Cloudflare Pages adapter (static pages + API endpoints)
- Backend API: Astro API endpoints running as Cloudflare Pages Functions
- Database: Cloudflare D1 (SQLite)
- Tooling: Wrangler 4, TypeScript, Node 22

## Project Layout
```
/root/projects/2KBuildScout/
├── web/                        # Astro project (frontend + API)
│   ├── astro.config.mjs
│   ├── package.json
│   ├── tsconfig.json
│   ├── wrangler.toml
│   ├── src/
│   │   ├── env.d.ts
│   │   ├── lib/
│   │   │   ├── db.ts           # D1 client helpers
│   │   │   ├── planner.ts      # Rule engine
│   │   │   └── response.ts     # API response helpers
│   │   ├── pages/
│   │   │   ├── index.astro
│   │   │   ├── nba-2k27/
│   │   │   │   ├── builder.astro
│   │   │   │   └── builder-app.astro
│   │   │   └── api/v1/
│   │   │       ├── versions.ts
│   │   │       ├── versions/[version].ts
│   │   │       ├── [version]/planner/config.ts
│   │   │       ├── [version]/planner/recommend.ts
│   │   │       ├── [version]/cards/[id].ts
│   │   │       ├── [version]/cards/[id]/evidence.ts
│   │   │       ├── analytics/events.ts
│   │   │       └── health.ts
│   │   └── layouts/
│   │       └── Layout.astro
│   └── public/
├── db/
│   ├── schema.sql
│   └── seed.sql
├── scripts/
│   └── validate-data.ts
└── README.md
```

## Database Schema (D1)
- `game_versions`
- `research_cards`
- `research_card_priorities`
- `research_evidence`
- `planner_rules`
- `analytics_events`

## Seed Data
- 3 game versions (2K26 archived, 2K27 early_access/current, 2K28 planned)
- 4 recommendable research cards (BD-027-001/003/004/005)
- 1 weak reference card (BD-027-004 PF Defensive Big, not recommendable)
- 1 rejected card recorded
- Evidence rows for each card
- 4 active planner rules
- Fallback rules for Not Sure / No Match

## API Endpoints
- `GET /api/v1/versions`
- `GET /api/v1/versions/:version`
- `GET /api/v1/:version/planner/config`
- `POST /api/v1/:version/planner/recommend`
- `GET /api/v1/:version/cards/:id`
- `GET /api/v1/:version/cards/:id/evidence`
- `POST /api/v1/analytics/events`
- `GET /api/v1/health`

## Rule Engine Logic
1. Normalize input
2. Position = not_sure → reselect
3. Mode = not_sure → default to Rec with fallback flag
4. Find exact rules matching position + mode + contains_all priorities
5. Load card, check verification_status and is_recommendable
6. Conflicted / Unverified / not recommendable → no confident match
7. Return recommendation with full card + evidence count
8. No rule → return closest directions

## Verification Steps
1. Install deps
2. Create local D1 database
3. Run schema + seed
4. Start local dev server
5. Curl every API endpoint
6. Verify rule matching edge cases
