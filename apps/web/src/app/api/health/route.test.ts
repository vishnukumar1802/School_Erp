import { beforeEach, describe, expect, it, vi } from "vitest";

const getDatabaseHealth = vi.fn();
vi.mock("@school-erp/database", () => ({ getDatabaseHealth: () => getDatabaseHealth() }));
vi.mock("next/server", () => ({ connection: async () => {} }));

const { GET } = await import("./route");

describe("GET /api/health", () => {
  beforeEach(() => getDatabaseHealth.mockReset());

  it("returns 200 when the database is ok", async () => {
    getDatabaseHealth.mockResolvedValue({ status: "ok", latencyMs: 5 });
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok", database: { status: "ok", latencyMs: 5 } });
  });

  it("returns 200 when the database is not configured yet", async () => {
    getDatabaseHealth.mockResolvedValue({ status: "not_configured" });
    expect((await GET()).status).toBe(200);
  });

  it("returns 503 when the database errors", async () => {
    getDatabaseHealth.mockResolvedValue({ status: "error", message: "Database query failed (Error)" });
    const res = await GET();
    expect(res.status).toBe(503);
    expect((await res.json()).status).toBe("degraded");
  });
});
