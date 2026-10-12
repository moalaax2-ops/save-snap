// بناء وسوم الرأس (عنوان/وصف/سكيما) لصفحات المنصات.
import type { PlatformPageContent } from "./platform-pages";

// الرابط المطلق للموقع: يُستخدم في canonical و og:url ليثبت لجوجل صفحة المصدر.
export const SITE_URL = "https://snap-save-arabic.lovable.app";

export function buildPlatformHead(content: PlatformPageContent) {
  const absoluteUrl = `${SITE_URL}${content.path}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: content.h1,
    step: content.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };

  return {
    meta: [
      { title: content.title },
      { name: "description", content: content.description },
      { name: "keywords", content: content.keywords },
      { property: "og:title", content: content.title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:url", content: absoluteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: content.title },
      { name: "twitter:description", content: content.description },
    ],
    links: [{ rel: "canonical", href: absoluteUrl }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(howTo) },
    ],
  };
}
