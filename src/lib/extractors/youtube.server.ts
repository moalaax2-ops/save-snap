// وحدة يوتيوب: فيديو بجودات متعددة + مسار صوت.
import type { DownloadLink, ExtractResult } from "../platforms";
import {
  ExtractionError,
  firstString,
  parseAnyVideoResponse,
  rapidApiGet,
  type RapidAttempt,
} from "./rapidapi.server";

// مضيف المزوّد المشترك به — غيّره هنا إن استبدلت الخدمة.
const HOST = "youtube-video-fast-downloader.p.rapidapi.com";

/** استخراج معرّف الفيديو من كل صيغ روابط يوتيوب. */
export function parseYoutubeId(rawUrl: string): string | null {
  const url = new URL(rawUrl);
  if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1).split("/")[0] || null;
  const v = url.searchParams.get("v");
  if (v) return v;
  const match = url.pathname.match(/\/(shorts|live|embed)\/([^/?]+)/);
  return match?.[2] ?? null;
}

/** محاولة مسار واحد؛ ترجع null عند الفشل العادي وترمي عند مشاكل الاشتراك. */
async function attempt(a: RapidAttempt): Promise<unknown | null> {
  try {
    return await rapidApiGet<unknown>(HOST, a.path, a.query ?? {});
  } catch (error) {
    const err = error as ExtractionError;
    if (err?.status === 503 || err?.status === 429 || err.message?.includes("Subscribe")) throw err;
    return null;
  }
}

export async function extractYoutube(rawUrl: string): Promise<ExtractResult> {
  const videoId = parseYoutubeId(rawUrl);
  if (!videoId) throw new ExtractionError("رابط يوتيوب غير مكتمل أو غير صالح.", 400);

  const links: DownloadLink[] = [];
  let title: string | undefined;
  let thumbnail: string | undefined;

  const absorb = (payload: unknown, labelFallback?: string) => {
    if (!payload) return;
    const parsed = parseAnyVideoResponse(payload);
    title ??= parsed.title;
    thumbnail ??= parsed.thumbnail;
    for (const link of parsed.links) {
      if (links.some((l) => l.url === link.url)) continue;
      links.push(labelFallback ? { ...link, quality: labelFallback } : link);
    }
  };

  // 1) الجودات المتاحة (لو دعمها المزوّد) ثم تحميل كل جودة.
  const qualities = (await attempt({ path: `/get_available_quality/${videoId}` })) as
    | Array<{ id?: number | string; quality?: string }>
    | null;

  if (Array.isArray(qualities) && qualities.length > 0) {
    for (const q of qualities.slice(0, 4)) {
      const id = q?.id != null ? String(q.id) : undefined;
      if (!id) continue;
      const payload = await attempt({
        path: `/download_video/${videoId}`,
        query: { quality: id },
      });
      absorb(payload, firstString(q.quality) ?? `جودة ${id}`);
    }
  }

  // 2) مسارات بديلة عامة لو لم تنجح الخطوة الأولى.
  if (links.length === 0) {
    absorb(await attempt({ path: `/download_video/${videoId}` }));
    absorb(await attempt({ path: `/download/${videoId}` }));
    absorb(await attempt({ path: "/download", query: { url: rawUrl, id: videoId } }));
  }

  // 3) مسار الصوت MP3.
  const audio = await attempt({ path: `/download_audio/${videoId}` });
  absorb(audio, "الصوت فقط");

  if (links.length === 0) {
    throw new ExtractionError("لم يتم العثور على روابط تحميل لهذا الفيديو.", 404);
  }

  return {
    platform: "youtube",
    title: firstString(title)?.slice(0, 120) ?? "فيديو يوتيوب",
    thumbnail: firstString(thumbnail) ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    download_links: links,
  };
}
