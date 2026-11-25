import { useLocale } from "@/lib/i18n";

export function Faq() {
  const { copy } = useLocale();
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto w-full max-w-3xl px-4 py-12">
      <h2 id="faq-title" className="mb-6 text-center text-2xl font-extrabold text-foreground sm:text-3xl">
        {copy.faq.title}
      </h2>
      <div className="space-y-3">
        {copy.faq.items.map((item) => (
          <details
            key={item.question}
            className="group rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/40"
          >
            <summary className="cursor-pointer list-none text-sm font-bold text-foreground marker:hidden sm:text-base">
              <span className="ml-2 text-primary transition-transform duration-300 group-open:rotate-90 inline-block">
                ◀
              </span>
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
