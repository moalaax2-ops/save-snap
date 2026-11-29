// وحدة فيسبوك: تدعم الفيديوهات العادية والريلز وروابط fb.watch.
import type { ExtractResult } from "../platforms";
import { ExtractionError, extractFromProApi, extractFromProviders, firstString, type Provider } from "./rapidapi.server";

const PROVIDERS: Provider[] = [
  {
    host: "facebook-reel-and-video-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/app/main.php", query: { url } }],
  },
  {
    host: "social-media-video-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/smvd/get/all", query: { url } }],
  },
  {
    host: "facebook-video-downloader1.p.rapidapi.com",
    attempts: (url) => [{ path: "/facebook/video", query: { url } }],
  },
];

export async function extractFacebook(rawUrl: string): Promise<ExtractResult> {
  const parsed =
    (await extractFromProviders(PROVIDERS, rawUrl)) ?? (await extractFromProApi(rawUrl));

  if (!parsed || parsed.links.length === 0) {
    throw new ExtractionError("تعذر جلب هذا الفيديو، تأكد أن المنشور عام وأن الرابط صحيح.", 404);
  }

  return {
    platform: "facebook",
    title: firstString(parsed.title)?.slice(0, 120) ?? "فيديو فيسبوك",
    thumbnail: firstString(parsed.thumbnail) ?? "",
    download_links: parsed.links,
  };
}
