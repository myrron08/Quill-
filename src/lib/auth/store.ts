import { COOKIE_USERS, DEMO_ACCOUNT } from "@/lib/constants";
import { decryptPayload, encryptPayload } from "@/lib/auth/crypto";
import { getCookie, setCookie } from "@/lib/auth/cookies";
import { todayKey } from "@/lib/utils";
import type { Plan, PublicUser, UserRecord } from "@/lib/types";

const DEMO_USER: UserRecord = {
  id: "demo-user",
  name: DEMO_ACCOUNT.name,
  email: DEMO_ACCOUNT.email,
  passwordHash: "demo",
  plan: "pro",
  createdAt: "2026-01-12T10:00:00.000Z",
  generationsToday: 0,
  generationsDate: todayKey(),
};

function toPublic(user: UserRecord): PublicUser {
  const { passwordHash, ...rest } = user;
  void passwordHash;
  return rest;
}

function normalize(user: UserRecord): UserRecord {
  if (user.generationsDate === todayKey()) return user;
  return { ...user, generationsToday: 0, generationsDate: todayKey() };
}

export async function listUsers(): Promise<UserRecord[]> {
  const raw = await getCookie(COOKIE_USERS);
  if (!raw) return [];
  try {
    const payload = await decryptPayload<{ users: UserRecord[] }>(raw);
    return (payload.users ?? []).map(normalize);
  } catch {
    return [];
  }
}

export async function persistUsers(users: UserRecord[]) {
  const token = await encryptPayload({ users });
  await setCookie(COOKIE_USERS, token);
}

export async function findUserByEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  if (normalized === DEMO_ACCOUNT.email) {
    const users = await listUsers();
    return users.find((user) => user.email === DEMO_ACCOUNT.email) ?? DEMO_USER;
  }
  const users = await listUsers();
  return users.find((user) => user.email === normalized);
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}) {
  const email = input.email.trim().toLowerCase();
  if (email === DEMO_ACCOUNT.email) {
    throw new Error("This email is reserved for the demo account");
  }

  const users = await listUsers();
  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists");
  }

  const user: UserRecord = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email,
    passwordHash: input.passwordHash,
    plan: "free",
    createdAt: new Date().toISOString(),
    generationsToday: 0,
    generationsDate: todayKey(),
  };

  await persistUsers([...users, user]);
  return toPublic(user);
}

export async function saveUser(next: UserRecord) {
  if (next.email === DEMO_ACCOUNT.email) {
    const users = await listUsers();
    const withoutDemo = users.filter((user) => user.email !== DEMO_ACCOUNT.email);
    await persistUsers([...withoutDemo, next]);
    return toPublic(next);
  }

  const users = await listUsers();
  const index = users.findIndex((user) => user.id === next.id);
  if (index === -1) {
    await persistUsers([...users, next]);
  } else {
    const copy = [...users];
    copy[index] = next;
    await persistUsers(copy);
  }
  return toPublic(next);
}

export async function incrementGeneration(user: UserRecord) {
  const current = normalize(user);
  const updated: UserRecord = {
    ...current,
    generationsToday: current.generationsToday + 1,
  };
  await saveUser(updated);
  return updated;
}

export function canGenerate(user: UserRecord, dailyLimit: number) {
  const current = normalize(user);
  if (current.plan === "pro") return { ok: true as const, user: current };
  if (current.generationsToday >= dailyLimit) {
    return { ok: false as const, user: current };
  }
  return { ok: true as const, user: current };
}

export function toPublicUser(user: UserRecord): PublicUser {
  return toPublic(normalize(user));
}

export function asPublicPlan(plan: Plan): Plan {
  return plan;
}
