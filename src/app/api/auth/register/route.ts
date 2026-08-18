import { createSession } from "@/lib/auth/session";
import { createUser } from "@/lib/auth/store";
import { hashPassword } from "@/lib/auth/password";
import { apiError, readJsonBody } from "@/lib/http";
import { formatZodError, registerSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await readJsonBody(request);
    if (!body.ok) {
      return apiError("Send name, email, and password as JSON", 400);
    }

    const parsed = registerSchema.safeParse(body.data);
    if (!parsed.success) {
      return apiError(formatZodError(parsed.error), 400);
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
      createdAt: user.createdAt,
      generationsToday: user.generationsToday,
      generationsDate: user.generationsDate,
    });
    return Response.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create the account";
    const status = message.includes("already exists") || message.includes("reserved") ? 409 : 500;
    return apiError(message, status);
  }
}
