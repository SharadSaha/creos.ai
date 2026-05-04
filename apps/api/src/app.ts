import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { errorHandler } from "./lib/errors/error-handler";
import { createAuthRouter } from "./modules/auth/auth.routes";
import { authModule } from "./modules/auth/auth.module";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(cors({ origin: env.APP_ORIGIN, credentials: true }));
  app.use(helmet());
  app.use(cookieParser());
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan("dev"));

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/auth", createAuthRouter(authModule.authController, authModule.authMiddleware));
  app.use(errorHandler);

  return app;
}
