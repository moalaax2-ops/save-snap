// وحدة إنستجرام: ريلز ومنشورات وستوريز (العامة فقط).
// نجرّب عدة مزوّدين بالترتيب — يكفي الاشتراك في واحد منهم على RapidAPI.
import type { ExtractResult } from "../platforms";
import { ExtractionError, extractFromProApi, extractFromProviders, firstString, type Provider } from "./rapidapi.server";

const PROVIDERS: Provider[] = [
  {
    host: "instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com",
    attempts: (url) => [
      { path: "/index", query: { url } },
      { path: "/", query: { url } },
    ],
  },
  {
    host: "instagram-scraper-api2.p.rapidapi.com",
    attempts: (url) => [{ path: "/v1/post_info", query: { code_or_id_or_url: url } }],
  },
  {
    host: "instagram-media-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/rapid/post.php", query: { url } }],
  },
  {
    host: "social-media-video-downloader.p.rapidapi.com",
    attempts: (url) => [{ path: "/smvd/get/all", query: { url } }],
  },
];

export async function extractInstagram(rawUrl: string): Promise<ExtractResult> {
  const parsed =
    (await extractFromProviders(PROVIDERS, rawUrl)) ?? (await extractFromProApi(rawUrl));

  if (!parsed || parsed.links.length === 0) {
    throw new ExtractionError("تعذر جلب هذا المنشور، تأكد أن الحساب عام.", 404);
  }

  return {
    platform: "instagram",
    title: firstString(parsed.title)?.slice(0, 120) ?? "منشور إنستجرام",
    thumbnail: firstString(parsed.thumbnail) ?? "",
    download_links: parsed.links,
  };
}
