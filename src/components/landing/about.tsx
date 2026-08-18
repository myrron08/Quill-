export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[32px] border border-line bg-white/55 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs tracking-[0.2em] text-copper uppercase">What it is</p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">A draft when you don&apos;t want to stare at a blank email.</h2>
        </div>
        <div className="space-y-4 text-sm leading-7 text-muted sm:text-base">
          <p>
            Quill writes follow-ups, intros, and work notes. You say what the email is about,
            how it should sound, and how long it should be. You get a subject and a body back.
          </p>
          <p>
            Free plan is 5 drafts a day. Pro has no daily limit.
            You can use it without buying an API key.
          </p>
        </div>
      </div>
    </section>
  );
}
