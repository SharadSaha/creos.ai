import { EmailAlreadyUsedError, InvalidCredentialsError, UnauthorizedError } from "./domain/auth.errors";
import type { AuthenticatedUser } from "./domain/auth.types";
import { AuthRepository, toAuthenticatedUser } from "./auth.repository";
import { PasswordService } from "./password.service";
import { SessionService } from "./session.service";

export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly passwordService: PasswordService,
    private readonly sessionService: SessionService,
  ) {}

  async signUp(input: { email: string; password: string }) {
    const existingUser = await this.authRepository.findUserByEmail(input.email);

    if (existingUser) {
      throw new EmailAlreadyUsedError();
    }

    const passwordHash = await this.passwordService.hash(input.password);
    const user = await this.authRepository.createUser({
      email: input.email,
      passwordHash,
    });

    return user;
  }

  async login(input: { email: string; password: string }) {
    const user = await this.authRepository.findUserByEmail(input.email);

    if (!user) {
      throw new InvalidCredentialsError();
    }

    const isPasswordValid = await this.passwordService.verify(input.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new InvalidCredentialsError();
    }

    return user;
  }

  async getCurrentUser(sessionId: string) {
    const session = await this.sessionService.getSession(sessionId);

    if (!session) {
      throw new UnauthorizedError();
    }

    const user = await this.authRepository.findUserById(session.userId);

    if (!user || user.sessionVersion !== session.sessionVersion) {
      throw new UnauthorizedError();
    }

    return {
      session,
      user: toAuthenticatedUser(user),
    };
  }

  async logoutAll(userId: string) {
    const updatedUser = await this.authRepository.incrementSessionVersion(userId);
    await this.sessionService.clearAllUserSessions(userId);
    return updatedUser;
  }

  toAuthenticatedUser(user: {
    id: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
  }): AuthenticatedUser {
    return {
      createdAt: user.createdAt,
      email: user.email,
      id: user.id,
      updatedAt: user.updatedAt,
    };
  }
}
