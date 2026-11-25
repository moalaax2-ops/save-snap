// محتوى صفحات المنصات المنفصلة (عناوين SEO + خطوات + أسئلة خاصة بكل منصة).
import type { Platform } from "./platforms";

export type PlatformPageTranslation = {
  title: string; // عنوان الصفحة في جوجل
  description: string;
  keywords: string;
  h1: string;
  intro: string;
  steps: string[];
  faq: Array<{ question: string; answer: string }>;
};

export type PlatformPageContent = PlatformPageTranslation & {
  path: string;
  en: PlatformPageTranslation;
};

export const PLATFORM_PAGES: Record<Platform, PlatformPageContent> = {
  youtube: {
    path: "/youtube",
    title: "تحميل فيديو يوتيوب MP4 وتحويله إلى MP3 مجاناً | سناب سيف",
    description:
      "تحميل من يوتيوب بجودة HD وتحويل فيديو يوتيوب إلى MP3 بضغطة واحدة، بدون برامج وبدون تسجيل دخول. الصق الرابط واحصل على روابط التحميل فوراً.",
    keywords:
      "تحميل من يوتيوب, تحميل فيديو يوتيوب, تحويل يوتيوب الى mp3, تنزيل اغاني يوتيوب, يوتيوب mp4",
    h1: "تحميل فيديو يوتيوب بجودة HD أو صوت MP3",
    intro:
      "أداة مخصصة لروابط يوتيوب: فيديوهات عادية وShorts وبث مسجّل. الصق الرابط لتظهر لك الجودات المتاحة مع خيار استخراج الصوت بصيغة MP3.",
    steps: [
      "انسخ رابط فيديو يوتيوب من زر المشاركة أو من شريط العنوان.",
      "الصق الرابط في الصندوق بالأعلى واضغط زر تحميل.",
      "اختر الجودة المطلوبة MP4 أو اضغط خيار الصوت MP3.",
    ],
    faq: [
      {
        question: "كيف أحوّل فيديو يوتيوب إلى MP3؟",
        answer:
          "الصق رابط الفيديو في الصندوق بالأعلى واضغط تحميل، ثم اختر من قائمة الروابط الخيار الذي يحمل صيغة MP3 لتنزيل المسار الصوتي بأعلى جودة متاحة.",
      },
      {
        question: "ما أعلى جودة يمكن تحميلها من يوتيوب؟",
        answer:
          "تعتمد الجودات المعروضة على الفيديو نفسه، وغالباً تصل إلى 1080p أو أعلى إن رفعها صاحب القناة بهذه الجودة.",
      },
      {
        question: "هل تدعم الأداة فيديوهات Shorts؟",
        answer:
          "نعم، روابط youtube.com/shorts وروابط youtu.be المختصرة مدعومة بالكامل مثل الفيديوهات العادية.",
      },
      {
        question: "هل يمكن تحميل فيديو خاص أو غير مدرج؟",
        answer:
          "الفيديوهات الخاصة لا يمكن تحميلها لأنها تتطلب تسجيل دخول صاحبها. أما غير المدرجة فتعمل عادة طالما أن الرابط صحيح.",
      },
    ],
    en: {
      title: "YouTube Video Downloader — MP4 & MP3 Free | SnapSave",
      description:
        "Download YouTube videos in available HD quality or extract audio as MP3. Free to use in your browser, with no app or sign-in required.",
      keywords: "YouTube video downloader, YouTube to MP3, download YouTube Shorts, YouTube MP4",
      h1: "Download YouTube videos in HD or save audio as MP3",
      intro:
        "A dedicated tool for YouTube videos, Shorts and recorded streams. Paste a link to see available video qualities and MP3 audio options.",
      steps: [
        "Copy a YouTube video link using Share or your browser’s address bar.",
        "Paste the link in the box above and select Download.",
        "Choose an available MP4 quality or select an MP3 audio option.",
      ],
      faq: [
        {
          question: "How do I convert a YouTube video to MP3?",
          answer:
            "Paste the video link above and select Download. If audio extraction is available, choose an MP3 option from the returned links.",
        },
        {
          question: "What is the highest available YouTube quality?",
          answer:
            "Available quality depends on the source video and extraction provider. The options shown after processing are the ones currently available.",
        },
        {
          question: "Are YouTube Shorts supported?",
          answer: "Yes. YouTube Shorts links and standard YouTube video links can both be checked.",
        },
        {
          question: "Can I download private or unlisted videos?",
          answer:
            "Private videos require their owner’s access and are not supported. Unlisted videos may work when the link is accessible to the extraction provider.",
        },
      ],
    },
  },
  tiktok: {
    path: "/tiktok",
    title: "تنزيل فيديو تيك توك بدون علامة مائية HD مجاناً | سناب سيف",
    description:
      "تنزيل فيديو تيك توك بدون علامة مائية بجودة عالية، مع إمكانية حفظ صوت الفيديو MP3. بدون تطبيقات وبدون حساب.",
    keywords:
      "تنزيل فيديو تيك توك بدون علامة, تحميل تيك توك بدون حقوق, حفظ فيديو تيك توك, تحميل صوت تيك توك",
    h1: "تنزيل فيديو تيك توك بدون علامة مائية",
    intro:
      "نطلب دائماً النسخة الأصلية الخالية من شعار تيك توك، ونوفر معها الصوت الأصلي بصيغة MP3. تعمل الأداة مع روابط vm.tiktok.com المختصرة أيضاً.",
    steps: [
      "اضغط زر المشاركة داخل تطبيق تيك توك ثم «نسخ الرابط».",
      "الصق الرابط بالأعلى واضغط تحميل.",
      "اختر «جودة عالية HD» لحفظ الفيديو بدون علامة مائية.",
    ],
    faq: [
      {
        question: "هل الفيديو ينزل فعلاً بدون علامة مائية؟",
        answer:
          "نعم، الأداة تطلب النسخة الأصلية بدون شعار تيك توك ولا تعرض النسخة التي تحمل العلامة المائية إطلاقاً.",
      },
      {
        question: "هل أستطيع تحميل صوت فيديو تيك توك فقط؟",
        answer: "نعم، يظهر خيار «الصوت فقط» بصيغة MP3 ضمن روابط التحميل بعد معالجة الرابط.",
      },
      {
        question: "هل تعمل الروابط المختصرة vm.tiktok.com؟",
        answer: "نعم، يتم فتح الرابط المختصر تلقائياً والوصول للفيديو الأصلي.",
      },
      {
        question: "هل يعلم صاحب الفيديو أنني حمّلت مقطعه؟",
        answer: "لا، عملية التحميل تتم من خلال خوادمنا ولا تُسجَّل أي إشعارات لصاحب الحساب.",
      },
    ],
    en: {
      title: "TikTok Downloader Without Watermark — Free HD | SnapSave",
      description:
        "Save TikTok videos without a watermark when a clean source is available. No app or account required; paste a public video link to check options.",
      keywords: "TikTok downloader without watermark, download TikTok video, TikTok MP3",
      h1: "Download TikTok videos without a watermark",
      intro:
        "We request the original version without the TikTok logo when the source makes it available. Short vm.tiktok.com links are supported too.",
      steps: [
        "In TikTok, tap Share and choose Copy link.",
        "Paste the link above and select Download.",
        "Choose an available video or audio option from the results.",
      ],
      faq: [
        {
          question: "Will the video download without a watermark?",
          answer:
            "The tool requests a clean source when the extraction provider offers one. Availability can depend on the video and provider.",
        },
        {
          question: "Can I download only the TikTok audio?",
          answer: "If an audio option is available, it will appear with the video download links.",
        },
        {
          question: "Do short vm.tiktok.com links work?",
          answer: "Yes. Public short links are resolved to the original video before processing.",
        },
        {
          question: "Will the creator know that I downloaded a video?",
          answer:
            "SnapSave does not send download notifications to creators. Use downloaded content only when you have permission.",
        },
      ],
    },
  },
  instagram: {
    path: "/instagram",
    title: "تحميل ريلز انستجرام وفيديوهات وستوريات مجاناً | سناب سيف",
    description:
      "تحميل ريلز انستجرام والمنشورات والستوريات العامة بجودة عالية مباشرة من المتصفح، بدون برامج وبدون تسجيل دخول.",
    keywords: "تحميل ريلز انستجرام, تنزيل فيديو انستقرام, حفظ ستوري انستجرام, تحميل صور انستجرام",
    h1: "تحميل ريلز وفيديوهات انستجرام",
    intro:
      "الأداة تدعم روابط الريلز والمنشورات والستوريات العامة (reel و p و tv و stories). الحسابات الخاصة غير مدعومة احتراماً لخصوصية أصحابها.",
    steps: [
      "افتح الريلز أو المنشور واضغط زر المشاركة ثم «نسخ الرابط».",
      "الصق الرابط بالأعلى واضغط تحميل.",
      "اضغط زر التحميل الظاهر أسفل بطاقة المعاينة.",
    ],
    faq: [
      {
        question: "كيف أحمّل ريلز انستجرام على الهاتف؟",
        answer:
          "انسخ رابط الريلز من زر المشاركة داخل التطبيق، ثم الصقه في الصندوق بالأعلى واضغط تحميل، وسيُحفظ الفيديو في ملف التنزيلات.",
      },
      {
        question: "هل يمكن تحميل ستوري من حساب خاص؟",
        answer:
          "لا. الأداة تعمل فقط مع الحسابات العامة، ولا يمكنها الوصول لأي محتوى يتطلب متابعة أو تسجيل دخول.",
      },
      {
        question: "هل يظهر اسمي لصاحب الحساب عند التحميل؟",
        answer: "لا، التحميل مجهول تماماً ولا يُرسل أي إشعار لصاحب المنشور.",
      },
      {
        question: "لماذا يفشل بعض روابط انستجرام؟",
        answer:
          "غالباً لأن المنشور محذوف أو الحساب حوّل إلى خاص أو الرابط منسوخ ناقصاً. انسخ الرابط مجدداً وحاول.",
      },
    ],
    en: {
      title: "Instagram Reels, Posts & Video Downloader | SnapSave",
      description:
        "Download public Instagram Reels and video posts in available quality from your browser. No app or sign-in required.",
      keywords: "Instagram Reels downloader, download Instagram video, save public Instagram post",
      h1: "Download Instagram Reels and videos",
      intro:
        "Check public Reels and video posts. Private accounts and content that requires a login are not supported, to respect account privacy.",
      steps: [
        "Open a Reel or video post and tap Share, then Copy link.",
        "Paste the link above and select Download.",
        "Choose one of the available download options under the preview.",
      ],
      faq: [
        {
          question: "How do I download Instagram Reels to my phone?",
          answer:
            "Copy the Reel link from Instagram, paste it in the box above and select Download. Choose an available option to save the file.",
        },
        {
          question: "Can I download a Story from a private account?",
          answer:
            "No. Only publicly accessible links are supported; content that requires following an account or signing in cannot be accessed.",
        },
        {
          question: "Will the account owner be notified?",
          answer: "SnapSave does not send notifications to account owners when a link is processed.",
        },
        {
          question: "Why might an Instagram link fail?",
          answer:
            "The post may have been removed, the account may be private, or the copied link may be incomplete. Copy the link again and retry.",
        },
      ],
    },
  },
  facebook: {
    path: "/facebook",
    title: "تحميل فيديو فيسبوك وريلز HD مجاناً | سناب سيف",
    description:
      "تحميل فيديوهات فيسبوك والريلز وروابط fb.watch بجودة HD أو SD مباشرة من المتصفح، مجاناً وبدون برامج.",
    keywords: "تحميل فيديو فيسبوك, تنزيل من فيسبوك, تحميل ريلز فيسبوك, fb.watch تحميل",
    h1: "تحميل فيديوهات وريلز فيسبوك",
    intro:
      "تدعم الأداة روابط facebook.com وfb.watch والريلز، وتعرض جودة HD وجودة SD حسب المتاح في الفيديو الأصلي.",
    steps: [
      "افتح الفيديو على فيسبوك وانسخ رابطه من زر المشاركة.",
      "الصق الرابط بالأعلى واضغط تحميل.",
      "اختر جودة HD أو SD لبدء التنزيل.",
    ],
    faq: [
      {
        question: "هل تدعم الأداة روابط fb.watch؟",
        answer: "نعم، الروابط المختصرة fb.watch وروابط الريلز مدعومة مثل روابط الفيديو العادية.",
      },
      {
        question: "لماذا تظهر رسالة أن الفيديو خاص؟",
        answer:
          "لأن المنشور غير عام أو مخصص للأصدقاء فقط. لا يمكن تحميل إلا الفيديوهات المتاحة للجميع.",
      },
      {
        question: "هل أستطيع تحميل الفيديو بجودة HD؟",
        answer: "نعم إن كان الفيديو مرفوعاً بجودة عالية، سيظهر خيار HD ضمن روابط التحميل.",
      },
      {
        question: "هل تحتاج الأداة إلى تسجيل دخول لفيسبوك؟",
        answer: "لا، لا نطلب أي بيانات حساب إطلاقاً.",
      },
    ],
    en: {
      title: "Facebook Video & Reels Downloader in HD | SnapSave",
      description:
        "Download public Facebook videos and Reels in available HD or SD quality. Free in your browser, with no app or sign-in required.",
      keywords: "Facebook video downloader, download Facebook Reels, save fb.watch video",
      h1: "Download Facebook videos and Reels",
      intro:
        "Public facebook.com, fb.watch and Reels links are supported. Available HD or SD options depend on the original video.",
      steps: [
        "Open a Facebook video and copy its link using Share.",
        "Paste the link above and select Download.",
        "Choose an available quality to start the download.",
      ],
      faq: [
        {
          question: "Are fb.watch links supported?",
          answer: "Yes. Public fb.watch short links and Facebook Reels can be processed like other video links.",
        },
        {
          question: "Why does the tool say the video is private?",
          answer: "The post may be limited to friends or a private group. Only publicly accessible videos are supported.",
        },
        {
          question: "Can I download Facebook videos in HD?",
          answer: "An HD option appears when it is available for the source video and extraction provider.",
        },
        {
          question: "Do I need to log in to Facebook?",
          answer: "No. SnapSave never asks for your Facebook login details.",
        },
      ],
    },
  },
};
