import pino from "pino";
import env from "../config";

const isDev = env.NODE_ENV === "development";

export const logger = pino({
  level: env.LOG_LEVEL || "info",

  base: undefined,

  transport: {
    targets: [
      {
        target: "pino/file",
        level: "error",
        options: {
          destination: "logs/error.log",
          mkdir: true,
        },
      },

      ...(isDev
        ? [
          {
            target: "pino-pretty",
            level: "info",
            options: {
              colorize: true,
              translateTime: "SYS:standard",
              ignore: "pid,hostname",
            },
          },
        ]
        : []),
    ],
  },
});