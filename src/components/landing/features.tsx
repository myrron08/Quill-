import { Feather, Languages, Lock, Shuffle, Sparkles, Timer } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Voice, not boilerplate",
    text: "Tone controls keep the email human. No generic 'I hope this email finds you well' unless you ask for it.",
  },
  {
    icon: Timer,
    title: "Built for speed",
    text: "From topic to copy in a few seconds. History stays in your browser so you can reuse a draft.",
  },
  {
    icon: Shuffle,
    title: "Swap-ready AI layer",
    text: "Mock by default. Point LLM_PROVIDER at openai when you have a key. The UI does not change.",
  },
  {
    icon: Languages,
    title: "English and Russian",
    text: "Write the topic in either language. The generator follows the language you started with.",
  },
  {
    icon: Lock,
    title: "Accounts that just work",
    text: "Register, log in, log out. Sessions are signed cookies. A demo account is ready for reviewers.",
  },
  {
    icon: Feather,
    title: "Premium without Stripe lock-in",
    text: "Free plan has a daily cap. Upgrade is a polished checkout flow you can later wire to Stripe.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.2em] text-copper uppercase">Why Quill</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl text-ink sm:text-5xl">
          A small product with grown-up architecture.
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
