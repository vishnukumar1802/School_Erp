# CLAUDE.md — rules for Claude Code in this repository

Multi-tenant School ERP SaaS. The owner is **not a professional developer**: explain plans and results
in plain language, and keep changes small enough to review.

## Read first

Before any task, read the docs relevant to it in `docs/`. `docs/DECISIONS.md` lists what is decided;
do not silently go against an ADR — propose a change to it instead.

## How to work

1. Inspect the existing code before changing anything.
2. State a short plan and the files you will touch; wait for approval on anything larger than one module.
3. Change **only** the requested scope. Never rewrite the project to fix one error.
4. Add/adjust tests for what you change; run lint, typecheck and tests; report the real results.
5. List the files changed and how to try the change by hand.
6. Do not commit, push, install new major dependencies, create external services, or change
   deployment/GitHub settings without asking.
7. Follow the phase order in `docs/DEVELOPMENT_ROADMAP.md`. Do not build features from later phases.
8. If a doc is now wrong, update it in the same change.

## Stack

Next.js (App Router) + TypeScript (strict) · Prisma · PostgreSQL on Supabase · Supabase Auth ·
Zod · Vitest · Playwright · npm workspaces monorepo (`apps/*`, `packages/*`).

## Non-negotiable rules

- **Tenant isolation:** every school-owned table has `school_id` and RLS. Query school data only
  through the tenant-scoped client from `packages/database`. Never accept a `schoolId` from the client
  without checking the user's membership. Never use the RLS-bypassing database role in app code.
- **Permissions:** every server action/route calls the permission check with a permission key
  (`module.resource.action`). UI hiding is not security.
- **Validation:** every server input is parsed with Zod.
- **Money:** integer paise; payments, receipts, refunds are never updated or deleted — add reversal
  records. Invoices become paid only from a verified Razorpay webhook. Webhook handlers are idempotent.
- **Secrets:** never in code, never in `NEXT_PUBLIC_*`, never logged. Use `.env.local`; keep
  `.env.example` updated with names only.
- **AI:** only `packages/ai-gateway` may call AI providers. AI tools run with the user's permissions.
- **Files:** private storage, path prefixed with `school_id`, served by short-lived signed URL after a permission check.
- **Audit:** sensitive actions write to `audit_logs`.
- **Migrations:** schema changes only through Prisma migrations; never edit production data by hand.
- **Text:** user-facing strings go through the i18n layer (English now, Tamil later).

## Commands

Run from the repo root:

| Command                                           | What it does                                                         |
| ------------------------------------------------- | -------------------------------------------------------------------- |
| `npm install`                                     | Install all workspaces                                               |
| `npm run dev`                                     | Start the web app at http://localhost:3000                           |
| `npm run lint` / `npm run typecheck` / `npm test` | Checks that CI also runs                                             |
| `npm run format`                                  | Format with Prettier (`format:check` in CI)                          |
| `npm run build` then `npm run test:e2e`           | Production build, then Playwright smoke tests                        |
| `npm run db:generate`                             | Regenerate the Prisma client after editing `schema.prisma`           |
| `npm run db:migrate`                              | Create and apply a migration to the dev database (uses `DIRECT_URL`) |

Env: one file, `.env.local` at the repo root (template: `.env.example`).

Versions: Next.js 16 (Cache Components on — read `node_modules/next/dist/docs/` before using an
unfamiliar API), Prisma 7 (`prisma.config.ts`, `prisma-client` generator, `@prisma/adapter-pg`),
Zod 4. Request-time data must sit under `<Suspense>` and call `await connection()` (or another
request API) first.

## Dev machine

Windows, 8 GB RAM: use the hosted Supabase dev project (no Docker); run one dev server at a time.
