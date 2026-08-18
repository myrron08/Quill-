import { AuthForm } from "@/components/auth-form";
import { Logo } from "@/components/logo";
import { Card } from "@/components/ui/card";
import { safePath } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-12">
      <Logo className="mb-8 justify-center" />
      <Card className="p-6 sm:p-8">
        <h1 className="font-serif text-4xl text-ink">Welcome back</h1>
        <p className="mt-2 mb-6 text-sm text-muted">
          Use the demo account or log in with the email you registered.
        </p>
        <AuthForm mode="login" nextPath={safePath(params.next)} />
      </Card>
    </main>
  );
}
