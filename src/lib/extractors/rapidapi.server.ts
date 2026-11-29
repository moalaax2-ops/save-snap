// نقطة الربط الوحيدة مع مزوّدي الاستخراج على RapidAPI.
// ─────────────────────────────────────────────────────────────
// مكان وضع المفتاح: يُحفظ المفتاح باسم RAPIDAPI_KEY في أسرار المشروع
// (وليس داخل الكود). كل وحدات المنصات تستدعي الدوال من هنا فقط،
// لذلك تغيير المزوّد لاحقاً يتم من هذا الملف ومن ثوابت المضيف في كل وحدة.
// ─────────────────────────────────────────────────────────────

import type { DownloadLink } from "../platforms";

export class ExtractionError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

/** يقرأ المفتاح وقت التنفيذ (وليس وقت تحميل الملف). */
export function getRapidApiKey(): string {
  const key = process.env["RAPIDAPI_KEY"];
  if (!key) {
    throw new ExtractionError(
      "خدمة الاستخراج غير مهيأة بعد. يجب إضافة مفتاح RAPIDAPI_KEY في إعدادات المشروع.",
      503,
    );
  }
  return key;
}

export type RapidAttempt = { path: string; query?: Record<string, string> };

/** طلب GET موحّد إلى أي مضيف على RapidAPI مع ترويسات المصادقة. */
export async function rapidApiGet<T = unknown>(
  host: string,
  path: string,
  query: Record<string, string> = {},
): Promise<T> {
  const url = new URL(`https://${host}${path}`);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);

  // نقرأ المفتاح قبل محاولة الاتصال حتى تظهر رسالة "غير مهيأة" بوضوح.
  const apiKey = getRapidApiKey();

  let response: Response;
  try {
    response = await fetch(url, {
      // مهلة قصوى حتى لا يعلق الطلب إن تأخر المزوّد.
      signal: AbortSignal.timeout(25000),
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": host,
        accept: "application/json",
      },
    });
  } catch (error) {
    console.error(`فشل الاتصال بمزوّد الاستخراج ${host}:`, error);
    throw new ExtractionError("تأخرت خدمة الاستخراج في الرد، حاول مرة أخرى.", 504);
  }

  if (!response.ok) {
    const body = await response.text();
    console.error(`خطأ من ${host} [${response.status}] ${url.pathname}: ${body.slice(0, 400)}`);
    throw new ExtractionError(mapStatusMessage(response.status, host), statusOf(response.status));
  }

  const text = await response.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    console.error(`رد غير JSON من ${host}: ${text.slice(0, 300)}`);
    throw new ExtractionError("رد غير مفهوم من خدمة الاستخراج.", 502);
  }
}

function statusOf(status: number): number {
  if (status === 401 || status === 403) return 502;
  if (status === 429) return 429;
  return 502;
}

// ─────────────────────────────────────────────────────────────
// المزوّد الاحتياطي الموحّد: Social Media Downloader API Pro
// GET https://social-media-downloader-api-pro.p.rapidapi.com/extract?url=<video_url>
// (موثّق رسمياً على RapidAPI بتاريخ 2026-11-29: كل نقاط النهاية GET،
// وتبويب Body معطّل في /extract — لا يوجد جسم JSON. النسخة السابقة من
// هذا الملف كانت تستدعي POST /extract خطأً، فلم يكن البديل ليعمل.)
// يُستدعى أخيراً فقط، بعد فشل كل مزوّدي المنصة، حتى لا يستهلك
// رصيد الباقة المجانية إلا عند الحاجة. يحتاج نفس مفتاح RAPIDAPI_KEY
// وأن يكون المفتاح مشتركاً (Subscribe) في هذه الخدمة على RapidAPI.
// ─────────────────────────────────────────────────────────────
const PRO_HOST = "social-media-downloader-api-pro.p.rapidapi.com";

