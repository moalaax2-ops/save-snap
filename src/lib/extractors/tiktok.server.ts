// وحدة تيك توك: نطلب دائماً النسخة بدون علامة مائية.
import type { ExtractResult } from "../platforms";
import { ExtractionError, firstString, parseAnyVideoResponse, rapidApiTry } from "./rapidapi.server";

// مضيف المزوّد المشترك به — غيّره هنا إن استبدلت الخدمة.
const HOST = "tiktok-downloader-download-tiktok-videos-without-watermark.p.rapidapi.com";

export async function extractTiktok(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiTry<unknown>(HOST, [
    { path: "/vid/index", query: { url: rawUrl } },
    { path: "/vid/index", query: { videoUrl: rawUrl } },
  ]);

  const { links, title, thumbnail } = parseAnyVideoResponse(data);
  if (links.length === 0) {
    console.error("رد تيك توك بدون روابط:", JSON.stringify(data).slice(0, 500));
    throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);
  }

  return {
    platform: "tiktok",
    title: firstString(title)?.slice(0, 120) ?? "فيديو تيك توك",
    thumbnail: firstString(thumbnail) ?? "",
    download_links: links,
  };
}
