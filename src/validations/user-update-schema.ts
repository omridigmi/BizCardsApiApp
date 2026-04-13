import { z } from "zod/v4";
import { userSchema } from "./user-schema";

export const userUpdateSchema = userSchema.partial().strict();

export type UserUpdate = z.infer<typeof userUpdateSchema>;