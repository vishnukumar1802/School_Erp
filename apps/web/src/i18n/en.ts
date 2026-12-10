/**
 * English UI text. Every user-facing string goes here so a Tamil file can be added later
 * with the same keys (see CLAUDE.md "Text" rule).
 */
export const en = {
  app: {
    name: "School ERP",
    tagline: "One platform for school administration, academics, fees and communication.",
  },
  health: {
    heading: "System status",
    checking: "Checking database…",
    ok: "Database connected",
    notConfigured: "Database not configured yet — add DATABASE_URL to .env.local",
    error: "Database unreachable",
    latency: "Response time",
  },
} as const;

export type Messages = typeof en;
