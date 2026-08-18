import { createSession, readSession, userFromSession } from "@/lib/auth/session";
import { findUserByEmail, saveUser } from "@/lib/auth/store";
import { apiError } from "@/lib/http";

export async function POST() {
  try {
    const session = await readSession();
    if (!session) {
      return apiError("Please log in first", 401);
    }

    const stored = await findUserByEmail(session.email);
    const current = stored ?? userFromSession(session);
    const updated = { ...current, plan: "pro" as const };
    await saveUser(updated);
    await createSession(updated);
    return Response.json({ ok: true, plan: "pro" });
  } catch {
    return apiError("Checkout failed. Please try again.", 500);
  }
}
