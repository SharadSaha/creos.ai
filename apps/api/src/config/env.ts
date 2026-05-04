import { z } from "zod";

const envSchema = z.object({
  API_BASE_URL: z.string().url().optional(),
  APP_ORIGIN: z.string().url().default("http://localhost:5173"),
  COOKIE_DOMAIN: z.string().min(1).optional(),
  DATABASE_URL: z.string().min(1),
  DIRECT_URL: z.string().min(1).optional(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(4000),
  REDIS_URL: z.string().min(1),
  SESSION_IDLE_TTL_HOURS: z.coerce.number().int().positive().default(24 * 7),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  throw new Error(`Invalid environment variables: ${parsedEnv.error.message}`);
}

export const env = parsedEnv.data;
