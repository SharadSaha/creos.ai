import { prisma } from "@creos/db";
import type { AuthenticatedUser } from "./domain/auth.types";

const authUserSelect = {
  createdAt: true,
  email: true,
  id: true,
  passwordHash: true,
  sessionVersion: true,
  updatedAt: true,
} as const;

export type AuthUserRecord = {
  createdAt: Date;
  email: string;
  id: string;
  passwordHash: string;
  sessionVersion: number;
  updatedAt: Date;
};

export class AuthRepository {
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      select: authUserSelect,
      where: { email },
    });
  }

  async findUserById(id: string) {
    return prisma.user.findUnique({
      select: authUserSelect,
      where: { id },
    });
  }

  async createUser(data: { email: string; passwordHash: string }) {
    return prisma.user.create({
      data,
      select: authUserSelect,
    });
  }

  async incrementSessionVersion(userId: string) {
    return prisma.user.update({
      data: {
        sessionVersion: {
          increment: 1,
        },
      },
      select: authUserSelect,
      where: { id: userId },
    });
  }
}

export function toAuthenticatedUser(user: AuthUserRecord): AuthenticatedUser {
  return {
    createdAt: user.createdAt,
    email: user.email,
    id: user.id,
    updatedAt: user.updatedAt,
  };
}
