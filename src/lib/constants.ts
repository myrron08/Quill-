export const APP_NAME = "Quill";
export const APP_TAGLINE = "Emails that sound like you wrote them.";

export const DEMO_ACCOUNT = {
  email: "demo@quill.app",
  password: "demo1234",
  name: "Alex Rivera",
} as const;

export const FREE_DAILY_LIMIT = 5;

export const TONES = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "formal", label: "Formal" },
  { value: "persuasive", label: "Persuasive" },
  { value: "concise", label: "Concise" },
] as const;

export const LENGTHS = [
  { value: "short", label: "Short", hint: "~80 words" },
  { value: "medium", label: "Medium", hint: "~160 words" },
  { value: "long", label: "Long", hint: "~280 words" },
] as const;

export const COOKIE_SESSION = "quill_session";
export const COOKIE_USERS = "quill_users";

export const SESSION_MAX_AGE = 60 * 60 * 24 * 14;
