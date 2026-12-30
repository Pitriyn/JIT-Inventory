import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const _currentDir =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

const possiblePaths = [
  path.resolve(_currentDir, "../../.env"),
  path.resolve(_currentDir, "../.env"),
  path.resolve(_currentDir, "../../../.env"),
];

let loadedPath: string | null = null;

for (const p of possiblePaths) {
  if (fs.existsSync(p)) {
    dotenv.config({ path: p });
    loadedPath = p;
    break;
  }
}

if (!loadedPath) {
  console.warn(
    "⚠️ WARNING: Could not find .env file in any of the expected locations:",
    possiblePaths
  );
  dotenv.config();
} else {
  console.log(`✅ Loaded environment variables from: ${loadedPath}`);
}

export const env = {
  DATABASE_URL:
    process.env.DATABASE_URL ||
    "postgresql://pmc:pmc_secret@localhost:5432/pmc_db",

  PORT: process.env.PORT || 3000,

  NODE_ENV: process.env.NODE_ENV || "development",

  BETTER_AUTH_SECRET:
    process.env.BETTER_AUTH_SECRET ||
    "pmc-dev-secret-key-2026",

  BETTER_AUTH_URL:
    process.env.BETTER_AUTH_URL || "http://localhost:3000",

  CORS_ORIGIN:
    process.env.CORS_ORIGIN || "http://localhost:5140",
};