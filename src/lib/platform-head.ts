// بناء وسوم الرأس (عنوان/وصف/سكيما) لصفحات المنصات.
import type { PlatformPageContent } from "./platform-pages";
import type { Locale } from "./locale";

// الرابط المطلق للموقع: يُستخدم في canonical و og:url ليثبت لجوجل صفحة المصدر.
export const SITE_URL = "https://snapsav.xyz";

export function buildPlatformHead(content: PlatformPageContent, locale: Locale) {
  const text = locale === "en" ? content.en : content;
  const absoluteUrl = `${SITE_URL}${content.path}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: text.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: text.h1,
    step: text.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };

  return {
    meta: [
      { title: text.title },
      { name: "description", content: text.description },
      { name: "keywords", content: text.keywords },
      { property: "og:title", content: text.title },
      { property: "og:description", content: text.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale === "ar" ? "ar_AR" : "en_US" },
      { property: "og:url", content: absoluteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: text.title },
      { name: "twitter:description", content: text.description },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl },
      // نفس الصفحة بلغتين (اللغة تُختار عبر الكوكي/المتصفح، والرابط واحد):
      // hreflang يخبر جوجل أن الصفحة لها نسخة عربية وإنجليزية.
      { rel: "alternate", hreflang: "ar", href: absoluteUrl },
      { rel: "alternate", hreflang: "en", href: absoluteUrl },
      { rel: "alternate", hreflang: "x-default", href: absoluteUrl },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(howTo) },
    ],
  };
}
