import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import {
  AUTOMATIC_LOCALE_COOKIE,
  isLocale,
  LOCALE_STORAGE_KEY,
  MANUAL_LOCALE_COOKIE,
  type Locale,
} from "@/lib/locale";
import type { Platform } from "@/lib/platforms";
import type { VisitorLocale } from "@/lib/locale.functions";

export const MESSAGES = {
  ar: {
    language: {
      button: "اللغة",
      menu: "اختيار اللغة",
      automatic: "تلقائي حسب الموقع ولغة المتصفح",
      arabic: "العربية",
      english: "English",
      change: "تغيير اللغة",
    },
    theme: { dark: "تفعيل المظهر الداكن", light: "تفعيل المظهر الفاتح" },
    site: {
      brand: "سناب سيف",
      navLabel: "أدوات التحميل",
      home: "الرئيسية",
      downloadPrefix: "تحميل ",
      footerTitle: "سناب سيف — أداة تحميل فيديوهات مجانية",
      footerNav: "روابط الأدوات",
      disclaimer:
        "هذا الموقع غير تابع لأي من المنصات المذكورة. استخدم الأداة للمحتوى الذي تملكه أو المسموح لك باستخدامه، واحترم حقوق النشر وشروط استخدام كل منصة.",
      copyright: "جميع الحقوق محفوظة.",
    },
    home: {
      title: "تحميل فيديوهات يوتيوب وتيك توك وانستجرام وفيسبوك مجاناً | سناب سيف",
      description:
        "تحميل ريلز انستجرام وتنزيل فيديو تيك توك بدون علامة مائية، وتحميل من يوتيوب وفيسبوك بجودة HD وصوت MP3 — مجاناً وبدون برامج أو تسجيل دخول.",
      keywords:
        "تحميل ريلز انستجرام, تنزيل فيديو تيك توك بدون علامة, تحميل من يوتيوب وفيسبوك, تحميل فيديو, تحويل يوتيوب الى mp3",
      h1: "تحميل الفيديوهات من يوتيوب وتيك توك وانستجرام وفيسبوك",
      intro:
        "الصق الرابط وسنتعرف على المنصة تلقائياً: ريلز انستجرام، فيديو تيك توك بدون علامة مائية، فيديو يوتيوب بجودة HD أو صوت MP3، وفيديوهات فيسبوك — بدون برامج وبدون تسجيل دخول.",
      downloaderLabel: "أداة التحميل",
      featuresTitle: "لماذا سناب سيف؟",
      features: [
        { title: "سريع جداً", text: "استخراج الروابط خلال ثوانٍ بصفحة خفيفة تفتح فوراً." },
        { title: "آمن وخاص", text: "بدون تسجيل دخول ولا نحتفظ بالفيديوهات أو الروابط." },
        { title: "جودات متعددة", text: "HD وجودات أقل، مع استخراج الصوت MP3 لفيديوهات يوتيوب." },
      ],
      toolsTitle: "أدوات التحميل حسب المنصة",
    },
    faq: {
      title: "الأسئلة الشائعة",
      items: [
        {
          question: "كيف أقوم بتحميل ريلز انستجرام؟",
          answer:
            "افتح الريلز داخل تطبيق إنستجرام أو الموقع، اضغط على زر المشاركة ثم نسخ الرابط، والصق الرابط في صندوق التحميل بالأعلى واضغط زر تحميل. ستظهر لك بطاقة معاينة ثم روابط التحميل بجودات مختلفة.",
        },
        {
          question: "هل يمكنني تنزيل فيديو تيك توك بدون علامة مائية؟",
          answer:
            "نعم، الموقع يطلب دائماً النسخة الأصلية بدون العلامة المائية لفيديوهات تيك توك، ولا يعرض إطلاقاً النسخة التي تحمل شعار المنصة. كما يمكنك تحميل الصوت الأصلي للفيديو بصيغة MP3.",
        },
        {
          question: "كيف أستخرج صوت MP3 من فيديو يوتيوب؟",
          answer:
            "الصق رابط فيديو يوتيوب واضغط تحميل، ثم اختر من قائمة الروابط الخيار الذي يحمل صيغة MP3. سيتم تنزيل المسار الصوتي بأعلى جودة متاحة للفيديو.",
        },
        {
          question: "ما المنصات المدعومة حالياً؟",
          answer:
            "يوتيوب (فيديو وصوت)، فيسبوك (الفيديوهات والريلز وروابط fb.watch)، إنستجرام (الريلز والمنشورات والستوريز العامة)، وتيك توك بدون علامة مائية.",
        },
        {
          question: "هل أحتاج إلى تسجيل دخول أو تثبيت برنامج؟",
          answer:
            "لا. الموقع يعمل مباشرة من المتصفح بدون حساب وبدون تثبيت أي برنامج أو إضافة، على الكمبيوتر والهاتف على حد سواء.",
        },
        {
          question: "هل تحتفظون بالروابط أو الفيديوهات التي أحمّلها؟",
          answer:
            "لا نحتفظ بالفيديوهات على خوادمنا ولا نربط عمليات التحميل بهويتك. تتم معالجة الرابط لحظياً لاستخراج روابط التحميل ثم تُهمل البيانات.",
        },
        {
          question: "هل تحميل الفيديوهات قانوني؟",
          answer:
            "التحميل للاستخدام الشخصي أو للمحتوى الذي تملكه أو المسموح بإعادة استخدامه مقبول عموماً، أما إعادة نشر محتوى محمي بحقوق نشر دون إذن صاحبه فقد يخالف القانون وشروط استخدام المنصات. المسؤولية تقع على المستخدم.",
        },
        {
          question: "لماذا لا يعمل الرابط أحياناً؟",
          answer:
            "الأسباب الشائعة: المنشور خاص أو محذوف، أو الحساب غير عام، أو الرابط منسوخ بشكل ناقص. جرّب نسخ الرابط من جديد عبر زر المشاركة، وإذا استمرت المشكلة انتظر قليلاً ثم أعد المحاولة.",
        },
      ],
    },
    ios: {
      title: "دليل مستخدمي الآيفون: حفظ الفيديو في ألبوم الصور",
      steps: [
        "اضغط زر التحميل — سيبدأ الحفظ مباشرة في تطبيق «الملفات» (التنزيلات).",
        "افتح تطبيق «الملفات» ثم مجلد التنزيلات واضغط على الفيديو.",
        "اضغط زر المشاركة ↑ ثم اختر «حفظ الفيديو» لينتقل إلى ألبوم الصور.",
        "لو فُتح الفيديو في المتصفح بدل الحفظ، اضغط مطولاً على الفيديو واختر «تنزيل».",
      ],
      note: "نستخدم وسيط تحميل يجبر Safari على حفظ الملف بدل تشغيله.",
    },
    downloader: {
      clipboardEmpty: "الحافظة فارغة",
      copyVideoFirst: "انسخ رابط الفيديو أولاً ثم اضغط لصق.",
      pasted: "تم لصق الرابط",
      pressDownload: "اضغط تحميل للمتابعة.",
      clipboardUnavailable: "تعذر الوصول للحافظة",
      pasteManually: "الصق الرابط يدوياً في الحقل.",
      invalidUrl: "الرابط غير صالح",
      pasteFullUrl: "الصق رابطاً كاملاً يبدأ بـ https://",
      unsupported: "منصة غير مدعومة",
      supportedList: "ندعم حالياً يوتيوب وفيسبوك وإنستجرام وتيك توك فقط.",
      thisIsLink: "هذا رابط ",
      processPlatform: "سنعالجه الآن. لفتح صفحته المخصصة، اختر أداة ",
      extractionFailed: "تعذر جلب الفيديو",
      ready: "تم تجهيز روابط التحميل",
      chooseQuality: "اختر الجودة المناسبة بالأسفل.",
      networkError: "خطأ في الاتصال",
      checkInternet: "تحقق من اتصالك بالإنترنت وحاول مجدداً.",
      copied: "تم نسخ الرابط",
      pasteInBrowser: "الصقه في المتصفح لبدء التحميل.",
      copyFailed: "تعذر نسخ الرابط",
      qrFailed: "تعذر توليد رمز QR",
      videoUrl: "رابط الفيديو",
      urlPlaceholder: "https://... الصق رابط الفيديو هنا",
      pasteLabel: "لصق الرابط من الحافظة",
      pasteTitle: "لصق تلقائي",
      paste: "لصق",
      processing: "جاري المعالجة...",
      download: "تحميل",
      detected: "تم التعرف على المنصة: ",
      availableLinks: "روابط التحميل المتاحة",
      qrLabel: "رمز QR للتحميل على الهاتف",
      qrTitle: "رمز QR",
      copyLabel: "نسخ الرابط",
      scanQr: "امسح الرمز بهاتفك لتحميل",
      hideQr: "إخفاء الرمز",
      fallback: "إذا لم يبدأ التحميل تلقائياً، استخدم زر النسخ ثم الصق الرابط في شريط المتصفح.",
    },
    history: {
      title: "آخر التحميلات",
      clear: "مسح",
      note: "هذا السجل محفوظ في جهازك فقط ولا يُرسل إلى أي خادم.",
    },
    platformPage: {
      steps: "خطوات التحميل",
      faq: "أسئلة شائعة عن تحميل ",
      otherTools: "أدوات أخرى",
    },
  },
  en: {
    language: {
      button: "Language",
      menu: "Choose a language",
      automatic: "Automatic by country and browser language",
      arabic: "العربية",
      english: "English",
      change: "Change language",
    },
    theme: { dark: "Switch to dark mode", light: "Switch to light mode" },
    site: {
      brand: "SnapSave",
      navLabel: "Download tools",
      home: "Home",
      downloadPrefix: "Download ",
      footerTitle: "SnapSave — Free video downloader",
      footerNav: "Tool links",
      disclaimer:
        "This website is not affiliated with any listed platform. Use the tool only for content you own or are permitted to use, and respect copyright and each platform’s terms.",
      copyright: "All rights reserved.",
    },
    home: {
      title: "Free Video Downloader for YouTube, TikTok, Instagram & Facebook | SnapSave",
      description:
        "Download Instagram Reels, TikTok videos without a watermark, and videos from YouTube and Facebook in HD or MP3. Free, with no app or sign-in required.",
      keywords:
        "TikTok video downloader, Instagram Reels downloader, YouTube video downloader, Facebook video download, MP3",
      h1: "Download videos from YouTube, TikTok, Instagram and Facebook",
      intro:
        "Paste a link and we’ll detect its platform: Instagram Reels, TikTok videos without a watermark, YouTube HD video or MP3 audio, and Facebook videos — no app or sign-in required.",
      downloaderLabel: "Video downloader",
      featuresTitle: "Why SnapSave?",
      features: [
        { title: "Fast", text: "Get available download links in seconds with a lightweight page." },
        { title: "Private", text: "No account required. We don’t store your videos or links." },
        { title: "More choices", text: "Choose HD or lower video quality, or extract YouTube audio as MP3." },
      ],
      toolsTitle: "Download by platform",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "How do I download Instagram Reels?",
          answer:
            "Open the Reel in Instagram, tap Share, then Copy link. Paste it into the box above and select Download. A preview and available quality options will appear.",
        },
        {
          question: "Can I download TikTok videos without a watermark?",
          answer:
            "The tool requests the original watermark-free TikTok video when the source provides it. You can also download the original audio as an MP3 file when available.",
        },
        {
          question: "How do I get MP3 audio from a YouTube video?",
          answer:
            "Paste a YouTube link and select Download, then choose an MP3 option from the available links. Audio availability and quality depend on the source and extraction provider.",
        },
        {
          question: "Which platforms are supported?",
          answer:
            "YouTube video and audio, Facebook videos and Reels, public Instagram Reels and posts, and TikTok videos. Private or restricted content is not supported.",
        },
        {
          question: "Do I need an account or an app?",
          answer:
            "No. SnapSave works in your browser without an account, app, or extension on desktop and mobile.",
        },
        {
          question: "Do you store the links or videos I download?",
          answer:
            "Videos are not stored on our servers. Links are processed to find available download options, and your local history stays on your device.",
        },
        {
          question: "Is downloading videos legal?",
          answer:
            "Download only content you own or are authorized to reuse. Republishing copyrighted material without permission may violate applicable law and platform terms; you are responsible for how you use downloads.",
        },
        {
          question: "Why might a video link fail?",
          answer:
            "The post may be private, deleted, restricted, or the copied link may be incomplete. Copy the link again and retry; some platforms may also limit access temporarily.",
        },
      ],
    },
    ios: {
      title: "iPhone guide: save a video to Photos",
      steps: [
        "Tap Download. The file will be saved in the Files app, usually in Downloads.",
        "Open Files, go to Downloads, and tap the video.",
        "Tap Share ↑, then choose Save Video to add it to Photos.",
        "If the video opens in Safari instead, press and hold it and choose Download.",
      ],
      note: "The download proxy asks Safari to save the file instead of playing it.",
    },
    downloader: {
      clipboardEmpty: "Clipboard is empty",
      copyVideoFirst: "Copy a video link first, then try Paste.",
      pasted: "Link pasted",
      pressDownload: "Select Download to continue.",
      clipboardUnavailable: "Clipboard unavailable",
      pasteManually: "Paste the link into the field manually.",
      invalidUrl: "Invalid link",
      pasteFullUrl: "Paste a complete link starting with https://",
      unsupported: "Unsupported platform",
      supportedList: "We currently support YouTube, Facebook, Instagram and TikTok.",
      thisIsLink: "This is a ",
      processPlatform: " link. We’ll process it now. For its dedicated page, open the ",
      extractionFailed: "Could not retrieve the video",
      ready: "Download links are ready",
      chooseQuality: "Choose a quality below.",
      networkError: "Connection error",
      checkInternet: "Check your internet connection and try again.",
      copied: "Link copied",
      pasteInBrowser: "Paste it into your browser to start downloading.",
      copyFailed: "Could not copy the link",
      qrFailed: "Could not create a QR code",
      videoUrl: "Video URL",
      urlPlaceholder: "https://... paste a video link here",
      pasteLabel: "Paste link from clipboard",
      pasteTitle: "Paste automatically",
      paste: "Paste",
      processing: "Processing...",
      download: "Download",
      detected: "Platform detected: ",
      availableLinks: "Available download links",
      qrLabel: "QR code for mobile download",
      qrTitle: "QR code",
      copyLabel: "Copy link",
      scanQr: "Scan with your phone to download",
      hideQr: "Hide code",
      fallback: "If the download doesn’t start, copy the link and paste it into your browser’s address bar.",
    },
    history: {
      title: "Recent downloads",
      clear: "Clear",
      note: "This history is stored only on your device and is never sent to a server.",
    },
    platformPage: {
      steps: "How to download",
      faq: "Frequently asked questions about ",
      otherTools: "Other tools",
    },
  },
} as const;

