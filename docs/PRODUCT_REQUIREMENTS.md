# Product Requirements

_Plain-language purpose: what the software must do, for whom, and what we are deliberately NOT building yet._

## 1. Vision

One platform where many schools each run their administration, academics, fees and parent
communication, with AI that saves staff time (answering questions, handling admission calls).
Each school sees only its own data.

## 2. Users and roles

Platform: **Platform Owner**, **Platform Support** (read-only by default).

School (defaults — schools can create custom roles without code changes):
School Owner · Principal · School Admin · Academic Coordinator · Teacher · Class Teacher ·
Accountant · HR Manager · Admission Officer · Receptionist · Parent/Guardian · Student.
Later: Librarian, Transport Manager, Inventory Manager.

See [PERMISSION_MATRIX.md](PERMISSION_MATRIX.md).

## 3. Release 1 — first paying schools (MVP)

| #   | Module                   | Must do                                                                                                                                                                                         |
| --- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Tenancy & login          | School registration by platform owner, staff invites, email/OTP login, roles & permissions, audit log                                                                                           |
| 2   | School setup             | Profile, branding (logo/colours), campuses, academic years, terms, grades, classes, sections, subjects, grading schemes. **No hard-coded board** (CBSE/ICSE/State Board are optional templates) |
| 3   | **Data import**          | Excel/CSV import for students, guardians, staff, classes and opening fee balances, with a preview, row-level errors and undo of the last import                                                 |
| 4   | Admissions               | Enquiry → contacted → visit scheduled → application → review → admitted / rejected / withdrawn; documents; convert to student                                                                   |
| 5   | Students & guardians     | Profiles, documents (private storage), guardian links (one guardian can have several children), enrolment, promotion, transfer, status history                                                  |
| 6   | Staff                    | Directory, profile, department, designation, documents                                                                                                                                          |
| 7   | Attendance               | Daily class attendance by teachers, corrections with approval, reports, parent notification of absence                                                                                          |
| 8   | Fees                     | Fee categories, structures, assignment to students, invoices, concessions, manual payments, receipts with unbroken numbering, refunds, dues reports                                             |
| 9   | Online payments          | Razorpay checkout into **each school's own merchant account**; verification by signed webhook; reconciliation                                                                                   |
| 10  | Communication            | Announcements, circulars, email + SMS (DLT-registered templates) + in-app notifications                                                                                                         |
| 11  | Parent/teacher web views | Mobile-friendly web (PWA): child's attendance, dues, payment, receipts, announcements; teacher attendance marking                                                                               |
| 12  | Year-end rollover        | Promote students, carry forward dues, close and archive the year                                                                                                                                |
| 13  | AI assistant             | Answers questions using only the data the logged-in user is allowed to see                                                                                                                      |
| 14  | AI admission calling     | Tamil + English, inbound and permitted outbound calls; creates/updates admission enquiries. See [VOICE_AGENT_SPECIFICATION.md](VOICE_AGENT_SPECIFICATION.md)                                    |
| 15  | Exams                    | Exam setup, marks entry, grading, report cards                                                                                                                                                  |
| 16  | SaaS billing             | Plans, our own subscription payments via Razorpay, usage limits (AI minutes)                                                                                                                    |

UI language: English first; Tamil UI strings must be possible (all text through an i18n layer from day one).

## 4. Release 2 — complete ERP

HR leave & payroll · timetable · homework · library · transport · hostel · inventory · visitors ·
custom reports & exports · Expo mobile app with push notifications · WhatsApp Business messaging ·
full public marketing site.

## 5. Release 3 — AI school operating system

Specialised agents (school manager, attendance, fee collection, HR, academic), workflow automation
with approvals, analytics, additional AI providers, dedicated-database option for enterprise schools.

## 6. Explicitly out of scope for Release 1

Dedicated database per school · multiple AI providers with failover · native mobile app ·
payroll · transport/hostel/library/inventory · workflow builder · agent marketplace · white-label
custom domains.

## 7. Non-functional requirements

- A school must never see another school's data (see [SECURITY_REQUIREMENTS.md](SECURITY_REQUIREMENTS.md)).
- Data hosted in India (Supabase `ap-south-1`).
- Pages usable on a 4G phone; attendance marking works on a slow connection.
- Daily backups with a tested restore; point-in-time recovery before the first real school.
- Every money-related change is auditable and reversible only by a new record (never edited in place).
