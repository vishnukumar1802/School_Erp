# Voice Agent Specification — AI Admission Calling

_Plain-language purpose: how the AI phone agent answers and makes admission calls for each school,
and the limits it must respect._

## 1. Build-vs-buy decision (ADR-003)

We **do not** build speech recognition, voice generation, interruption handling and turn-taking
ourselves. We use a **managed voice-agent platform** that supports Tamil and English and can connect to
Exotel (or provides Indian numbers itself). Our work is:

- per-school configuration (greeting, FAQs, fee ranges, visit slots, languages, calling hours),
- **tool endpoints** the agent calls (look up school info, create/update enquiry, book a visit,
  request human callback),
- storing calls, transcripts and summaries against the right school and enquiry,
- consent, DND and limits.

Shortlist and test 2–3 platforms in Phase 7 on real Tamil conversations before committing (open decision D-05).

## 2. Call flow (inbound)

Parent dials the school's number → telephony provider → voice platform → agent loads config for the
school that **owns that number** → conversation → agent calls our tool endpoints (authenticated with a
per-school secret, scoped to that school only) → enquiry created/updated → summary + transcript saved
→ admission officer notified. Human handoff transfers the call to a school number during working hours,
otherwise books a callback.

## 3. Outbound calls

Only to enquiries that gave consent, only within school-set hours and legal calling windows, after
DND / preference checks, and only in campaigns approved by a permitted role. A parent can opt out during
any call; the opt-out is recorded immediately.

## 4. Agent rules

- Says it is an AI assistant at the start of the call.
- Never promises admission, confirms a seat, or quotes a fee not in the school's configuration.
- Never reveals data about other students or families.
- Hands off to a human when asked, when unsure, or after two failed understanding attempts.
- Recordings and transcripts: access limited (see PERMISSION_MATRIX.md), retention period set per
  school (default 90 days), deleted automatically after it.

## 5. Usage and cost control

Each call records minutes, telephony cost and AI cost. Plans include a monthly minute allowance; calling
stops (inbound goes to voicemail / callback) when a school's limit is reached, with alerts at 80%.
Measure real cost per connected call before fixing plan prices.

## 6. Done when

Inbound and approved outbound calls work on one pilot number; enquiries land in the correct school;
handoff works; opt-out works; 20 scripted Tamil and 20 English test conversations pass review.

## 7. Before launch

KYC for numbers with the telephony provider; current TRAI rules for commercial/promotional calls;
legal review of recording consent wording.
