// وحدة إنستجرام: ريلز ومنشورات وستوريز (العامة فقط).
import type { ExtractResult } from "../platforms";
import { ExtractionError, firstString, parseAnyVideoResponse, rapidApiTry } from "./rapidapi.server";

// مضيف المزوّد المشترك به — غيّره هنا إن استبدلت الخدمة.
const HOST = "instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com";

export async function extractInstagram(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiTry<unknown>(HOST, [
    { path: "/index", query: { url: rawUrl } },
    { path: "/", query: { url: rawUrl } },
  ]);

  const { links, title, thumbnail } = parseAnyVideoResponse(data);
  if (links.length === 0) {
    console.error("رد إنستجرام بدون روابط:", JSON.stringify(data).slice(0, 500));
    throw new ExtractionError("تعذر جلب هذا المنشور، تأكد أن الحساب عام.", 404);
  }

  return {
    platform: "instagram",
    title: firstString(title)?.slice(0, 120) ?? "منشور إنستجرام",
    thumbnail: firstString(thumbnail) ?? "",
    download_links: links,
  };
}
