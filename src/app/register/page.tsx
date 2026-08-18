import { AuthForm } from "@/components/auth-form";
import { Logo } from "@/components/logo";
import { Card } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-12">
      <Logo className="mb-8 justify-center" />
      <Card className="p-6 sm:p-8">
        <h1 className="font-serif text-4xl text-ink">Create an account</h1>
        <p className="mt-2 mb-6 text-sm text-muted">
          Free plan includes 5 generated emails per day. Upgrade anytime.
        </p>
        <AuthForm mode="register" />
      </Card>
    </main>
  );
}
