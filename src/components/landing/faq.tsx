const faqs = [
  {
    q: "Do I need an OpenAI key?",
    a: "No. You can generate emails right after sign-up. If you later add your own key, the app can use a live model instead.",
  },
  {
    q: "Is this free?",
    a: "Yes, with 5 emails per day. Pro removes that limit.",
  },
  {
    q: "What do I get with Pro?",
    a: "Unlimited drafts and a Pro badge on your profile. Checkout is a demo flow — nothing is charged.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes. Layouts are made for phone, tablet, and desktop.",
  },
  {
    q: "Where are my drafts?",
    a: "Recent ones stay in this browser on the dashboard. They are not stored on a server.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs tracking-[0.2em] text-copper uppercase">FAQ</p>
        <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Quick answers</h2>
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
