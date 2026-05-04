import { createClient } from "redis";
import { env } from "../../config/env";
import type { SessionRecord } from "./domain/auth.types";

const SESSION_KEY_PREFIX = "auth:session:";
const USER_SESSION_SET_PREFIX = "auth:user-sessions:";

const redisClient = createClient({
  url: env.REDIS_URL,
});

redisClient.on("error", (error) => {
  console.error("Redis connection error", error);
});

let redisConnectPromise: Promise<unknown> | null = null;

async function getRedisClient() {
  if (redisClient.isOpen) {
    return redisClient;
  }

  if (!redisConnectPromise) {
    redisConnectPromise = redisClient.connect();
  }

  await redisConnectPromise;
  return redisClient;
}

export class SessionRepository {
  constructor(private readonly ttlSeconds: number) {}

  private sessionKey(sessionId: string) {
    return `${SESSION_KEY_PREFIX}${sessionId}`;
  }

  private userSessionsKey(userId: string) {
    return `${USER_SESSION_SET_PREFIX}${userId}`;
  }

  async create(session: SessionRecord) {
    const client = await getRedisClient();
    const multi = client.multi();

    multi.set(this.sessionKey(session.id), JSON.stringify(session), {
      EX: this.ttlSeconds,
    });
    multi.sAdd(this.userSessionsKey(session.userId), session.id);
    multi.expire(this.userSessionsKey(session.userId), this.ttlSeconds);

    await multi.exec();
  }

  async findById(sessionId: string) {
    const client = await getRedisClient();
    const payload = await client.get(this.sessionKey(sessionId));

    if (!payload) {
      return null;
    }

    return JSON.parse(payload) as SessionRecord;
  }

  async touch(session: SessionRecord) {
    const client = await getRedisClient();
    const multi = client.multi();

    multi.set(this.sessionKey(session.id), JSON.stringify(session), {
      EX: this.ttlSeconds,
    });
    multi.expire(this.userSessionsKey(session.userId), this.ttlSeconds);

    await multi.exec();
  }

  async delete(sessionId: string, userId: string) {
    const client = await getRedisClient();
    const multi = client.multi();

    multi.del(this.sessionKey(sessionId));
    multi.sRem(this.userSessionsKey(userId), sessionId);

    await multi.exec();
  }

  async deleteAllForUser(userId: string) {
    const client = await getRedisClient();
    const userSessionsKey = this.userSessionsKey(userId);
    const sessionIds = await client.sMembers(userSessionsKey);

    if (sessionIds.length > 0) {
      const sessionKeys = sessionIds.map((sessionId) => this.sessionKey(sessionId));
      await client.del(sessionKeys);
    }

    await client.del(userSessionsKey);
  }
}
