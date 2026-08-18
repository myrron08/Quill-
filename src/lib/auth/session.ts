import { COOKIE_SESSION, DEMO_ACCOUNT } from "@/lib/constants";
import { getCookie, setCookie } from "@/lib/auth/cookies";
import { signPayload, verifyToken } from "@/lib/auth/crypto";
import { findUserByEmail, toPublicUser } from "@/lib/auth/store";
import { todayKey } from "@/lib/utils";
import type { PublicUser, SessionPayload, UserRecord } from "@/lib/types";

export type SessionUser = Pick<
  UserRecord,
  "id" | "email" | "name" | "plan" | "createdAt" | "generationsToday" | "generationsDate"
>;

export async function createSession(user: SessionUser) {
  const token = await signPayload({
    userId: user.id,
    email: user.email,
    name: user.name,
    plan: user.plan,
    createdAt: user.createdAt,
    generationsToday: user.generationsToday,
    generationsDate: user.generationsDate,
  } satisfies SessionPayload);
  await setCookie(COOKIE_SESSION, token);
}

export async function readSession(): Promise<SessionPayload | null> {
  const token = await getCookie(COOKIE_SESSION);
  if (!token) return null;
  try {
    const payload = await verifyToken<SessionPayload>(token);
    if (!payload.userId || !payload.email) return null;
    return payload;
  } catch {
    return null;
  }
}

function sessionToUser(session: SessionPayload): PublicUser {
  const date = session.generationsDate === todayKey() ? session.generationsDate : todayKey();
  const count = session.generationsDate === todayKey() ? (session.generationsToday ?? 0) : 0;
  return {
    id: session.userId,
    name: session.name,
    email: session.email,
    plan: session.plan,
    createdAt: session.createdAt ?? new Date().toISOString(),
    generationsToday: count,
    generationsDate: date,
  };
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const session = await readSession();
  if (!session) return null;

  const stored = await findUserByEmail(session.email);
  if (!stored) {
    return sessionToUser(session);
  }

  const publicStored = toPublicUser({
    ...stored,
    plan: session.plan === "pro" || stored.plan === "pro" ? "pro" : stored.plan,
    name: session.name || stored.name,
  });

  if (publicStored.generationsDate === todayKey() && session.generationsDate === todayKey()) {
    publicStored.generationsToday = Math.max(
      publicStored.generationsToday,
      session.generationsToday ?? 0,
    );
  }

  return publicStored;
}

export function userFromSession(session: SessionPayload): UserRecord {
  const publicUser = sessionToUser(session);
  return {
    ...publicUser,
    passwordHash: session.email === DEMO_ACCOUNT.email ? "demo" : "",
  };
}
