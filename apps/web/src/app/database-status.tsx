import { getDatabaseHealth } from "@school-erp/database";
import { connection } from "next/server";
import { getMessages } from "@/i18n";

/** Shows whether the app can reach the database. Rendered at request time inside <Suspense>. */
export async function DatabaseStatus() {
  await connection();
  const t = getMessages().health;
  const health = await getDatabaseHealth();

  const label =
    health.status === "ok" ? t.ok : health.status === "not_configured" ? t.notConfigured : t.error;
  const colour =
    health.status === "ok"
      ? "bg-green-500"
      : health.status === "not_configured"
        ? "bg-amber-500"
        : "bg-red-500";

  return (
    <p className="flex items-center gap-2" data-testid="database-status" data-status={health.status}>
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${colour}`} aria-hidden="true" />
      <span>{label}</span>
      {health.status === "ok" && (
        <span className="text-sm opacity-70">
          ({t.latency}: {health.latencyMs} ms)
        </span>
      )}
    </p>
  );
}