export async function extractFromProApi(rawUrl: string): Promise<{
  links: DownloadLink[];
  title: string | undefined;
  thumbnail: string | undefined;
} | null> {
  try {
    const data = await rapidApiGet<unknown>(PRO_HOST, "/extract", { url: rawUrl });
    const parsed = parseAnyVideoResponse(data);
    return parsed.links.length > 0 ? parsed : null;
  } catch (error) {
    const err = error as ExtractionError;
    if (err?.status === 503) throw err; // لا يوجد مفتاح أصلاً.
    // أي فشل آخر هنا يعني فقط أن البديل الموحّد غير متاح؛ نعيد null
    // ليُظهر المتصل رسالة الخطأ العامة، دون كسر باقي التدفق.
    console.error("فشل المزوّد الاحتياطي الموحّد:", error);
    return null;
  }
}

function mapStatusMessage(status: number, host: string): string {
  if (status === 401 || status === 403) {
    return `مفتاح RapidAPI غير مشترك في خدمة «${host}». افتح صفحة الخدمة على RapidAPI واضغط Subscribe (الباقة المجانية تكفي).`;
  }
  if (status === 429) return "تم تجاوز حد الاستخدام المسموح، جرّب بعد قليل.";
  if (status === 404) return "لم يتم العثور على الفيديو، تأكد أن الرابط عام وصحيح.";
  return "تعذر جلب بيانات الفيديو من المصدر.";
}

/** مزوّد واحد = مضيف على RapidAPI + المسارات التي يدعمها. */
export type Provider = {
  host: string;
  attempts: (url: string) => RapidAttempt[];
};

/**
 * يجرّب قائمة مزوّدين بالترتيب ويعيد أول رد يحتوي روابط فعلية.
 * فائدته: يكفي أن يكون المفتاح مشتركاً في خدمة واحدة من القائمة ليعمل الموقع.
 */
export async function extractFromProviders(
  providers: Provider[],
  rawUrl: string,
): Promise<{
  links: DownloadLink[];
  title: string | undefined;
  thumbnail: string | undefined;
} | null> {
  let sawSubscriptionIssue = false;

  for (const provider of providers) {
    for (const attempt of provider.attempts(rawUrl)) {
      try {
        const data = await rapidApiGet<unknown>(provider.host, attempt.path, attempt.query ?? {});
        const parsed = parseAnyVideoResponse(data);
        if (parsed.links.length > 0) return parsed;
      } catch (error) {
        const err = error as ExtractionError;
        if (err?.status === 503) throw err; // لا يوجد مفتاح أصلاً.
        if (err?.message?.includes("Subscribe")) {
          sawSubscriptionIssue = true;
          break; // لا فائدة من بقية مسارات نفس المضيف.
        }
      }
    }
  }

  if (sawSubscriptionIssue) {
    throw new ExtractionError(
      `المفتاح غير مشترك في أي خدمة لهذه المنصة. اشترك مجاناً في إحدى هذه الخدمات على RapidAPI: ${providers
        .map((p) => p.host.replace(".p.rapidapi.com", ""))
        .join(" أو ")}`,
      502,
    );
  }
  return null;
}

/**
 * يجرّب عدة مسارات على نفس المضيف ويعيد أول رد ناجح.
 * مفيد لأن مزوّدي RapidAPI يختلفون في أسماء المسارات.
 */
export async function rapidApiTry<T = unknown>(
  host: string,
  attempts: RapidAttempt[],
): Promise<T> {
  let lastError: unknown;
  for (const attempt of attempts) {
    try {
      return await rapidApiGet<T>(host, attempt.path, attempt.query ?? {});
    } catch (error) {
      lastError = error;
      // مفتاح غير مشترك أو تجاوز الحد: لا فائدة من تجربة بقية المسارات.
      const status = (error as ExtractionError)?.status;
      if (status === 429 || status === 503) throw error;
      if (
        error instanceof ExtractionError &&
        error.message.includes("Subscribe")
      ) {
        throw error;
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new ExtractionError("تعذر جلب بيانات الفيديو من المصدر.", 502);
}

/** أدوات مساعدة صغيرة للتعامل مع ردود المزوّدين غير الموحّدة. */
export function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim().length > 0) return value;
  }
  return undefined;
}

