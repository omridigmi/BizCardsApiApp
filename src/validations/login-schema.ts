import { z } from "zod/v4";

export const loginSchema = z.object({
  email: z.email().min(5).max(255),

  // ❗ חשוב: בלי regex בלוגין
  password: z.string().min(1).max(100),
});