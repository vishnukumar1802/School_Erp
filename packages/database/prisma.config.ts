import path from "node:path";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// One env file for the whole repo: <repo root>/.env.local
loadEnv({ path: path.resolve(import.meta.dirname, "../../.env.local"), quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Migrations use the direct (non-pooled) connection with the owner role.
    // The running app never uses this URL — it uses DATABASE_URL (see src/client.ts).
    url: process.env.DIRECT_URL ?? "",
  },
});
