export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[32px] border border-line bg-white/55 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs tracking-[0.2em] text-copper uppercase">The service</p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">An inbox assistant, not another chatbot.</h2>
        </div>
        <div className="space-y-4 text-sm leading-7 text-muted sm:text-base">
          <p>
            Quill is an AI email generator for follow-ups, intros, outreach, and internal notes.
            You describe the situation, pick a tone and a length, and get a subject line plus a body
            you can paste into Gmail, Outlook, or anywhere else.
          </p>
          <p>
            Free accounts can generate a handful of drafts per day. Pro removes the cap.
            The model layer is mock by default so the product works without an API bill, and a single
            environment variable switches it to OpenAI.
          </p>
        </div>
      </div>
    </section>
  );
}
