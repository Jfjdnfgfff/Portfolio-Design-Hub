# Designer Portfolio

موقع شخصي لمصمم مواقع لعرض خدماته واستقبال استفسارات المشاريع من الزوار عبر نموذج تواصل.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/portfolio run dev` — run the portfolio frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (artifacts/portfolio)
- API: Express 5 (artifacts/api-server)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract source of truth
- `lib/db/src/schema/contacts.ts` — contacts table schema
- `artifacts/api-server/src/routes/contacts.ts` — contact inquiry routes
- `artifacts/portfolio/src/` — frontend React app

## Architecture decisions

- Single-page portfolio with smooth-scroll sections (no routing)
- Contact inquiries stored in PostgreSQL and retrievable via API
- Stats endpoint provides total/weekly/monthly inquiry counts for the portfolio display
- WhatsApp number collected as text — no integration with WhatsApp API needed
- Dark theme with acid green accent for a premium designer aesthetic

## Product

- Hero section with strong typographic intro
- Services section (web design, UI/UX, landing pages, e-commerce, branding)
- Portfolio/work showcase grid
- Live stats (total inquiries, this week, this month)
- Contact form: first name, last name, WhatsApp number, project details
- Success toast confirmation after form submission

## API Endpoints

- `POST /api/contacts` — submit a project inquiry
- `GET /api/contacts` — list all inquiries
- `GET /api/contacts/stats` — get inquiry statistics

## User preferences

- Arabic-speaking user (web designer)
- Site should showcase services and allow WhatsApp-based client contact

## Gotchas

- Run codegen after every OpenAPI spec change: `pnpm --filter @workspace/api-spec run codegen`
- DB schema changes require: `pnpm --filter @workspace/db run push`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
