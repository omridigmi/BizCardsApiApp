import express from "express";
import env from "./config";
import connectDB from "./database/connect-db";
import { errorHandler, notFound } from "./middleware";
import { usersRouter, cardsRouter } from "./routes";
import { logger } from "./logs/logger";
import { cors } from "./middleware/cors";

connectDB();

const app = express();

/* 🌐 CORS */
app.use(cors);

/* 🧠 JSON parser */
app.use(express.json());

/* 🪵 REQUEST LOGGER (נכון!) */
app.use((req, res, next) => {
  res.on("finish", () => {
    logger.info({
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      userId: (req as any).user?._id || null,
    });
  });

  next();
});

/* 🚀 ROUTES */
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/cards", cardsRouter);

/* ❌ 404 */
app.use(notFound);

/* 💥 ERROR HANDLER */
app.use(errorHandler);

const { PORT } = env;

app.listen(PORT, () => {
  logger.info(`🚀 Server is running on port ${PORT}`);
});