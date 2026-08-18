const steps = [
  {
    n: "01",
    title: "Describe the email",
    text: "A topic is enough. Add a recipient or extra context if you want tighter copy.",
  },
  {
    n: "02",
    title: "Pick tone and length",
    text: "Professional, friendly, formal, persuasive, or concise — from a short nudge to a full letter.",
  },
  {
    n: "03",
    title: "Copy and send",
    text: "Quill returns a subject line and body you can paste into any inbox.",
  },
];

export function HowItWorks() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.2em] text-copper uppercase">How it works</p>
        <h2 className="mt-3 max-w-xl font-serif text-4xl text-ink sm:text-5xl">Three choices. One finished email.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.n} className="rounded-[28px] border border-line bg-white/60 p-6">
              <p className="font-serif text-3xl text-sage">{step.n}</p>
              <h3 className="mt-4 text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
