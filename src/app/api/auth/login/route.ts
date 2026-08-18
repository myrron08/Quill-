import { NextResponse } from "next/server";
import { DEMO_ACCOUNT } from "@/lib/constants";
import { createSession } from "@/lib/auth/session";
import { findUserByEmail } from "@/lib/auth/store";
import { verifyPassword } from "@/lib/auth/password";
import { formatZodError, loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: formatZodError(parsed.error) }, { status: 400 });
    }

    const email = parsed.data.email.trim().toLowerCase();
    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "No account found for this email" }, { status: 401 });
    }

    const ok =
      email === DEMO_ACCOUNT.email
        ? parsed.data.password === DEMO_ACCOUNT.password
        : await verifyPassword(parsed.data.password, user.passwordHash);

    if (!ok) {
      return NextResponse.json({ error: "Incorrect email or password" }, { status: 401 });
    }

    await createSession(user);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not log you in. Please try again." }, { status: 500 });
  }
}
