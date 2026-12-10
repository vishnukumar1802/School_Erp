# Development Roadmap

_Plain-language purpose: what to build in which order, and the test that proves each phase is done.
Do not start a phase until the previous phase's "done when" passes._

Estimates assume one person learning while building, 6–8 hours/day. They are guides, not promises.

## Release 1

### Phase 0 — Planning documents (this week)

- [x] Project folder and local Git repository
- [x] Planning documents and CLAUDE.md
- [x] Connect the GitHub repository, first commit, push
- [ ] Review [DECISIONS.md](DECISIONS.md) and open item D-01
      **Done when:** you can explain each module and how they connect.

### Phase 1 — Foundation (2–3 weeks)

- [x] Monorepo (npm workspaces), `apps/web` Next.js + TypeScript, ESLint, Prettier
- [x] `packages/database` with Prisma 7; home page and `/api/health` report database status
- [x] Environment variables + `.env.example` (single root `.env.local`)
- [x] Vitest unit tests, Playwright smoke tests, GitHub Actions CI
- [ ] Supabase dev project (Mumbai) created and `.env.local` filled in — **owner action**
- [ ] Vercel project linked to the GitHub repo, env vars set, preview deployed — **owner action**
- [ ] Staging Supabase project (later in the phase)
- The first migration comes with the first tables in Phase 2 (schools, users, memberships).
  **Done when:** CI is green and the preview URL shows a page that reads from the database.

### Phase 2 — Multi-school core + minimal SaaS Admin (4–6 weeks)

- schools, users, memberships, roles, permissions, audit log
- Tenant-scoped Prisma client + RLS with non-bypass role (ADR-001)
- Login, invites, school switcher
- SaaS Admin: create school, invite its owner, suspend school
  **Done when:** the School A / School B isolation test suite passes in CI.

### Phase 3 — School setup + data import (3–4 weeks)

- Academic years, terms, grades, classes, sections, subjects, grading schemes, branding
- Excel/CSV import with preview, row errors, undo
  **Done when:** two test schools configure different structures and import 500 students each from Excel.

### Phase 4 — Admissions, students, guardians, staff (4–6 weeks)

**Done when:** an enquiry can be taken all the way to an enrolled student with documents and guardians, every step audited.

### Phase 5 — Attendance + fees (5–7 weeks)

- Attendance marking (mobile-friendly), corrections, reports
- Fee structures, invoices, concessions, manual payments, receipts, dues reports
- `apps/worker` host chosen and deployed (reminders, reports)
  **Done when:** a month of attendance and a term of fees run for a test school with correct reports.

### Phase 6 — Razorpay fees, notifications, parent/teacher PWA → PILOT (4–6 weeks)

- Razorpay flow A (PAYMENT_INTEGRATION.md), reconciliation job
- Email + DLT SMS + in-app notifications; announcements
- Parent and teacher mobile-friendly web views; year-end rollover
  **Done when:** all payment tests pass in test mode, then **1–2 pilot schools go live.**
  Start talking to pilot schools during Phase 4.

### Phase 7 — AI Gateway, AI assistant, AI admission calling (6–9 weeks)

- `packages/ai-gateway` with one provider, usage tracking, limits
- AI assistant (read-only, user-permission-scoped)
- Voice platform shortlist and test; Exotel number (KYC); tool endpoints; call records; consent/DND
  **Done when:** VOICE_AGENT_SPECIFICATION.md §6 passes.

### Phase 8 — Exams, SaaS billing, launch hardening (5–8 weeks)

- Exams, marks, report cards
- Plans, subscriptions, Razorpay flow B, usage limits
- Independent security review, legal/DPDP review, restore test, monitoring, support process
  **Done when:** paying schools can be onboarded without your manual database work.

## Release 2 (≈ 4–6 months after) and Release 3

See PRODUCT_REQUIREMENTS.md §4–5. Expo mobile app is the first item of Release 2.

## Budget guardrails

Start: ₹50,000 (AI coding tools, Supabase/Vercel when needed, telephony trial in Phase 7).
Before production: plan ₹1.5–3 lakh including security review and legal review.
Running cost for a small pilot: plan ₹12,000–34,000/month; measure real costs per school before pricing.
