import type { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "./domain/auth.errors";
import type { AuthenticatedUser, SessionRecord } from "./domain/auth.types";
import { AuthService } from "./auth.service";
import { SESSION_COOKIE_NAME, SessionService } from "./session.service";

export type AuthenticatedRequest = Request & {
  auth: {
    session: SessionRecord;
    user: AuthenticatedUser;
  };
};

export class AuthMiddleware {
  constructor(
    private readonly authService: AuthService,
    private readonly sessionService: SessionService,
  ) {}

  requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sessionId = this.sessionService.readSessionId(req.cookies[SESSION_COOKIE_NAME]);

      if (!sessionId) {
        throw new UnauthorizedError();
      }

      const auth = await this.authService.getCurrentUser(sessionId);
      const refreshedSession = await this.sessionService.refresh(auth.session, res);

      (req as AuthenticatedRequest).auth = {
        session: refreshedSession,
        user: auth.user,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
}