const PLATFORM_LABELS: Record<Platform, Record<Locale, string>> = {
  youtube: { ar: "يوتيوب", en: "YouTube" },
  facebook: { ar: "فيسبوك", en: "Facebook" },
  instagram: { ar: "إنستجرام", en: "Instagram" },
  tiktok: { ar: "تيك توك", en: "TikTok" },
};

type LocaleContextValue = {
  locale: Locale;
  copy: (typeof MESSAGES)[Locale];
  setManualLocale: (locale: Locale) => void;
  resetAutomaticLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function platformLabel(platform: Platform, locale: Locale) {
  return PLATFORM_LABELS[platform][locale];
}

function updateLocaleCookie(name: string, value: string, maxAge?: number) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const lifetime = maxAge === undefined ? "" : `; Max-Age=${maxAge}`;
  document.cookie = `${name}=${value}; Path=/; SameSite=Lax${lifetime}${secure}`;
}

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: VisitorLocale;
  children: ReactNode;
}) {
  const [locale, setLocale] = useState(initialLocale.locale);
  const copy = useMemo(() => MESSAGES[locale], [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setManualLocale = (nextLocale: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      updateLocaleCookie(MANUAL_LOCALE_COOKIE, nextLocale, 60 * 60 * 24 * 365);
    } catch {
      if (isLocale(nextLocale)) updateLocaleCookie(MANUAL_LOCALE_COOKIE, nextLocale, 60 * 60 * 24 * 365);
    }
    window.location.reload();
  };

  const resetAutomaticLocale = () => {
    try {
      localStorage.removeItem(LOCALE_STORAGE_KEY);
    } catch {
      // Cookies remain enough for the next request to use automatic selection.
    }
    updateLocaleCookie(MANUAL_LOCALE_COOKIE, "", 0);
    window.location.reload();
  };

  return (
    <LocaleContext.Provider value={{ locale, copy, setManualLocale, resetAutomaticLocale }}>
      <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="contents">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}