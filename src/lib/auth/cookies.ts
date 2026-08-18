import { cookies } from "next/headers";
import { COOKIE_SESSION, SESSION_MAX_AGE } from "@/lib/constants";

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export async function setCookie(name: string, value: string) {
  const store = await cookies();
  store.set(name, value, cookieOptions());
}

export async function getCookie(name: string) {
  const store = await cookies();
  return store.get(name)?.value;
}

export async function clearAuthCookies() {
  const store = await cookies();
  store.set(COOKIE_SESSION, "", { ...cookieOptions(), maxAge: 0 });
}
