// الصفحة الرئيسية: كل الأدوات في مكان واحد + روابط لصفحة كل منصة.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, ShieldCheck, Zap } from "lucide-react";

import { AdSlot } from "@/components/AdSlot";
import { Downloader } from "@/components/Downloader";
import { Faq, FAQ_ITEMS } from "@/components/Faq";
import { PlatformIcon } from "@/components/PlatformIcon";
import { SiteLayout, TOOL_LINKS } from "@/components/SiteLayout";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { PLATFORM_META } from "@/lib/platforms";

const TITLE = "تحميل فيديوهات يوتيوب وتيك توك وانستجرام وفيسبوك مجاناً | سناب سيف";
const DESCRIPTION =
  "تحميل ريلز انستجرام وتنزيل فيديو تيك توك بدون علامة مائية، وتحميل من يوتيوب وفيسبوك بجودة HD وصوت MP3 — مجاناً وبدون برامج أو تسجيل دخول.";

// بيانات منظمة للأسئلة الشائعة لتظهر كنتائج منسّقة في جوجل.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "تحميل ريلز انستجرام, تنزيل فيديو تيك توك بدون علامة, تحميل من يوتيوب وفيسبوك, تحميل فيديو, تحويل يوتيوب الى mp3",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    // رابط canonical نسبي يُحلّ تلقائياً على النطاق النهائي.
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(FAQ_SCHEMA) }],
  }),
});

const PLATFORMS: Platform[] = ["youtube", "tiktok", "instagram", "facebook"];

function HomePage() {
  return (
    <div className="min-h-screen bg-background font-body">
      {/* الشريط العلوي */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="/" className="flex items-center gap-2 font-heading text-lg font-extrabold text-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Download className="h-5 w-5" />
            </span>
            سناب سيف
          </a>
          <ThemeToggle />
        </div>
      </header>

      {/* إعلان علوي أسفل الشريط مباشرة */}
      <AdSlot variant="leaderboard" />

      <main>
        {/* القسم الرئيسي */}
        <section className="mx-auto max-w-5xl px-4 pb-4 pt-10 text-center">
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-foreground sm:text-4xl md:text-5xl">
            تحميل الفيديوهات من يوتيوب وتيك توك وانستجرام وفيسبوك
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            الصق الرابط وسنتعرف على المنصة تلقائياً: ريلز انستجرام، فيديو تيك توك بدون علامة مائية، فيديو
            يوتيوب بجودة HD أو صوت MP3، وفيديوهات فيسبوك — بدون برامج وبدون تسجيل دخول.
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {PLATFORMS.map((platform) => (
              <li
                key={platform}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-transform duration-300 hover:scale-105 ${PLATFORM_META[platform].badgeClass}`}
              >
                <PlatformIcon platform={platform} className="h-4 w-4" />
                {PLATFORM_META[platform].label}
              </li>
            ))}
          </ul>
        </section>

        {/* أداة التحميل */}
        <section aria-label="أداة التحميل" className="pb-2 pt-4">
          <Downloader />
        </section>

        {/* إعلان داخل المحتوى */}
        <AdSlot variant="native" />

        {/* المزايا */}
        <section aria-labelledby="features-title" className="mx-auto max-w-5xl px-4 py-6">
          <h2 id="features-title" className="mb-6 text-center text-2xl font-extrabold text-foreground">
            لماذا سناب سيف؟
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Zap, title: "سريع جداً", text: "استخراج الروابط خلال ثوانٍ بصفحة خفيفة تفتح فوراً." },
              { icon: ShieldCheck, title: "آمن وخاص", text: "بدون تسجيل دخول ولا نحتفظ بالفيديوهات أو الروابط." },
              { icon: Download, title: "جودات متعددة", text: "HD وجودات أقل، مع استخراج الصوت MP3 لفيديوهات يوتيوب." },
            ].map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <feature.icon className="mx-auto h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-bold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* الأسئلة الشائعة */}
        <Faq />
      </main>

      <footer className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-muted-foreground">
          <p className="font-bold text-foreground">سناب سيف — أداة تحميل فيديوهات مجانية</p>
          <p className="mx-auto mt-3 max-w-2xl leading-7">
            هذا الموقع غير تابع لأي من المنصات المذكورة. استخدم الأداة للمحتوى الذي تملكه أو المسموح لك
            باستخدامه، واحترم حقوق النشر وشروط استخدام كل منصة.
          </p>
          <p className="mt-4 text-xs">© {new Date().getFullYear()} جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
