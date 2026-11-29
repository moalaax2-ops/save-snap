// عرض موحّد لصفحات الأدلة — نفس تصميم ومكوّنات صفحات المنصات، بلا أي تغيير بصري.
import { Link } from "@tanstack/react-router";

import { AdSlot } from "@/components/AdSlot";
import { Downloader } from "@/components/Downloader";
import { IosGuide } from "@/components/IosGuide";
import { SiteLayout, TOOL_LINKS } from "@/components/SiteLayout";
import { platformLabel, useLocale } from "@/lib/i18n";
import type { GuideContent } from "@/lib/guides";
import { PlatformIcon } from "@/components/PlatformIcon";

export function GuidePageView({ content }: { content: GuideContent }) {
  const { locale, copy } = useLocale();
  const text = locale === "en" ? content.en : content;

  return (
    <SiteLayout>
      <AdSlot variant="leaderboard" />

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-4 pt-10 text-center">
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
            {text.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            {text.intro}
          </p>
        </section>

        <section aria-label={copy.home.downloaderLabel} className="pb-2 pt-2">
          <Downloader platform={content.tool} />
        </section>

        <IosGuide />

        <section aria-labelledby="steps-title" className="mx-auto max-w-3xl px-4 py-10">
          <h2 id="steps-title" className="mb-5 text-center text-2xl font-extrabold text-foreground">
            {copy.platformPage.steps}
          </h2>
          <ol className="space-y-3">
            {text.steps.map((step, index) => (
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

        {text.sections.map((section) => (
          <section key={section.heading} className="mx-auto max-w-3xl px-4 py-6">
            <h2 className="mb-4 text-center text-2xl font-extrabold text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-3 text-sm leading-8 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section aria-labelledby="faq-title" className="mx-auto w-full max-w-3xl px-4 py-10">
          <h2 id="faq-title" className="mb-6 text-center text-2xl font-extrabold text-foreground sm:text-3xl">
            {copy.faq.title}
          </h2>
          <div className="space-y-3">
            {text.faq.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/40"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-foreground marker:hidden sm:text-base">
                  <span className="me-2 inline-block text-primary transition-transform duration-300 group-open:rotate-90">
                    ◀
                  </span>
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="others-title" className="mx-auto max-w-5xl px-4 pb-12">
          <h2 id="others-title" className="mb-5 text-center text-xl font-extrabold text-foreground">
            {copy.platformPage.otherTools}
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {TOOL_LINKS.filter((link) => link.platform !== content.tool).map(({ platform, to }) => (
              <Link
                key={platform}
                to={to}
                className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card p-4 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <PlatformIcon platform={platform} className="h-5 w-5" />
                {copy.site.downloadPrefix}
                {platformLabel(platform, locale)}
              </Link>
            ))}
            <Link
              to={content.toolPath}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card p-4 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <PlatformIcon platform={content.tool} className="h-5 w-5" />
              {copy.site.downloadPrefix}
              {platformLabel(content.tool, locale)}
            </Link>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
