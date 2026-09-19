// عرض موحّد لصفحات المنصات المنفصلة (يوتيوب/تيك توك/انستجرام/فيسبوك).
import { Link } from "@tanstack/react-router";

import { AdSlot } from "@/components/AdSlot";
import { Downloader } from "@/components/Downloader";
import { DownloadHistory } from "@/components/DownloadHistory";
import { IosGuide } from "@/components/IosGuide";
import { PlatformIcon } from "@/components/PlatformIcon";
import { SiteLayout, TOOL_LINKS } from "@/components/SiteLayout";
import type { PlatformPageContent } from "@/lib/platform-pages";
import { PLATFORM_META, type Platform } from "@/lib/platforms";

export function PlatformPageView({
  platform,
  content,
}: {
  platform: Platform;
  content: PlatformPageContent;
}) {
  const others = TOOL_LINKS.filter((link) => link.platform !== platform);

  return (
    <SiteLayout>
      <AdSlot variant="leaderboard" />

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-4 pt-10 text-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${PLATFORM_META[platform].badgeClass}`}
          >
            <PlatformIcon platform={platform} className="h-4 w-4" />
            {PLATFORM_META[platform].label}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
            {content.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            {content.intro}
          </p>
        </section>

        <section aria-label="أداة التحميل" className="pb-2 pt-2">
          <Downloader platform={platform} />
        </section>

        <DownloadHistory />
        <IosGuide />


        {/* خطوات الاستخدام */}
        <section aria-labelledby="steps-title" className="mx-auto max-w-3xl px-4 py-10">
          <h2 id="steps-title" className="mb-5 text-center text-2xl font-extrabold text-foreground">
            خطوات التحميل
          </h2>
          <ol className="space-y-3">
            {content.steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-7 text-muted-foreground"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <AdSlot variant="native" />

        {/* أسئلة شائعة خاصة بالمنصة */}
        <section aria-labelledby="faq-title" className="mx-auto w-full max-w-3xl px-4 py-10">
          <h2 id="faq-title" className="mb-6 text-center text-2xl font-extrabold text-foreground sm:text-3xl">
            أسئلة شائعة عن تحميل {PLATFORM_META[platform].label}
          </h2>
          <div className="space-y-3">
            {content.faq.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/40"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-foreground marker:hidden sm:text-base">
                  <span className="ml-2 inline-block text-primary transition-transform duration-300 group-open:rotate-90">
                    ◀
                  </span>
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* روابط داخلية لبقية الأدوات */}
        <section aria-labelledby="others-title" className="mx-auto max-w-5xl px-4 pb-12">
          <h2 id="others-title" className="mb-5 text-center text-xl font-extrabold text-foreground">
            أدوات أخرى
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {others.map(({ platform: other, to }) => (
              <Link
                key={other}
                to={to}
                className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card p-4 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <PlatformIcon platform={other} className="h-5 w-5" />
                تحميل {PLATFORM_META[other].label}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
