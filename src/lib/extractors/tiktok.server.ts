// وحدة تيك توك: نطلب دائماً النسخة بدون علامة مائية (nowatermark).
import type { DownloadLink, ExtractResult } from "../platforms";
import { ExtractionError, firstString, rapidApiGet } from "./rapidapi.server";

// مضيف المزوّد — غيّره هنا إن استبدلت الخدمة.
const HOST = "tiktok-video-no-watermark2.p.rapidapi.com";

type TikTokResponse = {
  code?: number;
  msg?: string;
  data?: {
    title?: string;
    cover?: string;
    origin_cover?: string;
    play?: string; // بدون علامة مائية
    hdplay?: string; // بدون علامة مائية بجودة أعلى
    wmplay?: string; // مع علامة مائية (لا نستخدمه)
    music?: string;
  };
};

export async function extractTiktok(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiGet<TikTokResponse>(HOST, "/", { url: rawUrl, hd: "1" });

  if (data.code !== 0 || !data.data) {
    console.error("رد تيك توك غير متوقع:", data.msg);
    throw new ExtractionError("تعذر جلب هذا الفيديو من تيك توك.", 404);
  }

  const video = data.data;
  const links: DownloadLink[] = [];

  // لا نضيف أبداً رابط wmplay لأنه يحمل العلامة المائية.
  if (video.hdplay) links.push({ quality: "جودة عالية بدون علامة", format: "mp4", url: video.hdplay });
  if (video.play) links.push({ quality: "جودة عادية بدون علامة", format: "mp4", url: video.play });
  if (video.music) links.push({ quality: "الصوت الأصلي", format: "mp3", url: video.music });

  if (links.length === 0) throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);

  return {
    platform: "tiktok",
    title: firstString(video.title) ?? "فيديو تيك توك",
    thumbnail: firstString(video.origin_cover, video.cover) ?? "",
    download_links: links,
  };
}
