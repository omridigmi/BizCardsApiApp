import { ErrorRequestHandler } from "express";
import { MongoServerError } from "mongodb";
import { ZodError } from "zod/v4";
import { HttpError } from "../error/custom-error";
import { logger } from "../logs/logger";

const JWT_ERROR_NAMES = [
  "JWTExpired",
  "JWSSignatureVerificationFailed",
  "JWSInvalid",
  "JWKInvalid",
];

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const e = err as any;

  const isJWTError =
    JWT_ERROR_NAMES.includes(e.name) || e.code === "ERR_JWT_EXPIRED";

  const statusCode =
    err instanceof HttpError
      ? err.statusCode
      : err instanceof ZodError
        ? 400
        : err instanceof MongoServerError
          ? 400
          : isJWTError
            ? 401
            : e.status || 500;

  // 🧠 unified logger (always safe)
  logger.error({
    method: req.method,
    url: req.originalUrl,
    statusCode,
    name: e.name,
    code: e.code,
    message: e.message,
    stack: e.stack,
  });

  // 🔥 Mongo
  if (err instanceof MongoServerError) {
    return res.status(400).json({
      message: e.message,
      code: e.errorResponse?.code ?? "mongo-error",
    });
  }

  // 🔥 Zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation Error",
      issues: e.issues,
    });
  }

  // 🔥 JSON parse
  if (err instanceof SyntaxError) {
    return res.status(400).json({
      message: "Invalid JSON Format",
    });
  }

  // 🔥 JWT
  if (isJWTError) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  // 🔥 custom HTTP errors
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  return res.status(500).json({
    message: "Internal Server Error",
  });
};