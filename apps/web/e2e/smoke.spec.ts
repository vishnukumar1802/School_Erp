import { expect, test } from "@playwright/test";

test("home page shows the app name and a database status", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("School ERP");
  await expect(page.getByTestId("database-status")).toBeVisible();
});

test("health endpoint responds", async ({ request }) => {
  const res = await request.get("/api/health");
  expect([200, 503]).toContain(res.status());
  const body = await res.json();
  expect(body).toHaveProperty("database.status");
});
