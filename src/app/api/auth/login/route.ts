import { DEMO_ACCOUNT } from "@/lib/constants";
import { createSession } from "@/lib/auth/session";
import { findUserByEmail } from "@/lib/auth/store";
import { verifyPassword } from "@/lib/auth/password";
import { apiError, readJsonBody } from "@/lib/http";
import { formatZodError, loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await readJsonBody(request);
    if (!body.ok) {
      return apiError("Send email and password as JSON", 400);
    }

    const parsed = loginSchema.safeParse(body.data);
    if (!parsed.success) {
      return apiError(formatZodError(parsed.error), 400);
    }

    const email = parsed.data.email.trim().toLowerCase();
    const user = await findUserByEmail(email);

    if (!user) {
      return apiError("No account found for this email", 401);
    }

    const ok =
      email === DEMO_ACCOUNT.email
        ? parsed.data.password === DEMO_ACCOUNT.password
        : Boolean(user.passwordHash) && (await verifyPassword(parsed.data.password, user.passwordHash));

    if (!ok) {
      return apiError("Incorrect email or password", 401);
    }

    await createSession(user);
    return Response.json({ ok: true });
  } catch {
    return apiError("Could not log you in. Please try again.", 500);
  }
}
