# System Architecture

_Plain-language purpose: how the pieces fit together, and the rules that keep them from becoming a mess._

## 1. Shape of the system

```
 Browsers (School ERP, SaaS Admin, parent/teacher PWA)      Phones (Expo app — Release 2)
                      │                                              │
                      ▼                                              ▼
        ┌──────────────────────── apps/web (Next.js on Vercel) ───────────────────────┐
        │  UI  →  route handlers / server actions  →  packages/* business modules      │
        │  Every request: authenticate → resolve tenant → check permission → act       │
        └──────────────┬───────────────────────────────┬───────────────────────────────┘
                       │                               │ enqueue jobs
                       ▼                               ▼
        PostgreSQL (Supabase, Mumbai)          apps/worker (long-running host)
        + private Storage buckets              reminders, imports, reports, webhooks retry,
                       ▲                        AI usage roll-ups
                       │                               ▲
        apps/voice-service (long-running host) ────────┘
        Exotel ⇄ managed voice-agent platform ⇄ our tool API (create enquiry, lookup FAQ…)
```

**Modular monolith:** one codebase, one database, one deployable web app, with clear module boundaries.
No microservices.

## 2. Repository layout

```
apps/
  web/            Next.js app: SaaS Admin, School ERP, parent/teacher PWA, API routes
  worker/         background jobs (Phase 5+)
  voice-service/  telephony webhooks and voice-agent tool endpoints (Phase 7)
  mobile/         Expo app (Release 2 — do not create yet)
packages/
  database/       Prisma schema, migrations, tenant-scoped client
  auth/           session → user → membership → tenant resolution
  permissions/    permission keys, role defaults, `can()` checks
  validation/     Zod schemas shared by UI and server
  ai-gateway/     the ONLY place that calls an AI provider
  payments/       Razorpay adapters, webhook verification, reconciliation
  ui/             design system components
  shared-types/
docs/
```

Start with `apps/web` and `packages/database`, `auth`, `permissions`, `validation`. Add the other
folders only when their phase begins.

## 3. Request lifecycle (every server action / API route)

1. **Authenticate** — Supabase Auth session.
2. **Resolve tenant** — from the user's active membership (never from a value the browser sends
   without checking that the user is a member of that school).
3. **Authorise** — `requirePermission(ctx, "fees.invoice.create")`.
4. **Validate input** — Zod.
5. **Act** through the tenant-scoped database client (see ADR-001 in [DECISIONS.md](DECISIONS.md)).
6. **Audit** — write an audit log entry for sensitive actions.

## 4. Tenant isolation (ADR-001)

Two layers, both required:

- **Application layer:** a Prisma client extension that automatically adds `schoolId` to every
  query on a tenant-owned model and refuses queries without a tenant context.
- **Database layer:** PostgreSQL Row Level Security on every tenant-owned table, keyed on
  `current_setting('app.school_id')`. The application connects with a database role **that does
  not bypass RLS**, and sets `app.school_id` with `SET LOCAL` inside each transaction.

The default Supabase `postgres` role bypasses RLS — it must only be used for migrations, never by the
running app.

## 5. Hosting

| Part                            | Host                                                                                           | Why                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| apps/web                        | Vercel                                                                                         | Simple Next.js hosting                                   |
| Database, Auth, Storage         | Supabase Pro, Mumbai region                                                                    | Managed Postgres in India                                |
| apps/worker, apps/voice-service | A host that supports long-running processes (e.g. Railway, Render, Fly.io — decide in Phase 5) | Vercel functions are short-lived; calls and jobs are not |
| Error tracking                  | Sentry (free tier first)                                                                       |                                                          |
| Uptime                          | A free uptime monitor                                                                          |                                                          |

Environments: **development** (Supabase dev project), **staging**, **production** — separate
Supabase projects and separate Razorpay test/live keys.

## 6. AI Gateway rules

- ERP modules never import an AI provider SDK; they call `packages/ai-gateway`.
- Release 1 uses **one provider**. The gateway interface allows adding more later.
- The gateway records tokens, cost, school, user and agent for every call, and enforces per-school
  monthly limits.
- AI tools (functions the AI can call) run with the **calling user's** permissions, never more.

## 7. Development machine constraints

8 GB RAM laptop: use the hosted Supabase dev project (no local Docker Supabase). Run one dev server at
a time.
