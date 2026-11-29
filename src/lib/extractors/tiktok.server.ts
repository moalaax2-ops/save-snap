// وحدة تيك توك: نطلب دائماً النسخة بدون علامة مائية.
// نبدأ بخدمة مجانية بلا مفتاح (tikwm) ثم نعود لمزوّدي RapidAPI عند الحاجة.
import type { DownloadLink, ExtractResult } from "../platforms";
import { ExtractionError, extractFromProApi, extractFromProviders, firstString, type Provider } from "./rapidapi.server";

// مزوّدو RapidAPI الاحتياطيون — يكفي الاشتراك في واحد منهم.
const PROVIDERS: Provider[] = [
  {
    host: "tiktok-downloader-download-tiktok-videos-without-watermark.p.rapidapi.com",
    attempts: (url) => [
      { path: "/vid/index", query: { url } },
      { path: "/vid/index", query: { videoUrl: url } },
    ],
  },
  {
    host: "tiktok-video-no-watermark2.p.rapidapi.com",
    attempts: (url) => [{ path: "/", query: { url, hd: "1" } }],
  },
  {
    host: "tiktok-scraper7.p.rapidapi.com",
    attempts: (url) => [{ path: "/", query: { url, hd: "1" } }],
  },
  {
    host: "tiktok-download-without-watermark.p.rapidapi.com",
    attempts: (url) => [{ path: "/analysis", query: { url } }],
  },
];

/** خدمة مجانية بدون مفتاح تُرجع النسخة بدون علامة مائية والصوت. */
async function tryTikwm(rawUrl: string) {
  try {
    const response = await fetch(
      `https://www.tikwm.com/api/?url=${encodeURIComponent(rawUrl)}&hd=1`,
      { signal: AbortSignal.timeout(20000), headers: { accept: "application/json" } },
    );
    if (!response.ok) return null;
    const json = (await response.json()) as {
      code?: number;
      data?: {
        title?: string;
        cover?: string;
        origin_cover?: string;
        play?: string;
        hdplay?: string;
        music?: string;
      };
    };
    const d = json?.data;
    if (json?.code !== 0 || !d) return null;

    const links: DownloadLink[] = [];
    if (d.hdplay) links.push({ quality: "جودة عالية HD", format: "mp4", url: d.hdplay });
    if (d.play) links.push({ quality: "جودة عادية", format: "mp4", url: d.play });
    if (d.music) links.push({ quality: "الصوت فقط", format: "mp3", url: d.music });
    if (links.length === 0) return null;

    return {
      links,
      title: firstString(d.title),
      thumbnail: firstString(d.cover, d.origin_cover),
    };
  } catch (error) {
    console.error("فشل مزوّد تيك توك المجاني:", error);
    return null;
  }
}

export async function extractTiktok(rawUrl: string): Promise<ExtractResult> {
  const parsed =
    (await tryTikwm(rawUrl)) ??
    (await extractFromProviders(PROVIDERS, rawUrl)) ??
    (await extractFromProApi(rawUrl));

  if (!parsed || parsed.links.length === 0) {
    throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);
  }

  return {
    platform: "tiktok",
    title: firstString(parsed.title)?.slice(0, 120) ?? "فيديو تيك توك",
    thumbnail: firstString(parsed.thumbnail) ?? "",
    download_links: parsed.links,
  };
}
