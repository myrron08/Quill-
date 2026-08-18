import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="text-xs tracking-[0.2em] text-copper uppercase">404</p>
      <h1 className="mt-3 font-serif text-5xl text-ink">This page drifted off</h1>
      <p className="mt-3 text-muted">The address is unknown. Head back to the landing page or your dashboard.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className={cn(buttonVariants())}>
          Home
        </Link>
        <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline" }))}>
          Dashboard
        </Link>
      </div>
    </div>
  );
}
