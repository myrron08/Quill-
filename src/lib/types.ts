export type Plan = "free" | "pro";

export type Tone = "professional" | "friendly" | "formal" | "persuasive" | "concise";
export type Length = "short" | "medium" | "long";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  plan: Plan;
  createdAt: string;
  generationsToday: number;
  generationsDate: string;
};

export type PublicUser = Omit<UserRecord, "passwordHash">;

export type SessionPayload = {
  userId: string;
  email: string;
  name: string;
  plan: Plan;
  createdAt?: string;
  generationsToday?: number;
  generationsDate?: string;
};

export type GenerateInput = {
  topic: string;
  tone: Tone;
  length: Length;
  recipient?: string;
  extra?: string;
};

export type GeneratedEmail = {
  subject: string;
  body: string;
  provider: string;
};
