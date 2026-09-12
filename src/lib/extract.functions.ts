// دالة الخادم الرئيسية: تستقبل الرابط، تتحقق منه، وتوجهه لوحدة المنصة المناسبة.
import { createServerFn } from "@tanstack/react-start";

import { detectPlatform, isValidUrl, type ExtractResult, type Platform } from "./platforms";

export type ExtractResponse =
  | { ok: true; result: ExtractResult }
  | { ok: false; error: string; code: number };

export const extractVideo = createServerFn({ method: "POST" })
  .inputValidator((input: { url: string }) => {
    if (!input || typeof input.url !== "string") throw new Error("رابط غير صالح");
    return { url: input.url.trim().slice(0, 2048) };
  })
  .handler(async ({ data }): Promise<ExtractResponse> => {
    // 1) تحقق من صيغة الرابط.
    if (!isValidUrl(data.url)) {
      return { ok: false, error: "الرابط غير صالح، تأكد أنه يبدأ بـ https://", code: 400 };
    }

    // 2) تحديد المنصة.
    const platform: Platform | null = detectPlatform(data.url);
    if (!platform) {
      return {
        ok: false,
        error: "هذه المنصة غير مدعومة حالياً. المدعوم: يوتيوب، فيسبوك، إنستجرام، تيك توك.",
        code: 415,
      };
    }

    // 3) استدعاء وحدة الاستخراج الخاصة بالمنصة (تُحمّل عند الحاجة فقط).
    try {
      switch (platform) {
        case "youtube": {
          const { extractYoutube } = await import("./extractors/youtube.server");
          return { ok: true, result: await extractYoutube(data.url) };
        }
        case "facebook": {
          const { extractFacebook } = await import("./extractors/facebook.server");
          return { ok: true, result: await extractFacebook(data.url) };
        }
        case "instagram": {
          const { extractInstagram } = await import("./extractors/instagram.server");
          return { ok: true, result: await extractInstagram(data.url) };
        }
        case "tiktok": {
          const { extractTiktok } = await import("./extractors/tiktok.server");
          return { ok: true, result: await extractTiktok(data.url) };
        }
      }
    } catch (error) {
      // أخطاء الاستخراج المعروفة تحمل رسالة عربية وحالة مناسبة.
      const known = error as { message?: string; status?: number };
      console.error("فشل الاستخراج:", error);
      return {
        ok: false,
        error: known?.message ?? "حدث خطأ غير متوقع أثناء معالجة الرابط.",
        code: typeof known?.status === "number" ? known.status : 500,
      };
    }
  });
