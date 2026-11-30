// الهيكل المشترك بين كل الصفحات: شريط علوي بقائمة أدوات + تذييل.
import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import type { ReactNode } from "react";

import { PlatformIcon } from "@/components/PlatformIcon";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { platformLabel, useLocale } from "@/lib/i18n";
import { PLATFORM_META, type Platform } from "@/lib/platforms";

// روابط الأدوات المنفصلة (كل منصة لها صفحة خاصة لتحسين الأرشفة في جوجل).
export const TOOL_LINKS: Array<{ platform: Platform; to: string }> = [
  { platform: "youtube", to: "/youtube" },
  { platform: "tiktok", to: "/tiktok" },
  { platform: "instagram", to: "/instagram" },
  { platform: "facebook", to: "/facebook" },
];

const LEGAL_LINKS = [
  { to: "/about", label: { ar: "عن سناب سيف", en: "About" } },
  { to: "/contact", label: { ar: "تواصل معنا", en: "Contact" } },
  { to: "/privacy", label: { ar: "الخصوصية", en: "Privacy" } },
  { to: "/terms", label: { ar: "الشروط", en: "Terms" } },
  { to: "/dmca", label: { ar: "حقوق النشر وDMCA", en: "Copyright / DMCA" } },
] as const;

// روابط الأدلة — نفس ستايل روابط الفوتر، لإعطاء صفحات Guides روابط داخلية.
const GUIDE_LINKS = [
  {
    to: "/guides/download-tiktok-without-watermark",
    label: { ar: "تحميل تيك توك بدون علامة مائية", en: "TikTok without watermark" },
  },
  {
    to: "/guides/download-instagram-reels",
    label: { ar: "تحميل ريلز انستجرام", en: "Download Instagram Reels" },
  },
  {
    to: "/guides/youtube-to-mp3",
    label: { ar: "تحويل يوتيوب إلى MP3", en: "YouTube to MP3" },
  },
  {
    to: "/guides/download-facebook-videos",
    label: { ar: "تحميل فيديو فيسبوك", en: "Download Facebook videos" },
  },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const { locale, copy } = useLocale();
  return (
    <div className="min-h-screen bg-background font-body">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-heading text-lg font-extrabold text-foreground">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Download className="h-5 w-5" />
            </span>
            {copy.site.brand}
          </Link>

          <nav aria-label={copy.site.navLabel} className="order-3 w-full sm:order-2 sm:w-auto">
            <ul className="flex flex-wrap items-center justify-center gap-1.5">
              {TOOL_LINKS.map(({ platform, to }) => (
                <li key={platform}>
                  <Link
                    to={to}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors duration-300 hover:bg-accent hover:text-foreground [&.active]:bg-accent [&.active]:text-foreground"
                  >
                    <PlatformIcon platform={platform} className="h-4 w-4" />
                    {platformLabel(platform, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="order-2 flex items-center gap-2 sm:order-3">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {children}

      <footer className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-muted-foreground">
          <p className="font-bold text-foreground">{copy.site.footerTitle}</p>
          <ul aria-label={copy.site.footerNav} className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
            <li>
              <Link to="/" className="hover:text-foreground">
                {copy.site.home}
              </Link>
            </li>
            {TOOL_LINKS.map(({ platform, to }) => (
              <li key={platform}>
                <Link to={to} className="hover:text-foreground">
                  {copy.site.downloadPrefix}{platformLabel(platform, locale)}
                </Link>
              </li>
            ))}
            {LEGAL_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="hover:text-foreground">
                  {label[locale]}
                </Link>
              </li>
            ))}
            {GUIDE_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="hover:text-foreground">
                  {label[locale]}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-4 max-w-2xl leading-7">
            {copy.site.disclaimer}
          </p>
          <p className="mt-4 text-xs">© {new Date().getFullYear()} {copy.site.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
