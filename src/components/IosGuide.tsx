// صندوق إرشادي لمستخدمي iPhone: كيف يحفظ الفيديو في ألبوم الصور.
import { Apple, ImageDown } from "lucide-react";

import { useLocale } from "@/lib/i18n";

export function IosGuide() {
  const { copy } = useLocale();
  return (
    <section
      aria-labelledby="ios-guide-title"
      className="mx-auto w-full max-w-3xl px-4 py-6"
    >
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5 backdrop-blur">
        <h2
          id="ios-guide-title"
          className="flex items-center gap-2 font-heading text-lg font-extrabold text-foreground"
        >
          <Apple className="h-5 w-5 text-primary" aria-hidden="true" />
          {copy.ios.title}
        </h2>
        <ol className="mt-4 space-y-2 text-sm leading-7 text-muted-foreground">
          {copy.ios.steps.map((step, index) => <li key={step}>{index + 1}. {step}</li>)}
        </ol>
        <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <ImageDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          {copy.ios.note}
        </p>
      </div>
    </section>
  );
}
