import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

export function createApp() {
  const app = express();

  app.use(cors({ origin: true, credentials: true }));
  app.use(helmet());
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan("dev"));

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  return app;
}
