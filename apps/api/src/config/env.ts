import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Go up from src/config -> src -> apps/api -> apps -> project root
const projectRoot = resolve(__dirname, "..", "..", "..", "..");

// Support DOTENV_CONFIG_PATH for test isolation - allows tests to prevent .env loading
const dotenvPath = process.env.DOTENV_CONFIG_PATH || resolve(projectRoot, ".env");
config({ path: dotenvPath });

const getEnv = () => {
	const envVars = {
		DATABASE_URL: process.env.DATABASE_URL,
		JWT_SECRET: process.env.JWT_SECRET,
		PORT: process.env.API_PORT ? parseInt(process.env.API_PORT) : 3000,
		NODE_ENV: process.env.NODE_ENV || "development",
		// API prefix for all feature routes (e.g. "/api" or "" for no prefix)
		API_PREFIX: process.env.API_PREFIX ?? "",
	};

	const {
		DATABASE_URL,
		JWT_SECRET,
		PORT,
		NODE_ENV,
		API_PREFIX,
	} = envVars;

	// Manual validation to ensure types match and values exist
	if (!DATABASE_URL) throw new Error("DATABASE_URL is required");
	if (!JWT_SECRET) throw new Error("JWT_SECRET is required");

	// API_PREFIX validation: must be empty or start with "/" (no trailing slash)
	if (API_PREFIX !== "" && !API_PREFIX.startsWith("/")) {
		throw new Error(
			`API_PREFIX must be empty or start with "/", got "${API_PREFIX}"`,
		);
	}
	if (API_PREFIX.length > 1 && API_PREFIX.endsWith("/")) {
		throw new Error(
			`API_PREFIX must not end with "/", got "${API_PREFIX}"`,
		);
	}

	return {
		DATABASE_URL,
		JWT_SECRET,
		PORT,
		NODE_ENV,
		API_PREFIX,
	};
};

export const env = getEnv();
