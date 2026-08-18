import { Clock3, Globe, Lock, Sparkles, Wallet, Zap } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Sounds like a person",
    text: "Pick a tone so the draft isn't the same generic email every time.",
  },
  {
    icon: Zap,
    title: "Ready in seconds",
    text: "Topic in, subject and body out. Copy and send from whatever inbox you use.",
  },
  {
    icon: Globe,
    title: "English or Russian",
    text: "Write the topic in the language you need. The draft follows it.",
  },
  {
    icon: Clock3,
    title: "Keeps recent drafts",
    text: "Last emails stay on this device so you can open them again.",
  },
  {
    icon: Lock,
    title: "Your own account",
    text: "Sign up, log in, log out. That's it.",
  },
  {
    icon: Wallet,
    title: "Free, then Pro if you need it",
    text: "Five drafts a day on Free. Upgrade when that isn't enough.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.2em] text-copper uppercase">Why Quill</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl text-ink sm:text-5xl">
          Less time writing. Same email, actually sent.
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-[28px] border border-line bg-white/55 p-6">
              <feature.icon className="h-5 w-5 text-sage" />
              <h3 className="mt-4 text-lg font-medium text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
