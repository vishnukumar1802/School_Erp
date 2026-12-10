# Database Design

_Plain-language purpose: what we store and how tables relate. The Prisma schema becomes the exact
version of this document once Phase 1 starts — keep the two in step._

## 1. Global rules

1. Every school-owned table has `school_id uuid not null` referencing `schools.id`, and an index that
   starts with `school_id`.
2. Foreign keys between school-owned tables include `school_id` (composite keys or a check) so a row
   can never point at another school's row.
3. Row Level Security is enabled on every school-owned table (see ADR-001).
4. Primary keys: `uuid` (v7 preferred). Timestamps: `created_at`, `updated_at` (timestamptz, UTC).
5. Soft delete (`deleted_at`) for people and academic records; **money records are never deleted or
   edited** — corrections are new records (reversal, adjustment, refund).
6. Amounts stored as integer **paise** (`bigint`), never floats.
7. Secrets (Razorpay keys, provider tokens) are never stored as plain text — encrypted at rest with a
   key held outside the database, or not stored at all (see PAYMENT_INTEGRATION.md).
8. All schema changes go through Prisma migrations, reviewed and committed. No manual edits in production.

## 2. Table groups by phase

### Platform & identity (Phase 1–2)

| Table                                           | Notes                                                                      |
| ----------------------------------------------- | -------------------------------------------------------------------------- |
| `schools`                                       | Tenant. name, slug, status, plan, region, branding                         |
| `campuses`                                      | school_id                                                                  |
| `users`                                         | Mirrors Supabase `auth.users` id; name, phone, email. **Not** school-owned |
| `memberships`                                   | user_id + school_id + status. A user can belong to several schools         |
| `roles`, `role_permissions`, `membership_roles` | Default + custom roles per school                                          |
| `permission_scopes`                             | Optional campus / class restriction per membership                         |
| `platform_admins`                               | Our own staff                                                              |
| `audit_logs`                                    | school_id (nullable for platform), actor, action, entity, before/after, ip |
| `plans`, `subscriptions`, `entitlements`        | Our SaaS billing (Phase 8)                                                 |

### School setup (Phase 3)

`academic_years`, `terms`, `curriculum_templates` (optional), `grades`, `classes`, `sections`,
`subjects`, `class_subjects`, `grading_schemes`, `grading_bands`, `holidays`, `school_settings`.

### Data import (Phase 3)

`import_jobs` (type, file, status, counts), `import_rows` (row data, errors, created entity id) — enables preview and undo.

### People & admissions (Phase 4)

`admission_enquiries`, `admission_enquiry_events`, `admission_applications`, `students`,
`guardians`, `student_guardians` (relationship, is_primary, can_pay), `enrollments`
(student + section + academic_year), `student_status_history`, `documents` (storage path, owner entity),
`staff`, `departments`, `designations`.

### Attendance (Phase 5)

`attendance_sessions` (section + date + period), `attendance_records`, `attendance_corrections`.

### Fees & payments (Phase 5–6)

`fee_categories`, `fee_structures`, `fee_structure_items`, `student_fee_assignments`, `concessions`,
`invoices`, `invoice_lines`, `payments`, `payment_allocations`, `receipts` (per-school sequence),
`refunds`, `opening_balances`,
`payment_gateway_accounts`, `payment_gateway_orders`, `payment_gateway_events` (raw webhook, unique
event id for idempotency), `payment_reconciliations`.

### Communication (Phase 6)

`announcements`, `notification_templates` (with DLT template id), `notifications`, `notification_deliveries`.

### AI (Phase 7)

`ai_usage` (school, user, agent, tokens, cost), `ai_conversations`, `ai_messages`, `ai_limits`.

### Voice (Phase 7)

`school_phone_numbers`, `voice_agent_configs` (versioned), `voice_calls`, `voice_call_events`,
`voice_call_transcripts`, `voice_call_recordings`, `admission_call_campaigns`,
`communication_consents`, `calling_preferences` (incl. DND).

### Exams (Phase 8)

`exams`, `exam_schedules`, `assessment_components`, `marks`, `results`, `report_cards`.

## 3. Things to decide when Phase 1 starts

- UUID v7 generation (database function vs application).
- Receipt-number format per school (e.g. `RCPT/2026-27/000123`) and how to keep it gap-free under concurrency.
