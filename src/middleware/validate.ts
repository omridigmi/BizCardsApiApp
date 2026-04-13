import { RequestHandler } from "express";
import { ZodType } from "zod/v4";
import { cardSchema, userSchema, loginSchema } from "../validations";

export function validateSchema<T>(
  schema: ZodType<T>,
): RequestHandler<any, any, T> {
  return async (req, res, next) => {
    req.body = await schema.parseAsync(req.body);
    next();
  };
}

export const validateUser = validateSchema(userSchema);
export const validateCard = validateSchema(cardSchema);
export const validateLogin = validateSchema(loginSchema);

//
export const validateUserUpdate = validateSchema(userSchema.partial());
export const validateCardUpdate = validateSchema(cardSchema.partial());
