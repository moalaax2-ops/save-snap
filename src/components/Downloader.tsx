// صندوق اللصق الذكي + بطاقة المعاينة + أزرار التحميل.
import { useServerFn } from "@tanstack/react-start";
import { Copy, Download, Link2, Loader2, Music4 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { PlatformIcon } from "@/components/PlatformIcon";
import { extractVideo } from "@/lib/extract.functions";
import {
  detectPlatform,
  isValidUrl,
  PLATFORM_META,
  type DownloadLink,
  type ExtractResult,
  type Platform,
} from "@/lib/platforms";

const POPUNDER_KEY = "sv-popunder-shown";
// نقطة دمج إعلان الخلفية: ضع هنا رابط الشبكة الإعلانية الخاص بك.
const POPUNDER_URL = "";

/** إعلان خلفية واحد فقط في الجلسة، وفقط عند ضغط زر تحميل حقيقي. */
function triggerPopunderOnce() {
  if (!POPUNDER_URL) return;
  try {
    if (sessionStorage.getItem(POPUNDER_KEY)) return;
    sessionStorage.setItem(POPUNDER_KEY, "1");
  } catch {
    return;
  }
  const win = window.open(POPUNDER_URL, "_blank", "noopener,noreferrer");
  win?.blur();
  window.focus();
}

/** platform اختياري: عند تمريره تصبح الأداة مخصصة لهذه المنصة في صفحتها. */
export function Downloader({ platform }: { platform?: Platform } = {}) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractResult | null>(null);
  const runExtract = useServerFn(extractVideo);

  // التعرف الفوري على المنصة أثناء الكتابة/اللصق.
  const detected = useMemo(() => (url.trim() ? detectPlatform(url) : null), [url]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = url.trim();

    if (!isValidUrl(value)) {
      toast.error("الرابط غير صالح", { description: "الصق رابطاً كاملاً يبدأ بـ https://" });
      return;
    }
    if (!detected) {
      toast.error("منصة غير مدعومة", {
        description: "ندعم حالياً يوتيوب وفيسبوك وإنستجرام وتيك توك فقط.",
      });
      return;
    }
    // في صفحة منصة محددة ننبّه المستخدم لو لصق رابطاً من منصة أخرى (مع إكمال العملية).
    if (platform && detected !== platform) {
      toast.info(`هذا رابط ${PLATFORM_META[detected].label}`, {
        description: `سنعالجه الآن، ولصفحة مخصصة افتح أداة ${PLATFORM_META[detected].label}.`,
      });
    }

    setLoading(true);
    setResult(null);
    try {
      const response = await runExtract({ data: { url: value } });
      if (!response.ok) {
        toast.error("تعذر جلب الفيديو", { description: response.error });
        return;
      }
      setResult(response.result);
      toast.success("تم تجهيز روابط التحميل", { description: "اختر الجودة المناسبة بالأسفل." });
    } catch (error) {
      console.error(error);
      toast.error("خطأ في الاتصال", { description: "تحقق من اتصالك بالإنترنت وحاول مجدداً." });
    } finally {
      setLoading(false);
    }
  };

  const onCopy = async (link: DownloadLink) => {
    try {
      await navigator.clipboard.writeText(link.url);
      toast.success("تم نسخ الرابط", { description: "الصقه في المتصفح لبدء التحميل." });
    } catch {
      toast.error("تعذر نسخ الرابط");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4">
      <form onSubmit={onSubmit} noValidate className="relative">
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-lg shadow-black/5 transition-shadow duration-300 focus-within:shadow-xl sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 px-2">
            <Link2 className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="video-url" className="sr-only">
              رابط الفيديو
            </label>
            <input
              id="video-url"
              type="url"
              inputMode="url"
              dir="ltr"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://... الصق رابط الفيديو هنا"
              className="h-12 w-full bg-transparent text-left text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            {detected && (
              <span
                className={`hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${PLATFORM_META[detected].badgeClass}`}
              >
                <PlatformIcon platform={detected} className="h-4 w-4" />
                {PLATFORM_META[detected].label}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
            {loading ? "جاري المعالجة..." : "تحميل"}
          </button>
        </div>
        {detected && (
          <p className="mt-2 text-center text-xs text-muted-foreground sm:hidden">
            تم التعرف على المنصة: {PLATFORM_META[detected].label}
          </p>
        )}
      </form>

      {/* بطاقة المعاينة + روابط التحميل */}
      {result && (
        <article className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <div className="flex flex-col gap-4 p-4 sm:flex-row">
            {result.thumbnail ? (
              <img
                src={result.thumbnail}
                alt={result.title}
                loading="lazy"
                decoding="async"
                width={320}
                height={180}
                className="h-40 w-full rounded-xl object-cover sm:h-24 sm:w-44"
              />
            ) : (
              <div className="flex h-40 w-full items-center justify-center rounded-xl bg-muted sm:h-24 sm:w-44">
                <PlatformIcon platform={result.platform} className="h-8 w-8 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${PLATFORM_META[result.platform].badgeClass}`}
              >
                <PlatformIcon platform={result.platform} className="h-4 w-4" />
                {PLATFORM_META[result.platform].label}
              </span>
              <h3 className="mt-2 line-clamp-2 text-base font-bold text-foreground">{result.title}</h3>
            </div>
          </div>

          <div className="border-t border-border bg-muted/30 p-4">
            <h4 className="mb-3 text-sm font-bold text-foreground">روابط التحميل المتاحة</h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.download_links.map((link, index) => (
                <div key={`${link.url}-${index}`} className="flex items-center gap-2">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    onClick={triggerPopunderOnce}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-all duration-300 hover:scale-[1.02] ${PLATFORM_META[result.platform].buttonClass}`}
                  >
                    {link.format === "mp3" ? (
                      <Music4 className="h-4 w-4" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    {link.quality} · {link.format.toUpperCase()}
                  </a>
                  {/* بديل النسخ لو منع المصدر التحميل المباشر */}
                  <button
                    type="button"
                    onClick={() => onCopy(link)}
                    aria-label="نسخ الرابط"
                    title="نسخ الرابط"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              إذا لم يبدأ التحميل تلقائياً، استخدم زر النسخ ثم الصق الرابط في شريط المتصفح.
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
