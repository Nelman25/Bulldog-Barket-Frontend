import { z } from "zod";

const envSchema = z.object({
  AUTH_SECRET: z.string().min(1, "AUTH_SECRET is required"),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  MONGODB_PASSWORD: z.string().min(1, "MONGODB_PASSWORD is required"),
});

export const env = envSchema.parse(process.env);
