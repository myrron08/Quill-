const faqs = [
  {
    q: "Do I need an OpenAI key?",
    a: "No. The app ships with a mock generator that still respects topic, tone, length, and language. Set LLM_PROVIDER=openai and OPENAI_API_KEY when you want a live model.",
  },
  {
    q: "Where are accounts stored?",
    a: "For this MVP, users live in encrypted httpOnly cookies so the demo works on Vercel without a database. The auth module is isolated, so swapping in Supabase or Auth.js is a store change, not a rewrite.",
  },
  {
    q: "What is included in Premium?",
    a: "Pro removes the daily generation cap and is meant for people who write mail all day. Checkout is a realistic UI flow; Stripe is intentionally left as a one-file integration later.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. The landing page, auth screens, dashboard, pricing, and profile are laid out for mobile, tablet, and desktop.",
  },
  {
    q: "Is the copy saved?",
    a: "Generated emails are kept in your browser history on the dashboard so you can copy them later. They are not uploaded to a database in this MVP.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs tracking-[0.2em] text-copper uppercase">FAQ</p>
        <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Answers before you sign up.</h2>
        <div className="mt-8 divide-y divide-line rounded-[28px] border border-line bg-white/60">
          {faqs.map((item) => (
            <details key={item.q} className="group px-5 py-4 sm:px-6">
              <summary className="cursor-pointer list-none text-base font-medium text-ink marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
