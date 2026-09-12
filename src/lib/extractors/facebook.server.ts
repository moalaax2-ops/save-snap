// وحدة فيسبوك: تدعم الفيديوهات العادية والريلز وروابط fb.watch.
import type { DownloadLink, ExtractResult } from "../platforms";
import { ExtractionError, firstString, rapidApiGet } from "./rapidapi.server";

// مضيف المزوّد — غيّره هنا إن استبدلت الخدمة.
const HOST = "facebook-reel-and-video-downloader.p.rapidapi.com";

type FbResponse = {
  success?: boolean;
  message?: string;
  title?: string;
  thumbnail?: string;
  links?: Record<string, string>; // مثال: { "Download High Quality": "https://..." }
};

/** تحويل تسميات المزوّد الإنجليزية إلى وصف جودة عربي. */
function labelToQuality(label: string): string {
  const lower = label.toLowerCase();
  if (lower.includes("high")) return "جودة عالية";
  if (lower.includes("low")) return "جودة منخفضة";
  if (lower.includes("audio")) return "الصوت فقط";
  return label;
}

export async function extractFacebook(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiGet<FbResponse>(HOST, "/app/main.php", { url: rawUrl });

  if (data.success === false) {
    console.error("رد فيسبوك غير متوقع:", data.message);
    throw new ExtractionError("تعذر جلب هذا الفيديو، تأكد أن المنشور عام.", 404);
  }

  const links: DownloadLink[] = Object.entries(data.links ?? {})
    .filter(([, url]) => typeof url === "string" && url.startsWith("http"))
    .map(([label, url]) => ({
      quality: labelToQuality(label),
      format: label.toLowerCase().includes("audio") ? "mp3" : "mp4",
      url,
    }));

  if (links.length === 0) throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);

  return {
    platform: "facebook",
    title: firstString(data.title) ?? "فيديو فيسبوك",
    thumbnail: firstString(data.thumbnail) ?? "",
    download_links: links,
  };
}
