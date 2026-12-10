# Security Requirements

_Plain-language purpose: the protections that must exist because we store children's personal data
and money records. These are built from Phase 1, not added at the end._

## 1. Tenant isolation (highest priority)

- Two layers: tenant-scoped application client **and** PostgreSQL RLS with a non-bypass role (ADR-001).
- **Gate test (Phase 2):** create School A and School B with users and records. Automated tests prove
  that a user of A cannot list, read, update, delete or download (files included) anything of B
  through any route. This test suite runs in CI on every change. No real student data until it passes.
- Storage paths are prefixed with `school_id`; files are served only through short-lived signed URLs
  after a permission check.

## 2. Authentication & access

- Supabase Auth; email OTP / magic link for staff and parents, phone OTP when SMS is ready.
- Permission checks on the server for every action (PERMISSION_MATRIX.md).
- Sessions expire; staff can be deactivated instantly.
- Platform support access to a school is time-limited and audited.

## 3. Secrets

- Only in environment variables / the host's secret store. Never committed. `.env*` is in `.gitignore`.
- `NEXT_PUBLIC_*` variables contain nothing secret.
- Separate keys per environment.

## 4. Input, API and abuse protection

- Zod validation on every server input.
- Rate limiting on login, OTP, public forms, AI and webhook endpoints.
- Webhooks (Razorpay, telephony, voice platform) verified by signature before processing.

## 5. Audit

Log: logins, role/permission changes, student status changes, document access, every money action,
data exports, imports, AI tool actions, support access.

## 6. Privacy — India DPDP Act

- Collect only needed data; record the purpose.
- Parent/guardian consent for children's data; privacy notice in English and Tamil.
- Data export and deletion requests handled through a defined process.
- Retention periods for recordings, documents, and alumni records.
- Data stored in India.
- **Get an Indian privacy/legal professional to review before the first real school.**

## 7. Backups & recovery

- Supabase Pro daily backups; enable point-in-time recovery before production data.
- A restore is actually tested before launch and every quarter after.

## 8. AI safety

- AI tools run with the user's own permissions; no tool can cross schools.
- Write actions by AI (bulk messages, money, status changes) need human approval.
- Prompts and AI outputs that contain student data are not sent to providers that train on them.

## 9. Before launch

Independent security review / penetration test focused on cross-tenant access, payments and file access.

## 10. Messaging compliance

SMS only via DLT-registered sender IDs and templates. WhatsApp only via approved templates.
