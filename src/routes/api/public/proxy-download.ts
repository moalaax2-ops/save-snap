// وسيط التحميل: يجبر المتصفح (خاصة iPhone/Safari) على حفظ الملف بدل فتحه.
// الاستخدام: /api/public/proxy-download?url=<رابط مباشر>&filename=<اسم الملف>
import { createFileRoute } from "@tanstack/react-router";

// مصادر مسموح بالوساطة لها فقط (حماية من استخدام الموقع كبروكسي مفتوح).
const ALLOWED_HOSTS = [
  "tiktok.com",
  "tiktokcdn.com",
  "tiktokcdn-us.com",
  "tikwm.com",
  "muscdn.com",
  "byteoversea.com",
  "cdninstagram.com",
  "fbcdn.net",
  "instagram.com",
  "facebook.com",
  "googlevideo.com",
  "youtube.com",
  "ytimg.com",
  "rapidapi.com",
  "akamaized.net",
  "cloudfront.net",
];

function isAllowed(host: string) {
  const h = host.toLowerCase();
  return ALLOWED_HOSTS.some((allowed) => h === allowed || h.endsWith(`.${allowed}`));
}

// بعض المصادر ترفض الطلب بدون Referer مناسب.
function refererFor(host: string) {
  if (host.includes("tiktok") || host.includes("muscdn") || host.includes("byteoversea"))
    return "https://www.tiktok.com/";
  if (host.includes("instagram") || host.includes("cdninstagram")) return "https://www.instagram.com/";
  if (host.includes("fbcdn") || host.includes("facebook")) return "https://www.facebook.com/";
  if (host.includes("googlevideo") || host.includes("ytimg")) return "https://www.youtube.com/";
  return undefined;
}

function sanitizeFilename(name: string | null, fallback: string) {
  if (!name) return fallback;
  const clean = name.replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 80);
  return clean || fallback;
}

export const Route = createFileRoute("/api/public/proxy-download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const params = new URL(request.url).searchParams;
        const target = params.get("url");
        if (!target) return new Response("missing url", { status: 400 });

        let parsed: URL;
        try {
          parsed = new URL(target);
        } catch {
          return new Response("invalid url", { status: 400 });
        }
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          return new Response("invalid protocol", { status: 400 });
        }
        if (!isAllowed(parsed.hostname)) {
          return new Response("host not allowed", { status: 403 });
        }

        const referer = refererFor(parsed.hostname);
        const upstream = await fetch(parsed.toString(), {
          headers: {
            "user-agent":
              "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
            accept: "*/*",
            ...(referer ? { referer } : {}),
            // تمرير طلب الأجزاء ليعمل استئناف التحميل والتشغيل التدريجي.
            ...(request.headers.get("range") ? { range: request.headers.get("range")! } : {}),
          },
        }).catch(() => null);

        if (!upstream || !upstream.ok || !upstream.body) {
          return new Response("تعذر جلب الملف من المصدر", { status: 502 });
        }

        const type = upstream.headers.get("content-type") ?? "application/octet-stream";
        const ext = type.includes("audio") || type.includes("mpeg") ? "mp3" : "mp4";
        const filename = `${sanitizeFilename(params.get("filename"), "snapsave-video")}.${ext}`;

        const headers = new Headers();
        headers.set("content-type", type);
        headers.set(
          "content-disposition",
          `attachment; filename="download.${ext}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        );
        headers.set("cache-control", "private, max-age=0, no-store");
        const len = upstream.headers.get("content-length");
        if (len) headers.set("content-length", len);
        const range = upstream.headers.get("content-range");
        if (range) headers.set("content-range", range);
        headers.set("accept-ranges", "bytes");

        return new Response(upstream.body, { status: upstream.status, headers });
      },
    },
  },
});
