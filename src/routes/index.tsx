// الصفحة الرئيسية: كل الأدوات في مكان واحد + روابط لصفحة كل منصة.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, ShieldCheck, Zap } from "lucide-react";

import { AdSlot } from "@/components/AdSlot";
import { Downloader } from "@/components/Downloader";
import { DownloadHistory } from "@/components/DownloadHistory";
import { Faq } from "@/components/Faq";
import { IosGuide } from "@/components/IosGuide";
import { PlatformIcon } from "@/components/PlatformIcon";
import { SiteLayout, TOOL_LINKS } from "@/components/SiteLayout";
import { MESSAGES, platformLabel, useLocale } from "@/lib/i18n";
import { localeFromMatches } from "@/lib/locale";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { PLATFORM_META } from "@/lib/platforms";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: ({ matches }) => {
    const locale = localeFromMatches(matches);
    const home = MESSAGES[locale].home;
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MESSAGES[locale].faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    };
    const appSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: locale === "ar" ? "سناب سيف" : "SnapSave",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web, Android, iOS",
      inLanguage: locale,
      description: home.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      // ملاحظة: لا نضع aggregateRating لأن تقييم 4.8/1284 لم يكن موثّقاً
      // بمصدر تقييمات حقيقي، وجوجل قد يعتبره تضليلاً.
    };

    return {
      meta: [
        { title: home.title },
        { name: "description", content: home.description },
        { name: "keywords", content: home.keywords },
        { property: "og:title", content: home.title },
        { property: "og:description", content: home.description },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: locale === "ar" ? "ar_AR" : "en_US" },
        { property: "og:url", content: "https://snapsav.xyz/" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: home.title },
        { name: "twitter:description", content: home.description },
      ],
      links: [
        { rel: "canonical", href: "https://snapsav.xyz/" },
        { rel: "alternate", hreflang: "ar", href: "https://snapsav.xyz/" },
        { rel: "alternate", hreflang: "en", href: "https://snapsav.xyz/" },
        { rel: "alternate", hreflang: "x-default", href: "https://snapsav.xyz/" },
      ],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(faqSchema) },
        { type: "application/ld+json", children: JSON.stringify(appSchema) },
      ],
    };
  },
});

function HomePage() {
  const { locale, copy } = useLocale();
  return (
    <SiteLayout>
      {/* إعلان علوي أسفل الشريط مباشرة */}
      <AdSlot variant="leaderboard" />

      <main>
        {/* القسم الرئيسي */}
        <section className="mx-auto max-w-5xl px-4 pb-4 pt-10 text-center">
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {copy.home.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            {copy.home.intro}
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {TOOL_LINKS.map(({ platform, to }) => (
              <li key={platform}>
                <Link
                  to={to}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-transform duration-300 hover:scale-105 ${PLATFORM_META[platform].badgeClass}`}
                >
                  <PlatformIcon platform={platform} className="h-4 w-4" />
                  {platformLabel(platform, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* أداة التحميل */}
        <section aria-label={copy.home.downloaderLabel} className="pb-2 pt-4">
          <Downloader />
        </section>

        {/* آخر التحميلات (محفوظة في جهاز المستخدم) */}
        <DownloadHistory />

        {/* دليل مستخدمي الآيفون */}
        <IosGuide />

        {/* إعلان داخل المحتوى */}
        <AdSlot variant="native" />

        {/* المزايا */}
        <section aria-labelledby="features-title" className="mx-auto max-w-5xl px-4 py-6">
          <h2 id="features-title" className="mb-6 text-center text-2xl font-extrabold text-foreground">
            {copy.home.featuresTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {copy.home.features.map((feature, index) => {
              const FeatureIcon = [Zap, ShieldCheck, Download][index] ?? Zap;
              return (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <FeatureIcon className="mx-auto h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-bold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{feature.text}</p>
              </article>
              );
            })}
          </div>
        </section>

        {/* صفحات الأدوات المنفصلة */}
        <section aria-labelledby="tools-title" className="mx-auto max-w-5xl px-4 py-6">
          <h2 id="tools-title" className="mb-6 text-center text-2xl font-extrabold text-foreground">
            {copy.home.toolsTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {TOOL_LINKS.map(({ platform, to }) => (
              <Link
                key={platform}
                to={to}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-start transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <PlatformIcon platform={platform} className="mt-1 h-6 w-6 shrink-0" />
                <span>
                  <span className="block font-bold text-foreground">
                    {locale === "en" ? PLATFORM_PAGES[platform].en.h1 : PLATFORM_PAGES[platform].h1}
                  </span>
                  <span className="mt-1 block text-sm leading-7 text-muted-foreground">
                    {locale === "en" ? PLATFORM_PAGES[platform].en.intro : PLATFORM_PAGES[platform].intro}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* الأسئلة الشائعة */}
        <Faq />
      </main>
    </SiteLayout>
  );
}
