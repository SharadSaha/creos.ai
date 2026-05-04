import { Router } from "express";
import { validateBody } from "../../lib/http/validation";
import { loginSchema, signUpSchema } from "./auth.schema";
import { AuthController } from "./auth.controller";
import { AuthMiddleware } from "./auth.middleware";

export function createAuthRouter(
  authController: AuthController,
  authMiddleware: AuthMiddleware,
) {
  const router = Router();

  router.post("/signup", validateBody(signUpSchema), authController.signUp);
  router.post("/login", validateBody(loginSchema), authController.login);
  router.post("/logout", authMiddleware.requireAuth, authController.logout);
  router.post("/logout-all", authMiddleware.requireAuth, authController.logoutAll);
  router.get("/me", authMiddleware.requireAuth, authController.me);

  return router;
}
