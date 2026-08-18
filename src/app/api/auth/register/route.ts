import { NextResponse } from "next/server";
import { createSession } from "@/lib/auth/session";
import { createUser } from "@/lib/auth/store";
import { hashPassword } from "@/lib/auth/password";
import { formatZodError, registerSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: formatZodError(parsed.error) }, { status: 400 });
    }

    const user = await createUser({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: await hashPassword(parsed.data.password),
    });
    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create the account";
    const status = message.includes("already exists") || message.includes("reserved") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
