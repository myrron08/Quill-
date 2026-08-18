"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { readResponseJson } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const number = String(form.get("card") ?? "").replace(/\s/g, "");
    const expiry = String(form.get("expiry") ?? "");
    const cvc = String(form.get("cvc") ?? "");

    if (!/^\d{16}$/.test(number)) {
      setError("Enter a 16-digit card number. Use 4242 4242 4242 4242 for the demo.");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Expiry should look like 12/28.");
      return;
    }
    if (!/^\d{3}$/.test(cvc)) {
      setError("CVC should be 3 digits.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/billing/upgrade", { method: "POST" });
      const data = await readResponseJson<{ error?: string }>(response);
      if (!response.ok) throw new Error(data?.error ?? "Payment failed");
      router.push("/pricing?upgraded=1");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center px-4 py-12">
      <Logo className="mb-8 justify-center" />
      <Card className="p-6 sm:p-8">
        <p className="text-xs tracking-[0.18em] text-muted uppercase">Mock Stripe checkout</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">Upgrade to Pro</h1>
        <p className="mt-2 mb-6 text-sm text-muted">
          Nothing is charged. Use <span className="text-ink">4242 4242 4242 4242</span> to complete the flow.
        </p>
        {error ? <Alert tone="error" className="mb-4">{error}</Alert> : null}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="card">Card number</Label>
            <Input id="card" name="card" inputMode="numeric" placeholder="4242 4242 4242 4242" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiry">Expiry</Label>
              <Input id="expiry" name="expiry" placeholder="12/28" required />
            </div>
            <div>
              <Label htmlFor="cvc">CVC</Label>
              <Input id="cvc" name="cvc" inputMode="numeric" placeholder="123" required />
            </div>
          </div>
          <Button type="submit" className="w-full" variant="copper" disabled={pending}>
            {pending ? "Confirming…" : "Pay $12 and upgrade"}
          </Button>
          <p className="text-center text-sm text-muted">
            <Link href="/pricing" className="underline">
              Back to pricing
            </Link>
          </p>
        </form>
      </Card>
    </main>
  );
}
