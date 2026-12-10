import { getDatabaseHealth } from "@school-erp/database";
import { connection } from "next/server";

/** GET /api/health — used by uptime monitoring. Reports only status, never connection details. */
export async function GET() {
  await connection(); // always check at request time, never at build time
  const database = await getDatabaseHealth();
  const healthy = database.status !== "error";
  return Response.json({ status: healthy ? "ok" : "degraded", database }, { status: healthy ? 200 : 503 });
}
