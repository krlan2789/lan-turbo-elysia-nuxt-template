import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { defineConfig, env } from "prisma/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Load .env from repo root (../../.env from /apps/api/prisma.config.ts)
config({ path: path.resolve(__dirname, "../../.env") });

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    datasource: {
        url: env("DATABASE_URL"),
    },
});