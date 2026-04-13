import z from "zod/v4";

const envSchema = z.object({
  DB_CONNECTION_STRING: z.string().min(1, "DB_CONNECTION_STRING is required"),
  PORT: z.coerce.number().int().min(80).max(9999),
  LOG_LEVEL: z
    .enum(["silent", "warn", "info", "error", "debug"])
    .default("info"),
  NODE_ENV: z.enum(["development", "test", "production", "DEFAULT"]),
  CLIENT_URL: z.url("CLIENT_URL must be a valid url"),
  APP_NAME: z.string().min(2),
  JWT_SECRET: z.string().min(1, "JWT is required"),
});

const result = envSchema.safeParse(process.env);

if (result.error) {
  console.error("Error in .env file");
  result.error.issues.forEach((iss) => {
    console.error(`Error in field: ${iss.path}, problem: ${iss.code}`);
  });

  process.exit(1);
}

export default result.data;
