import { env } from "../../config/env";
import { AuthController } from "./auth.controller";
import { AuthMiddleware } from "./auth.middleware";
import { AuthRepository } from "./auth.repository";
import { AuthService } from "./auth.service";
import { PasswordService } from "./password.service";
import { SessionRepository } from "./session.repository";
import { SessionService } from "./session.service";

const sessionTtlMs = env.SESSION_IDLE_TTL_HOURS * 60 * 60 * 1000;
const sessionTtlSeconds = Math.floor(sessionTtlMs / 1000);

const authRepository = new AuthRepository();
const passwordService = new PasswordService();
const sessionRepository = new SessionRepository(sessionTtlSeconds);
const sessionService = new SessionService(sessionRepository, sessionTtlMs);
const authService = new AuthService(authRepository, passwordService, sessionService);
const authController = new AuthController(authService, sessionService);
const authMiddleware = new AuthMiddleware(authService, sessionService);

export const authModule = {
  authController,
  authMiddleware,
};
