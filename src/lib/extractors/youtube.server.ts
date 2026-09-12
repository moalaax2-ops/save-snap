// وحدة يوتيوب: فيديو بجودات متعددة + استخراج الصوت MP3.
import type { DownloadLink, ExtractResult } from "../platforms";
import { ExtractionError, firstString, rapidApiGet } from "./rapidapi.server";

// مضيف المزوّد — غيّره هنا إن استبدلت الخدمة.
const HOST = "youtube-media-downloader.p.rapidapi.com";

type YtResponse = {
  status?: boolean;
  errorId?: string;
  title?: string;
  thumbnails?: Array<{ url?: string; width?: number }>;
  videos?: { items?: Array<{ url?: string; quality?: string; extension?: string; hasAudio?: boolean }> };
  audios?: { items?: Array<{ url?: string; extension?: string; bitrate?: number }> };
};

/** استخراج معرّف الفيديو من كل صيغ روابط يوتيوب. */
export function parseYoutubeId(rawUrl: string): string | null {
  const url = new URL(rawUrl);
  if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1).split("/")[0] || null;
  const v = url.searchParams.get("v");
  if (v) return v;
  const match = url.pathname.match(/\/(shorts|live|embed)\/([^/?]+)/);
  return match?.[2] ?? null;
}

export async function extractYoutube(rawUrl: string): Promise<ExtractResult> {
  const videoId = parseYoutubeId(rawUrl);
  if (!videoId) throw new ExtractionError("رابط يوتيوب غير مكتمل أو غير صالح.", 400);

  const data = await rapidApiGet<YtResponse>(HOST, "/v2/video/details", {
    videoId,
    urlAccess: "normal",
    videos: "auto",
    audios: "auto",
  });

  if (data.status === false) {
    throw new ExtractionError("تعذر جلب هذا الفيديو، قد يكون خاصاً أو محذوفاً.", 404);
  }

  const links: DownloadLink[] = [];

  for (const item of data.videos?.items ?? []) {
    if (!item.url) continue;
    links.push({
      quality: item.quality ?? "فيديو",
      format: item.extension ?? "mp4",
      url: item.url,
    });
  }

  // مسار الصوت: نأخذ أعلى معدل بت متاح ونعرضه كـ MP3.
  const bestAudio = [...(data.audios?.items ?? [])]
    .filter((a) => a.url)
    .sort((a, b) => (b.bitrate ?? 0) - (a.bitrate ?? 0))[0];
  if (bestAudio?.url) {
    links.push({
      quality: bestAudio.bitrate ? `${Math.round(bestAudio.bitrate / 1000)} كيلوبت` : "صوت",
      format: "mp3",
      url: bestAudio.url,
    });
  }

  if (links.length === 0) throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);

  return {
    platform: "youtube",
    title: firstString(data.title) ?? "فيديو يوتيوب",
    thumbnail:
      firstString(data.thumbnails?.[data.thumbnails.length - 1]?.url, data.thumbnails?.[0]?.url) ??
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    download_links: links,
  };
}
