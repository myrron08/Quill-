import { COOKIE_SESSION, DEMO_ACCOUNT } from "@/lib/constants";
import { getCookie, setCookie } from "@/lib/auth/cookies";
import { signPayload, verifyToken } from "@/lib/auth/crypto";
import { findUserByEmail, toPublicUser } from "@/lib/auth/store";
import type { PublicUser, SessionPayload, UserRecord } from "@/lib/types";

export async function createSession(user: Pick<UserRecord, "id" | "email" | "name" | "plan">) {
  const token = await signPayload({
    userId: user.id,
    email: user.email,
    name: user.name,
    plan: user.plan,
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

export async function getCurrentUser(): Promise<PublicUser | null> {
  const session = await readSession();
  if (!session) return null;
  const user = await findUserByEmail(session.email);
  if (user) return toPublicUser({ ...user, plan: session.plan ?? user.plan, name: session.name || user.name });
  if (session.email === DEMO_ACCOUNT.email) {
    return {
      id: session.userId,
      name: session.name,
      email: session.email,
      plan: session.plan,
      createdAt: "2026-01-12T10:00:00.000Z",
      generationsToday: 0,
      generationsDate: new Date().toISOString().slice(0, 10),
    };
  }
  return {
    id: session.userId,
    name: session.name,
    email: session.email,
    plan: session.plan,
    createdAt: new Date().toISOString(),
    generationsToday: 0,
    generationsDate: new Date().toISOString().slice(0, 10),
  };
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}
