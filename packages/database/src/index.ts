import { getPrisma } from "./client";
import { checkDatabase, type DatabaseHealth } from "./health";

export { getPrisma };
export type { DatabaseHealth };

/** Health check used by the web app's /api/health route and home page. */
export function getDatabaseHealth(): Promise<DatabaseHealth> {
  return checkDatabase(() => getPrisma().$queryRaw`SELECT 1`);
}
