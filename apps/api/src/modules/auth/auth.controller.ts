import type { Request, Response } from "express";
import { asyncHandler } from "../../lib/http/async-handler";
import type { AuthenticatedRequest } from "./auth.middleware";
import type { LoginInput, SignUpInput } from "./auth.schema";
import { AuthService } from "./auth.service";
import { SessionService } from "./session.service";

export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly sessionService: SessionService,
  ) {}

  signUp = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.authService.signUp(req.body as SignUpInput);
    await this.sessionService.startSession(res, user);

    res.status(201).json({
      user: this.authService.toAuthenticatedUser(user),
    });
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.authService.login(req.body as LoginInput);
    await this.sessionService.startSession(res, user);

    res.status(200).json({
      user: this.authService.toAuthenticatedUser(user),
    });
  });

  logout = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    await this.sessionService.clearSession(res, req.auth.session.id, req.auth.user.id);

    res.status(200).json({
      success: true,
    });
  });

  logoutAll = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    await this.authService.logoutAll(req.auth.user.id);
    await this.sessionService.clearSession(res);

    res.status(200).json({
      success: true,
    });
  });

  me = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    res.status(200).json({
      user: req.auth.user,
    });
  });
}
