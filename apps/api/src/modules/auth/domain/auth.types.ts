export type AuthenticatedUser = {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
};

export type SessionRecord = {
  id: string;
  userId: string;
  email: string;
  sessionVersion: number;
  expiresAt: string;
};
