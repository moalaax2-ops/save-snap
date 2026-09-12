// وحدة إنستجرام: ريلز ومنشورات وستوريز (العامة فقط).
import type { DownloadLink, ExtractResult } from "../platforms";
import { ExtractionError, firstString, rapidApiGet } from "./rapidapi.server";

// مضيف المزوّد — غيّره هنا إن استبدلت الخدمة.
const HOST = "instagram-scraper-api2.p.rapidapi.com";

type IgItem = {
  caption?: { text?: string } | string;
  thumbnail_url?: string;
  video_url?: string;
  video_versions?: Array<{ url?: string; width?: number; height?: number }>;
  image_versions?: { items?: Array<{ url?: string; width?: number }> };
  carousel_media?: IgItem[];
};

type IgResponse = { data?: IgItem; detail?: string };

/** تجميع روابط الفيديو/الصور من عنصر واحد (مع دعم المنشورات المتعددة). */
function collectLinks(item: IgItem, links: DownloadLink[], index = 0) {
  for (const child of item.carousel_media ?? []) {
    collectLinks(child, links, links.length + 1);
  }
  const suffix = index > 0 ? ` ${index}` : "";
  const versions = item.video_versions ?? [];
  for (const v of versions) {
    if (!v.url) continue;
    links.push({
      quality: v.height ? `${v.height}p${suffix}` : `فيديو${suffix}`,
      format: "mp4",
      url: v.url,
    });
  }
  if (versions.length === 0 && item.video_url) {
    links.push({ quality: `فيديو${suffix}`, format: "mp4", url: item.video_url });
  }
  if (versions.length === 0 && !item.video_url) {
    const image = item.image_versions?.items?.[0]?.url;
    if (image) links.push({ quality: `صورة${suffix}`, format: "jpg", url: image });
  }
}

export async function extractInstagram(rawUrl: string): Promise<ExtractResult> {
  const data = await rapidApiGet<IgResponse>(HOST, "/v1/post_info", {
    code_or_id_or_url: rawUrl,
    include_insights: "false",
  });

  const item = data.data;
  if (!item) {
    console.error("رد إنستجرام غير متوقع:", data.detail);
    throw new ExtractionError("تعذر جلب هذا المنشور، تأكد أن الحساب عام.", 404);
  }

  const links: DownloadLink[] = [];
  collectLinks(item, links);
  if (links.length === 0) throw new ExtractionError("لم يتم العثور على وسائط قابلة للتحميل.", 404);

  const caption = typeof item.caption === "string" ? item.caption : item.caption?.text;

  return {
    platform: "instagram",
    title: firstString(caption)?.slice(0, 120) ?? "منشور إنستجرام",
    thumbnail:
      firstString(item.thumbnail_url, item.image_versions?.items?.[0]?.url) ?? "",
    download_links: links,
  };
}
