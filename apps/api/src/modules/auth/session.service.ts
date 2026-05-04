import crypto from "crypto";
import type { Response } from "express";
import { env } from "../../config/env";
import type { SessionRecord } from "./domain/auth.types";
import { SessionRepository } from "./session.repository";

const SESSION_COOKIE_NAME = "creos.sid";

export class SessionService {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly ttlMs: number,
  ) {}

  buildCookieOptions() {
    const isProduction = env.NODE_ENV === "production";

    return {
      domain: env.COOKIE_DOMAIN,
      httpOnly: true,
      maxAge: this.ttlMs,
      path: "/",
      sameSite: "lax" as const,
      secure: isProduction,
    };
  }

  createRecord(user: { email: string; id: string; sessionVersion: number }): SessionRecord {
    return {
      email: user.email,
      expiresAt: new Date(Date.now() + this.ttlMs).toISOString(),
      id: crypto.randomBytes(32).toString("hex"),
      sessionVersion: user.sessionVersion,
      userId: user.id,
    };
  }

  async startSession(
    response: Response,
    user: { email: string; id: string; sessionVersion: number },
  ) {
    const session = this.createRecord(user);
    await this.sessionRepository.create(session);
    response.cookie(SESSION_COOKIE_NAME, session.id, this.buildCookieOptions());
    return session;
  }

  async clearSession(response: Response, sessionId?: string | null, userId?: string) {
    response.clearCookie(SESSION_COOKIE_NAME, this.buildCookieOptions());

    if (sessionId && userId) {
      await this.sessionRepository.delete(sessionId, userId);
    }
  }

  readSessionId(cookieValue: unknown) {
    if (typeof cookieValue !== "string" || cookieValue.length === 0) {
      return null;
    }

    return cookieValue;
  }

  async getSession(sessionId: string) {
    const session = await this.sessionRepository.findById(sessionId);

    if (!session) {
      return null;
    }

    if (new Date(session.expiresAt).getTime() <= Date.now()) {
      await this.sessionRepository.delete(session.id, session.userId);
      return null;
    }

    return session;
  }

  async refresh(session: SessionRecord, response: Response) {
    const refreshedSession = {
      ...session,
      expiresAt: new Date(Date.now() + this.ttlMs).toISOString(),
    };

    await this.sessionRepository.touch(refreshedSession);
    response.cookie(SESSION_COOKIE_NAME, session.id, this.buildCookieOptions());

    return refreshedSession;
  }

  async clearAllUserSessions(userId: string) {
    await this.sessionRepository.deleteAllForUser(userId);
  }
}

export { SESSION_COOKIE_NAME };
