// صندوق اللصق الذكي + بطاقة المعاينة + أزرار التحميل + رمز QR + السجل المحلي.
import { useServerFn } from "@tanstack/react-start";
import {
  ClipboardPaste,
  Copy,
  Download,
  Link2,
  Loader2,
  Music4,
  QrCode,
  Smartphone,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { PlatformIcon } from "@/components/PlatformIcon";
import { extractVideo } from "@/lib/extract.functions";
import { notifyHistoryChange, pushHistory } from "@/lib/history";
import {
  detectPlatform,
  isValidUrl,
  PLATFORM_META,
  type DownloadLink,
  type ExtractResult,
  type Platform,
} from "@/lib/platforms";

const POPUNDER_KEY = "sv-popunder-shown";
// نقطة دمج إعلان الخلفية (Adsterra / Monetag): ضع هنا رابط الشبكة الإعلانية.
const POPUNDER_URL = "";

/** إعلان خلفية واحد فقط في الجلسة، وفقط عند ضغط زر تحميل حقيقي. */
function triggerPopunder() {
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

/** يمرّر الرابط عبر وسيط الخادم ليُحفظ الملف مباشرة (مهم جداً على iPhone/Safari). */
function proxyUrl(link: DownloadLink, title: string) {
  const params = new URLSearchParams({ url: link.url, filename: `${title} - ${link.quality}` });
  return `/api/public/proxy-download?${params.toString()}`;
}

/** هيكل تحميل نابض أثناء جلب البيانات. */
function SkeletonCard() {
  return (
    <div className="mt-8 animate-pulse overflow-hidden rounded-2xl border border-border bg-card/70 p-4 backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="h-40 w-full rounded-xl bg-muted sm:h-24 sm:w-44" />
        <div className="flex-1 space-y-3 py-1">
          <div className="h-5 w-28 rounded-full bg-muted" />
          <div className="h-4 w-3/4 rounded bg-muted" />
          <div className="h-4 w-1/2 rounded bg-muted" />
        </div>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="h-12 rounded-xl bg-muted" />
        <div className="h-12 rounded-xl bg-muted" />
      </div>
    </div>
  );
}

/** platform اختياري: عند تمريره تصبح الأداة مخصصة لهذه المنصة في صفحتها. */
export function Downloader({ platform }: { platform?: Platform } = {}) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractResult | null>(null);
  const [qr, setQr] = useState<{ src: string; label: string } | null>(null);
  const runExtract = useServerFn(extractVideo);

  // التعرف الفوري على المنصة أثناء الكتابة/اللصق.
  const detected = useMemo(() => (url.trim() ? detectPlatform(url) : null), [url]);

  // إخفاء رمز QR عند تغيير النتيجة.
  useEffect(() => setQr(null), [result]);

  /** زر اللصق الذكي: يقرأ الحافظة ويملأ الحقل تلقائياً. */
  const onSmartPaste = async () => {
    try {
      const text = (await navigator.clipboard.readText()).trim();
      if (!text) {
        toast.info("الحافظة فارغة", { description: "انسخ رابط الفيديو أولاً ثم اضغط لصق." });
        return;
      }
      setUrl(text);
      toast.success("تم لصق الرابط", { description: "اضغط تحميل للمتابعة." });
    } catch {
      toast.error("تعذر الوصول للحافظة", { description: "الصق الرابط يدوياً في الحقل." });
    }
  };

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
      // حفظ في السجل المحلي (آخر 3 فيديوهات).
      pushHistory({
        title: response.result.title,
        thumbnail: response.result.thumbnail,
        platform: response.result.platform,
        sourceUrl: value,
        at: Date.now(),
      });
      notifyHistoryChange();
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

  /** توليد رمز QR لينقل المستخدم التحميل إلى هاتفه. */
  const onQr = async (link: DownloadLink) => {
    if (!result) return;
    try {
      const { default: QRCode } = await import("qrcode");
      const absolute = new URL(proxyUrl(link, result.title), window.location.origin).toString();
      const src = await QRCode.toDataURL(absolute, { width: 240, margin: 1 });
      setQr({ src, label: `${link.quality} · ${link.format.toUpperCase()}` });
    } catch {
      toast.error("تعذر توليد رمز QR");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4">
      <form onSubmit={onSubmit} noValidate className="relative">
        <div className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/70 p-3 shadow-lg shadow-black/5 backdrop-blur-xl transition-shadow duration-300 focus-within:shadow-xl sm:flex-row sm:items-center">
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
            {/* زر اللصق الذكي */}
            <button
              type="button"
              onClick={onSmartPaste}
              aria-label="لصق الرابط من الحافظة"
              title="لصق تلقائي"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background/60 px-2.5 text-xs font-semibold text-muted-foreground transition-all duration-300 hover:scale-105 hover:text-foreground"
            >
              <ClipboardPaste className="h-4 w-4" />
              لصق
            </button>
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

      {/* هيكل التحميل النابض */}
      {loading && <SkeletonCard />}

      {/* بطاقة المعاينة + روابط التحميل */}
      {result && !loading && (
        <article className="mt-8 animate-slide-up overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-lg backdrop-blur-xl">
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
                    href={proxyUrl(link, result.title)}
                    rel="noopener noreferrer"
                    download
                    onClick={triggerPopunder}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-all duration-300 hover:scale-[1.02] ${PLATFORM_META[result.platform].buttonClass}`}
                  >
                    {link.format === "mp3" ? (
                      <Music4 className="h-4 w-4" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    {link.quality} · {link.format.toUpperCase()}
                  </a>
                  {/* رمز QR لنقل التحميل إلى الهاتف */}
                  <button
                    type="button"
                    onClick={() => onQr(link)}
                    aria-label="رمز QR للتحميل على الهاتف"
                    title="رمز QR"
                    className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
                  >
                    <QrCode className="h-4 w-4" />
                  </button>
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

            {/* بطاقة رمز QR */}
            {qr && (
              <div className="mt-4 animate-slide-up rounded-xl border border-border bg-card p-4 text-center">
                <p className="flex items-center justify-center gap-2 text-sm font-bold text-foreground">
                  <Smartphone className="h-4 w-4 text-primary" />
                  امسح الرمز بهاتفك لتحميل ({qr.label})
                </p>
                <img
                  src={qr.src}
                  alt="رمز QR للتحميل على الهاتف"
                  width={200}
                  height={200}
                  className="mx-auto mt-3 h-44 w-44 rounded-lg bg-white p-2"
                />
                <button
                  type="button"
                  onClick={() => setQr(null)}
                  className="mt-3 text-xs text-muted-foreground underline-offset-4 hover:underline"
                >
                  إخفاء الرمز
                </button>
              </div>
            )}

            <p className="mt-3 text-xs text-muted-foreground">
              إذا لم يبدأ التحميل تلقائياً، استخدم زر النسخ ثم الصق الرابط في شريط المتصفح.
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
