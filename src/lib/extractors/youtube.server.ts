// وحدة يوتيوب: فيديو بجودات متعددة + مسار صوت MP3.
// نجرّب عدة مزوّدين — يكفي الاشتراك في واحد منهم على RapidAPI.
import type { DownloadLink, ExtractResult } from "../platforms";
import {
  ExtractionError,
  extractFromProApi,
  extractFromProviders,
  firstString,
  parseAnyVideoResponse,
  rapidApiGet,
  type Provider,
  type RapidAttempt,
} from "./rapidapi.server";

// المزوّد الأساسي (مسارات خاصة بمعرّف الفيديو).
const PRIMARY_HOST = "youtube-video-fast-downloader.p.rapidapi.com";

// مزوّدون احتياطيون يقبلون الرابط مباشرة.
const FALLBACK_PROVIDERS: Provider[] = [
  {
    host: "youtube-media-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/v2/video/details", query: { videoId: idOf(url) ?? url } }],
  },
  {
    host: "ytstream-download-youtube-videos.p.rapidapi.com",
    attempts: (url) => [{ path: "/dl", query: { id: idOf(url) ?? url } }],
  },
  {
    host: "youtube-mp36.p.rapidapi.com",
    attempts: (url) => [{ path: "/dl", query: { id: idOf(url) ?? url } }],
  },
  {
    host: "social-media-video-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/smvd/get/all", query: { url } }],
  },
];

function idOf(rawUrl: string): string | null {
  try {
    return parseYoutubeId(rawUrl);
  } catch {
    return null;
  }
}

/** استخراج معرّف الفيديو من كل صيغ روابط يوتيوب. */
export function parseYoutubeId(rawUrl: string): string | null {
  const url = new URL(rawUrl);
  if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1).split("/")[0] || null;
  const v = url.searchParams.get("v");
  if (v) return v;
  const match = url.pathname.match(/\/(shorts|live|embed)\/([^/?]+)/);
  return match?.[2] ?? null;
}

/** محاولة مسار واحد على المزوّد الأساسي؛ ترجع null عند الفشل العادي. */
async function attempt(a: RapidAttempt): Promise<unknown | null> {
  try {
    return await rapidApiGet<unknown>(PRIMARY_HOST, a.path, a.query ?? {});
  } catch (error) {
    const err = error as ExtractionError;
    if (err?.status === 503) throw err;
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

  // 1) الجودات المتاحة على المزوّد الأساسي ثم تحميل كل جودة.
  const qualities = (await attempt({ path: `/get_available_quality/${videoId}` })) as
    | Array<{ id?: number | string; quality?: string }>
    | null;

  if (Array.isArray(qualities) && qualities.length > 0) {
    for (const q of qualities.slice(0, 4)) {
      const id = q?.id != null ? String(q.id) : undefined;
      if (!id) continue;
      absorb(
        await attempt({ path: `/download_video/${videoId}`, query: { quality: id } }),
        firstString(q.quality) ?? `جودة ${id}`,
      );
    }
  }

  // 2) مسارات بديلة على نفس المزوّد.
  if (links.length === 0) {
    absorb(await attempt({ path: `/download_video/${videoId}` }));
    absorb(await attempt({ path: "/download", query: { url: rawUrl, id: videoId } }));
  }

  // 3) مسار الصوت MP3.
  absorb(await attempt({ path: `/download_audio/${videoId}` }), "الصوت فقط MP3");

  // 4) مزوّدون احتياطيون لو لم ينجح الأساسي.
  if (links.length === 0) {
    const parsed = await extractFromProviders(FALLBACK_PROVIDERS, rawUrl);
    if (parsed) {
      title ??= parsed.title;
      thumbnail ??= parsed.thumbnail;
      links.push(...parsed.links);
    }
  }

  // 5) البديل الموحّد (Social Media Downloader API Pro) كملاذ أخير.
  if (links.length === 0) {
    const parsed = await extractFromProApi(rawUrl);
    if (parsed) {
      title ??= parsed.title;
      thumbnail ??= parsed.thumbnail;
      links.push(...parsed.links);
    }
  }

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
