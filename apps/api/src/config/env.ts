const getEnv = () => {
	const envVars = {
		DATABASE_URL: Bun.env.DATABASE_URL,
		JWT_SECRET: Bun.env.JWT_SECRET,
		PORT: Bun.env.PORT ? parseInt(Bun.env.PORT) : 3000,
		NODE_ENV: Bun.env.NODE_ENV || "development",
	};

	const { DATABASE_URL, JWT_SECRET, PORT, NODE_ENV } = envVars;

	// Manual validation to ensure required values exist
	if (!DATABASE_URL) throw new Error("DATABASE_URL is required");
	if (!JWT_SECRET) throw new Error("JWT_SECRET is required");

	return {
		DATABASE_URL,
		JWT_SECRET,
		PORT,
		NODE_ENV,
	};
};

export const env = getEnv();
