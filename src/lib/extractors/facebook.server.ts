// وحدة فيسبوك: تدعم الفيديوهات العادية والريلز وروابط fb.watch.
// ملاحظة: تحتاج اشتراكاً منفصلاً في خدمة فيسبوك على RapidAPI.
import type { ExtractResult } from "../platforms";
import { ExtractionError, firstString, parseAnyVideoResponse, rapidApiTry } from "./rapidapi.server";

// مضيف المزوّد — غيّره هنا إن استبدلت الخدمة.
const HOST = "facebook-reel-and-video-downloader.p.rapidapi.com";

export async function extractFacebook(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiTry<unknown>(HOST, [
    { path: "/app/main.php", query: { url: rawUrl } },
  ]);

  const { links, title, thumbnail } = parseAnyVideoResponse(data);
  if (links.length === 0) {
    console.error("رد فيسبوك بدون روابط:", JSON.stringify(data).slice(0, 500));
    throw new ExtractionError("تعذر جلب هذا الفيديو، تأكد أن المنشور عام.", 404);
  }

  return {
    platform: "facebook",
    title: firstString(title)?.slice(0, 120) ?? "فيديو فيسبوك",
    thumbnail: firstString(thumbnail) ?? "",
    download_links: links,
  };
}
