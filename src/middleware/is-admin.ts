import { RequestHandler } from "express";
import { HttpError } from "../error/custom-error";
import { validateToken } from "./validate-token";

/**
 * 🔒 Admin only middleware
 * חייב לרוץ אחרי validateToken
 */
const isAdminHandler: RequestHandler = (req, _res, next) => {
  const user = req.user;

  if (!user) {
    return next(new HttpError("User not authenticated", 401));
  }

  if (!user.isAdmin) {
    return next(new HttpError("Admin access required", 403));
  }

  next();
};

/**
 * middleware chain:
 * 1. validateToken - מאמת JWT ומכניס req.user
 * 2. isAdminHandler - בודק הרשאה
 */
export const validateIsAdmin = [validateToken, isAdminHandler];