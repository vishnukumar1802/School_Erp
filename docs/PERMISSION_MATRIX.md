# Permission Matrix

_Plain-language purpose: who is allowed to do what. Code checks permission keys, never role names,
so schools can make custom roles._

## 1. How permissions work

- Permission key format: `module.resource.action`, e.g. `students.profile.view`, `fees.invoice.create`.
- A role is a named bundle of permission keys. Default roles are copied into each new school and can be edited.
- A membership can be **scoped** (e.g. a teacher only sees their own sections).
- Parents and students get **relationship-based** access: a guardian only sees linked children.
- The server checks every action. Hiding a button in the UI is not security.

## 2. Default roles (Release 1)

Legend: **F** full · **E** create/edit · **V** view · **O** own/assigned only · — none

| Area                            | Owner       | Principal | School Admin | Accountant    | Admission Officer           | Class Teacher | Teacher | Receptionist | Parent       | Student  |
| ------------------------------- | ----------- | --------- | ------------ | ------------- | --------------------------- | ------------- | ------- | ------------ | ------------ | -------- |
| School settings & branding      | F           | V         | E            | —             | —                           | —             | —       | —            | —            | —        |
| Users, roles, invites           | F           | V         | E            | —             | —                           | —             | —       | —            | —            | —        |
| Academic setup                  | F           | E         | E            | —             | —                           | V             | V       | —            | —            | —        |
| Data import                     | F           | —         | E            | E (fees only) | —                           | —             | —       | —            | —            | —        |
| Admission enquiries             | F           | V         | E            | —             | E                           | —             | —       | E            | —            | —        |
| Student profiles                | F           | V         | E            | V             | V                           | O             | O       | V            | O (children) | O (self) |
| Student documents               | F           | V         | E            | —             | E                           | O             | —       | —            | O            | —        |
| Staff records                   | F           | V         | E            | —             | —                           | —             | —       | —            | —            | —        |
| Mark attendance                 | —           | —         | E            | —             | —                           | O             | O       | —            | —            | —        |
| Correct attendance              | F           | E         | E            | —             | —                           | request       | request | —            | —            | —        |
| Attendance reports              | F           | V         | V            | —             | —                           | O             | O       | —            | O            | O        |
| Fee structures                  | F           | V         | V            | E             | —                           | —             | —       | —            | —            | —        |
| Invoices, concessions           | F           | V         | V            | E             | —                           | —             | —       | —            | O (view/pay) | —        |
| Record manual payment           | F           | —         | —            | E             | —                           | —             | —       | —            | —            | —        |
| Refunds                         | F (approve) | —         | —            | request       | —                           | —             | —       | —            | —            | —        |
| Razorpay account connection     | F           | —         | —            | —             | —                           | —             | —       | —            | —            | —        |
| Announcements                   | F           | E         | E            | —             | —                           | O (class)     | —       | —            | V            | V        |
| AI assistant                    | ✓           | ✓         | ✓            | ✓             | ✓                           | ✓             | ✓       | ✓            | ✓            | —        |
| AI calling settings & campaigns | F           | V         | E            | —             | E (campaigns need approval) | —             | —       | —            | —            | —        |
| Call recordings/transcripts     | F           | V         | —            | —             | V                           | —             | —       | —            | —            | —        |
| Audit log                       | V           | V         | V            | —             | —                           | —             | —       | —            | —            | —        |

Platform Owner manages schools, plans and subscriptions; **platform support cannot open school data
without a recorded, time-limited access grant** (logged in `audit_logs`).

## 3. Approval rules

- Refunds, concessions above a school-set limit, attendance corrections older than N days, outbound
  AI call campaigns and bulk messages need approval from a role with the approve permission.
- Nobody can approve their own request.
