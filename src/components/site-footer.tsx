import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/80 bg-paper-2/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">
            Drafts for follow-ups, intros, and the emails you keep putting off.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted">
          <Link href="/pricing" className="hover:text-ink">
            Pricing
          </Link>
          <Link href="/login" className="hover:text-ink">
            Login
          </Link>
          <Link href="/register" className="hover:text-ink">
            Sign up
          </Link>
        </div>
      </div>
    </footer>
  );
}
