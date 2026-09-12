// وحدة مشتركة بين الواجهة والخادم: تعريف المنصات المدعومة والتعرف على الروابط.
// لا تستورد هنا أي كود خاص بالخادم حتى تبقى صالحة للاستخدام في المتصفح.

export type Platform = "youtube" | "facebook" | "instagram" | "tiktok";

export type DownloadLink = {
  quality: string; // مثال: "1080p" أو "128kbps"
  format: string; // مثال: "mp4" أو "mp3"
  url: string; // الرابط المباشر للملف
};

export type ExtractResult = {
  thumbnail: string;
  title: string;
  platform: Platform;
  download_links: DownloadLink[];
};

// بيانات العرض لكل منصة (الاسم بالعربية + ألوان الهوية).
export const PLATFORM_META: Record<
  Platform,
  { label: string; buttonClass: string; badgeClass: string }
> = {
  youtube: {
    label: "يوتيوب",
    buttonClass: "bg-[#ff0000] hover:bg-[#cc0000] text-white",
    badgeClass: "bg-[#ff0000]/10 text-[#ff0000] ring-1 ring-[#ff0000]/30",
  },
  facebook: {
    label: "فيسبوك",
    buttonClass: "bg-[#1877f2] hover:bg-[#0f5fc4] text-white",
    badgeClass: "bg-[#1877f2]/10 text-[#1877f2] ring-1 ring-[#1877f2]/30",
  },
  instagram: {
    label: "إنستجرام",
    buttonClass:
      "bg-gradient-to-l from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:opacity-90 text-white",
    badgeClass: "bg-[#ee2a7b]/10 text-[#ee2a7b] ring-1 ring-[#ee2a7b]/30",
  },
  tiktok: {
    label: "تيك توك",
    buttonClass: "bg-[#010101] hover:bg-[#25f4ee] hover:text-black text-white",
    badgeClass: "bg-foreground/10 text-foreground ring-1 ring-foreground/20",
  },
};

// تعابير نمطية تشمل الروابط المختصرة والنسخ المحمولة لكل منصة.
const PATTERNS: Array<{ platform: Platform; regex: RegExp }> = [
  {
    platform: "youtube",
    regex: /^https?:\/\/(www\.|m\.|music\.)?(youtube\.com\/(watch\?|shorts\/|live\/|embed\/)|youtu\.be\/)/i,
  },
  {
    platform: "facebook",
    regex:
      /^https?:\/\/(www\.|web\.|m\.|mbasic\.)?(facebook\.com\/|fb\.watch\/|fb\.gg\/)/i,
  },
  {
    platform: "instagram",
    regex: /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\//i,
  },
  {
    platform: "tiktok",
    regex:
      /^https?:\/\/((www|m)\.tiktok\.com\/|(vm|vt)\.tiktok\.com\/|tiktok\.com\/)/i,
  },
];

/** يُرجع المنصة المطابقة للرابط أو null إن لم تكن مدعومة. */
export function detectPlatform(rawUrl: string): Platform | null {
  const url = rawUrl.trim();
  if (!isValidUrl(url)) return null;
  for (const { platform, regex } of PATTERNS) {
    if (regex.test(url)) return platform;
  }
  return null;
}

/** تحقق أولي من كون النص رابطاً صحيحاً بروتوكوله http/https. */
export function isValidUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
