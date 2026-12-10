export type DatabaseHealth =
  { status: "ok"; latencyMs: number } | { status: "not_configured" } | { status: "error"; message: string };

/** Runs `SELECT 1` against the database and reports how it went. Never throws. */
export async function checkDatabase(
  query: () => Promise<unknown>,
  now: () => number = Date.now,
): Promise<DatabaseHealth> {
  if (!process.env.DATABASE_URL) return { status: "not_configured" };
  const started = now();
  try {
    await query();
    return { status: "ok", latencyMs: now() - started };
  } catch (error) {
    // Only the error class name is returned: connection errors can contain host names.
    const name = error instanceof Error ? error.name : "UnknownError";
    return { status: "error", message: `Database query failed (${name})` };
  }
}
