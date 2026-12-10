import { afterEach, describe, expect, it, vi } from "vitest";
import { checkDatabase } from "./health";

describe("checkDatabase", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reports not_configured when DATABASE_URL is missing", async () => {
    vi.stubEnv("DATABASE_URL", "");
    const query = vi.fn();
    await expect(checkDatabase(query)).resolves.toEqual({ status: "not_configured" });
    expect(query).not.toHaveBeenCalled();
  });

  it("reports ok with latency when the query succeeds", async () => {
    vi.stubEnv("DATABASE_URL", "postgresql://example");
    const times = [100, 112];
    const result = await checkDatabase(
      async () => 1,
      () => times.shift()!,
    );
    expect(result).toEqual({ status: "ok", latencyMs: 12 });
  });

  it("reports error without leaking the error message", async () => {
    vi.stubEnv("DATABASE_URL", "postgresql://example");
    const result = await checkDatabase(async () => {
      throw new Error("connect ECONNREFUSED db.secret-host.supabase.co");
    });
    expect(result).toEqual({ status: "error", message: "Database query failed (Error)" });
  });
});
