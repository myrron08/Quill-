import { NextResponse } from "next/server";
import { createSession, readSession } from "@/lib/auth/session";
import { findUserByEmail, saveUser } from "@/lib/auth/store";

export async function POST() {
  try {
    const session = await readSession();
    if (!session) {
      return NextResponse.json({ error: "Please log in first" }, { status: 401 });
    }

    const user = await findUserByEmail(session.email);
    if (!user) {
      await createSession({
        id: session.userId,
        email: session.email,
        name: session.name,
        plan: "pro",
      });
      return NextResponse.json({ ok: true, plan: "pro" });
    }

    const updated = { ...user, plan: "pro" as const };
    await saveUser(updated);
    await createSession(updated);
    return NextResponse.json({ ok: true, plan: "pro" });
  } catch {
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}