// ─────────────────────────────────────────────────────────────
// محلّل عام: يمشي داخل أي رد JSON ويلتقط روابط الوسائط والعنوان والصورة.
// هذا يجعل الموقع يعمل مع أي مزوّد تقريباً دون تعديل الكود.
// ─────────────────────────────────────────────────────────────

const MEDIA_KEYS = [
  "url",
  "link",
  "download",
  "download_url",
  "downloadurl",
  "play",
  "hdplay",
  "play_url",
  "video",
  "video_url",
  "videourl",
  "src",
  "file",
  "media",
  "audio",
  "audio_url",
  "mp4",
  "hd",
  "sd",
];

const THUMB_KEYS = ["thumbnail", "thumb", "cover", "origin_cover", "picture", "image", "poster"];
const TITLE_KEYS = ["title", "caption", "desc", "description", "text", "name"];
const QUALITY_KEYS = ["quality", "resolution", "label", "height", "type", "format_id", "bitrate"];

function isHttp(value: unknown): value is string {
  return typeof value === "string" && /^https?:\/\//i.test(value.trim());
}

function looksLikeMedia(key: string, value: string): boolean {
  const k = key.toLowerCase();
  if (THUMB_KEYS.some((t) => k.includes(t))) return false;
  if (/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(value)) return false;
  if (MEDIA_KEYS.some((m) => k === m || k.includes(m))) return true;
  return /\.(mp4|m4a|mp3|webm|mov)(\?|$)/i.test(value);
}

function guessFormat(key: string, value: string): string {
  const hay = `${key} ${value}`.toLowerCase();
  if (/(mp3|m4a|audio|music)/.test(hay)) return "mp3";
  if (/\.webm/.test(hay)) return "webm";
  return "mp4";
}

function guessQuality(key: string, siblings: Record<string, unknown>): string {
  for (const qk of QUALITY_KEYS) {
    const raw = siblings[qk];
    if (typeof raw === "string" && raw.trim()) return raw.trim();
    if (typeof raw === "number" && raw > 0) {
      return qk === "bitrate" ? `${Math.round(raw / 1000)} كيلوبت` : `${raw}p`;
    }
  }
  const k = key.toLowerCase();
  if (k.includes("hd")) return "جودة عالية";
  if (k.includes("sd") || k.includes("low")) return "جودة عادية";
  if (/(mp3|audio|music)/.test(k)) return "الصوت فقط";
  return "تحميل";
}

/** يوحّد أي رد مهما كان شكله إلى روابط + عنوان + صورة. */
export function parseAnyVideoResponse(payload: unknown): {
  links: DownloadLink[];
  title: string | undefined;
  thumbnail: string | undefined;
} {
  const links: DownloadLink[] = [];
  const seen = new Set<string>();
  let title: string | undefined;
  let thumbnail: string | undefined;

  const walk = (node: unknown, depth: number) => {
    if (depth > 8 || node === null || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item, depth + 1);
      return;
    }
    const obj = node as Record<string, unknown>;
    for (const [key, value] of Object.entries(obj)) {
      const k = key.toLowerCase();
      if (typeof value === "string") {
        if (!title && TITLE_KEYS.includes(k) && value.trim()) title = value.trim();
        if (!thumbnail && THUMB_KEYS.some((t) => k.includes(t)) && isHttp(value)) {
          thumbnail = value;
        }
        if (isHttp(value) && looksLikeMedia(key, value)) {
          const clean = value.trim();
          // نتجاهل روابط العلامة المائية في تيك توك.
          if (k.includes("wmplay") || k.includes("watermark")) continue;
          if (seen.has(clean)) continue;
          seen.add(clean);
          links.push({
            quality: guessQuality(key, obj),
            format: guessFormat(key, clean),
            url: clean,
          });
        }
      } else {
        walk(value, depth + 1);
      }
    }
  };

  walk(payload, 0);
  return { links, title, thumbnail };
}
