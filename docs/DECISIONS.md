# Decisions

_Plain-language purpose: a log of decisions taken (ADR = architecture decision record) and decisions
still open. When a decision changes, update it here — chat histories get lost._

## Taken

| ID      | Decision                                                                                                                                                                            | Why                                                                                                                                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| ADR-001 | **Tenant isolation = Prisma tenant-scoped client + PostgreSQL RLS**, app connects with a role that does **not** bypass RLS and sets `app.school_id` via `SET LOCAL` per transaction | Prisma's default connection bypasses RLS, so RLS alone would silently do nothing; two layers protect children's data if one has a bug |
| ADR-002 | One shared database for all schools in Release 1; every school-owned row has `school_id`. Dedicated databases are a Release 3 enterprise option                                     | A solo developer cannot run database routing safely in v1                                                                             |
| ADR-003 | Voice calling uses a managed voice-agent platform + telephony provider; we build config, tools, records and compliance                                                              | Building Tamil speech, barge-in and turn-taking ourselves is the riskiest, slowest part                                               |
| ADR-004 | One AI provider in Release 1, behind `packages/ai-gateway`                                                                                                                          | Avoid three integrations before one works                                                                                             |
| ADR-005 | School fees go to each school's own Razorpay account; our subscription fees to ours                                                                                                 | Keeps us out of holding school money                                                                                                  |
| ADR-006 | Parent/teacher experience is a mobile-friendly web app (PWA) in Release 1; Expo app in Release 2                                                                                    | One codebase to maintain until the product is proven                                                                                  |
| ADR-007 | Modular monolith in a monorepo; Next.js on Vercel; long-running worker/voice on a separate host                                                                                     | Simple to run alone; Vercel can't hold calls/jobs                                                                                     |
| ADR-008 | Hosted Supabase dev project for development (no local Docker)                                                                                                                       | 8 GB RAM development laptop                                                                                                           |
| ADR-009 | Excel/CSV data import is a Release 1 feature                                                                                                                                        | Schools cannot start without their existing data                                                                                      |
| ADR-010 | Money stored as integer paise; money records never edited or deleted                                                                                                                | Auditability and correctness                                                                                                          |
| ADR-011 | Next.js 16 with Cache Components, Prisma 7 with the `pg` driver adapter, one `.env.local` at the repo root                                                                          | Current stable versions at project start; one env file is simpler for a solo developer                                                |

## Closed

- D-02 GitHub repository: `github.com/vishnukumar1802/School_Erp` (2026-12-10)

## Open

| ID   | Question                                                                | Needed by |
| ---- | ----------------------------------------------------------------------- | --------- |
| D-01 | Product name and domain                                                 | Phase 1   |
| D-03 | Razorpay partner/OAuth eligibility vs storing encrypted keys per school | Phase 6   |
| D-04 | Who pays the gateway fee: school or parent (convenience fee)            | Phase 6   |
| D-05 | Which voice-agent platform (test Tamil quality, latency, cost/minute)   | Phase 7   |
| D-06 | Which AI provider for Release 1                                         | Phase 7   |
| D-07 | Worker/voice host (Railway, Render, Fly.io…)                            | Phase 5   |
| D-08 | SMS provider + DLT registration                                         | Phase 6   |
| D-09 | Subscription plan prices and AI-minute allowances                       | Phase 8   |
