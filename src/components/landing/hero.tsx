import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,114,78,0.12),transparent_32%),radial-gradient(circle_at_left,rgba(47,93,69,0.12),transparent_28%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex rounded-full border border-line bg-white/70 px-3 py-1 text-xs tracking-[0.18em] text-muted uppercase">
            AI email generator
          </p>
          <h1 className="max-w-xl font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            Write the email. Keep your voice.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted">
            Quill turns a topic, a tone, and a length into a ready-to-send email.
            Start in mock mode, then switch the model with one environment variable.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
              Start writing free
            </Link>
            <Link href="/login" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              Try the demo account
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">No credit card. Demo login: demo@quill.app / demo1234</p>
        </div>

        <div className="animate-float rounded-[32px] border border-line bg-white/80 p-5 shadow-[0_30px_80px_-40px_rgba(22,20,18,0.6)] sm:p-7">
          <div className="mb-4 flex items-center justify-between text-xs text-muted">
            <span>New message</span>
            <span className="rounded-full bg-paper-2 px-2 py-1">Professional · Medium</span>
          </div>
          <p className="text-sm font-medium text-ink">Subject: Following up after Thursday&apos;s demo</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-ink/80">
            <p>Hello Sam,</p>
            <p>
              I&apos;m writing about the product demo we ran on Thursday. I wanted to
              leave you with a clear snapshot of next steps rather than another long thread.
            </p>
            <p>
              If the framing works, I can send the revised proposal this week. If not,
              tell me what to adjust.
            </p>
            <p>Best regards,<br />Alex Rivera</p>
          </div>
        </div>
      </div>
    </section>
  );
}
