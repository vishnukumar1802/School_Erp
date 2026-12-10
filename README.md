# School ERP SaaS

A multi-school (multi-tenant) School ERP sold as a subscription. Schools manage students, academics,
attendance, fees and communication in one place, with AI features — an AI assistant and AI admission
calling in Tamil and English — built on top.

> **Status:** Planning. No application code yet. Start with [docs/DEVELOPMENT_ROADMAP.md](docs/DEVELOPMENT_ROADMAP.md).

## Applications

| App                                        | Who uses it                 | When we build it                      |
| ------------------------------------------ | --------------------------- | ------------------------------------- |
| SaaS Admin Portal                          | Platform owner (us)         | Phase 2 (minimal)                     |
| School Web ERP                             | School staff and management | Phases 3–6                            |
| Parent/Teacher web views (mobile-friendly) | Parents, teachers           | Phase 6                               |
| Mobile App (Expo)                          | Parents, students, teachers | Phase 9                               |
| Public marketing website                   | Prospective schools         | A simple landing page until Release 2 |

## Technology stack

Next.js + TypeScript · PostgreSQL on Supabase (Mumbai region) · Prisma · Zod · Supabase Auth ·
Vercel (web) · a separate worker host for background jobs and voice · Razorpay · Exotel + a managed
voice-agent platform · React Native + Expo (later)

## Documentation map

| File                                                                   | What it answers                                           |
| ---------------------------------------------------------------------- | --------------------------------------------------------- |
| [CLAUDE.md](CLAUDE.md)                                                 | The rules Claude Code must follow in this repo            |
| [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md)           | What the product must do, and what is out of scope        |
| [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md)             | How the parts connect                                     |
| [docs/DATABASE_DESIGN.md](docs/DATABASE_DESIGN.md)                     | Tables, relationships, tenant-isolation rules             |
| [docs/PERMISSION_MATRIX.md](docs/PERMISSION_MATRIX.md)                 | Who can do what                                           |
| [docs/PAYMENT_INTEGRATION.md](docs/PAYMENT_INTEGRATION.md)             | Razorpay flows and safety rules                           |
| [docs/VOICE_AGENT_SPECIFICATION.md](docs/VOICE_AGENT_SPECIFICATION.md) | AI admission calling                                      |
| [docs/SECURITY_REQUIREMENTS.md](docs/SECURITY_REQUIREMENTS.md)         | Security, privacy (DPDP) and compliance                   |
| [docs/DEVELOPMENT_ROADMAP.md](docs/DEVELOPMENT_ROADMAP.md)             | What to build, in which order, and when it counts as done |
| [docs/DECISIONS.md](docs/DECISIONS.md)                                 | Every decision taken and every decision still open        |

**These documents are the source of truth for the project, not any chat history.** When a decision
changes, update the document in the same commit as the code.
