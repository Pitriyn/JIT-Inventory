import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "mssql",

  dbCredentials: {
    server: "localhost",
    port: 1433,
    database: "pmc_jit_local",
    user: "pmc_app",
    password: "PmcApp@2026#Strong",
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  },
});