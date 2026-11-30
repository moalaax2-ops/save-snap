// محتوى صفحات الأدلة (Guides) — محتوى أصلي عربي وإنجليزي لكل دليل.
// الهدف: صفحات غنية تستهدف كلمات بحث طويلة، وتربط بأداة التحميل.
// لا تغيّر هذه الصفحات شكل الموقع؛ هي تستخدم نفس مكوّنات وتصميم باقي الصفحات.
import type { Locale } from "./locale";
import type { Platform } from "./platforms";

export const SITE_URL = "https://snapsav.xyz";

export type GuideTranslation = {
  title: string;
  description: string;
  keywords: string;
  h1: string;
  intro: string;
  steps: string[];
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faq: Array<{ question: string; answer: string }>;
};

export type GuideContent = GuideTranslation & {
  path: string;
  slug: string;
  tool: Platform;
  toolPath: string;
  en: GuideTranslation;
};

export const GUIDE_PAGES: Record<string, GuideContent> = {
  tiktok: {
    slug: "download-tiktok-without-watermark",
    path: "/guides/download-tiktok-without-watermark",
    tool: "tiktok",
    toolPath: "/tiktok",
    title: "تحميل تيك توك بدون علامة مائية — دليل خطوة بخطوة | سناب سيف",
    description:
      "تعلم كيف تحمل فيديو تيك توك بدون علامة مائية بجودة HD، مع حفظ الصوت MP3. خطوات سريعة على الهاتف والكمبيوتر، بدون برامج وبدون تسجيل دخول.",
    keywords:
      "تحميل تيك توك بدون علامة مائية, تنزيل فيديو تيك توك بدون حقوق, حفظ تيك توك HD, تحميل صوت تيك توك",
    h1: "تحميل تيك توك بدون علامة مائية",
    intro:
      "العلامة المائية هي الشعار المتحرك الذي يظهر على الفيديو عند حفظه من تطبيق تيك توك. في هذا الدليل نشرح كيف تحصل على النسخة الأصلية النظيفة، ومتى تتوفر، وما البدائل إذا لم تتوفر.",
    steps: [
      "افتح تطبيق تيك توك واختر الفيديو الذي تريد حفظه.",
      "اضغط زر المشاركة ثم «نسخ الرابط».",
      "الصق الرابط في صندوق التحميل بالأعلى واضغط تحميل.",
      "اختر «جودة عالية HD» لحفظ الفيديو بدون علامة مائية.",
      "إذا ظهر خيار «الصوت فقط» وتريد الصوت، اختره لحفظه بصيغة MP3.",
    ],
    sections: [
      {
        heading: "ما الفرق بين النسخة العادية والنسخة بدون علامة مائية؟",
        paragraphs: [
          "النسخة العادية التي يحفظها التطبيق تحمل شعار تيك توك واسم الحساب بشكل متحرك على الفيديو، وهي مزعجة عند إعادة استخدام المقطع في مونتاج أو عرضه على شاشة. النسخة بدون علامة مائية هي الملف الأصلي الذي رفعه صاحب الفيديو، بلا أي إضافات.",
          "سناب سيف يطلب دائماً النسخة الأصلية أولاً، ولا يعرض النسخة التي تحمل العلامة المائية إطلاقاً. إذا لم تكن النسخة النظيفة متاحة من المصدر، ستظهر رسالة واضحة بدلاً من إعطائك ملفاً بعلامة مائية دون علمك.",
        ],
      },
      {
        heading: "هل تعمل الطريقة مع الروابط المختصرة؟",
        paragraphs: [
          "نعم. روابط vm.tiktok.com وvt.tiktok.com المختصرة تُفتح تلقائياً للوصول إلى الفيديو الأصلي قبل المعالجة. انسخ الرابط كما هو من زر المشاركة، ولا تحاول فك اختصاره بنفسك.",
          "إذا فشل رابط مختصر، جرّب نسخ الرابط الكامل من المتصفح: افتح الفيديو على tiktok.com من الكمبيوتر أو الهاتف، وانسخ الرابط من شريط العنوان.",
        ],
      },
      {
        heading: "نصائح للحصول على أفضل جودة",
        paragraphs: [
          "اختر دائماً خيار HD عند ظهوره، فهو أقرب جودة للملف الأصلي. احفظ الفيديو على جهازك مباشرة بدلاً من إعادة رفعه عدة مرات، لأن كل إعادة رفع تقلل الجودة.",
          "على الآيفون، قد يُحفظ الفيديو أولاً في تطبيق «الملفات» ثم تنقله إلى ألبوم الصور من زر المشاركة. هذه خطوة من نظام iOS وليست مشكلة في الأداة.",
        ],
      },
      {
        heading: "متى لا يعمل التحميل؟",
        paragraphs: [
          "إذا كان الفيديو محذوفاً أو الحساب خاصاً أو الفيديو مقيداً ببلد معين، فلن تتوفر روابط التحميل. كذلك قد تقيّد تيك توك الوصول مؤقتاً عند الضغط الشديد على خوادمها؛ في هذه الحالة انتظر دقائق ثم أعد المحاولة.",
          "تذكّر: حمّل فقط المحتوى الذي تملكه أو المسموح لك باستخدامه، واحترم حقوق صاحب الفيديو عند إعادة النشر.",
        ],
      },
    ],
    faq: [
      {
        question: "هل الفيديو ينزل فعلاً بدون علامة مائية؟",
        answer:
          "نعم عندما تكون النسخة الأصلية متاحة من المصدر. الأداة تطلب النسخة النظيفة أولاً، وإذا لم تتوفر ستظهر رسالة واضحة بدلاً من إعطائك نسخة بعلامة مائية.",
      },
      {
        question: "هل أستطيع تحميل صوت فيديو تيك توك فقط؟",
        answer: "نعم، يظهر خيار «الصوت فقط» بصيغة MP3 ضمن روابط التحميل بعد معالجة الرابط، عندما يكون الصوت متاحاً.",
      },
      {
        question: "هل يعلم صاحب الفيديو أنني حمّلت مقطعه؟",
        answer: "لا، عملية التحميل لا تُرسل أي إشعار لصاحب الحساب.",
      },
      {
        question: "هل الطريقة قانونية؟",
        answer:
          "التحميل للاستخدام الشخصي أو للمحتوى الذي تملكه أو المسموح بإعادة استخدامه مقبول عموماً. إعادة نشر محتوى محمي بحقوق نشر دون إذن صاحبه قد يخالف القانون، والمسؤولية تقع على المستخدم.",
      },
    ],
    en: {
      title: "Download TikTok Without Watermark — Step-by-Step Guide | SnapSave",
      description:
        "Learn how to save a TikTok video without a watermark in HD, and how to save its audio as MP3. Fast steps on phone and desktop, no app or sign-in.",
      keywords:
        "download TikTok without watermark, save TikTok video HD, TikTok MP3 audio, TikTok downloader guide",
      h1: "Download TikTok videos without a watermark",
      intro:
        "The watermark is the moving TikTok logo and username that appears when you save a video from the app. This guide explains how to get the clean original version, when it is available, and what to do when it is not.",
      steps: [
        "Open TikTok and choose the video you want to save.",
        "Tap Share, then Copy link.",
        "Paste the link in the download box above and select Download.",
        "Choose the HD option to save the video without a watermark.",
        "If an audio-only option appears and you want the sound, choose it to save MP3 audio.",
      ],
      sections: [
        {
          heading: "Watermarked vs. watermark-free: what is the difference?",
          paragraphs: [
            "The version saved by the app carries the TikTok logo and username moving across the video, which is distracting when you reuse the clip in an edit or show it on a screen. The watermark-free version is the original file the creator uploaded, with nothing added.",
            "SnapSave always requests the original version first and never shows the watermarked copy. If the clean version is not available from the source, you will see a clear message instead of silently receiving a watermarked file.",
          ],
        },
        {
          heading: "Do short links work?",
          paragraphs: [
            "Yes. Short vm.tiktok.com and vt.tiktok.com links are resolved automatically to the original video before processing. Copy the link as it comes from the Share button; you do not need to expand it yourself.",
            "If a short link fails, try copying the full link from a browser: open the video on tiktok.com on desktop or mobile and copy the address from the address bar.",
          ],
        },
        {
          heading: "Tips for the best quality",
          paragraphs: [
            "Always choose the HD option when it appears; it is closest to the original file. Save the video directly to your device instead of re-uploading it several times, because every re-upload lowers quality.",
            "On iPhone, the video may first be saved in the Files app and then moved to Photos from the Share menu. That is an iOS behaviour, not a problem with the tool.",
          ],
        },
        {
          heading: "When does a download fail?",
          paragraphs: [
            "If the video was deleted, the account is private, or the video is restricted in your region, no download links will be available. TikTok may also limit access temporarily under heavy load; in that case wait a few minutes and try again.",
            "Remember: download only content you own or are permitted to use, and respect the creator's rights when reposting.",
          ],
        },
      ],
      faq: [
        {
          question: "Will the video really download without a watermark?",
          answer:
            "Yes, when the original version is available from the source. The tool requests the clean version first, and if it is not available you will see a clear message instead of a watermarked file.",
        },
        {
          question: "Can I download only the TikTok audio?",
          answer: "Yes, an audio-only MP3 option appears with the download links after processing, when audio is available.",
        },
        {
          question: "Will the creator know I downloaded the video?",
          answer: "No, downloading does not send any notification to the account owner.",
        },
        {
          question: "Is this legal?",
          answer:
            "Downloading for personal use, or content you own or are permitted to reuse, is generally acceptable. Republishing copyrighted material without permission may violate the law; you are responsible for how you use downloads.",
        },
      ],
    },
  },
  instagram: {
    slug: "download-instagram-reels",
    path: "/guides/download-instagram-reels",
    tool: "instagram",
    toolPath: "/instagram",
    title: "تحميل ريلز انستجرام — دليل خطوة بخطوة (هاتف وكمبيوتر) | سناب سيف",
    description:
      "تعلم كيف تحمل ريلز انستجرام والمنشورات والستوريات العامة بجودة عالية. خطوات سريعة على الآيفون والأندرويد والكمبيوتر، بدون برامج وبدون تسجيل دخول.",
    keywords:
      "تحميل ريلز انستجرام, تنزيل فيديو انستقرام, حفظ ستوري انستجرام, تحميل ريلز بدون برامج",
    h1: "تحميل ريلز انستجرام",
    intro:
      "الريلز هي أكثر أنواع محتوى انستجرام انتشاراً، لكن التطبيق لا يوفر زر حفظ مباشر للفيديو. في هذا الدليل نشرح الطريقة الصحيحة لنسخ الرابط وتحميل الريلز بجودة عالية، وما الذي يمنع التحميل أحياناً.",
    steps: [
      "افتح الريلز داخل تطبيق انستجرام أو من المتصفح.",
      "اضغط زر المشاركة ثم «نسخ الرابط».",
      "الصق الرابط في صندوق التحميل بالأعلى واضغط تحميل.",
      "اختر الجودة المتاحة واحفظ الفيديو في ملف التنزيلات.",
      "على الآيفون، انقل الفيديو من تطبيق «الملفات» إلى ألبوم الصور إذا أردت.",
    ],
    sections: [
      {
        heading: "ما الذي يمكن تحميله وما الذي لا يمكن؟",
        paragraphs: [
          "تعمل الأداة مع الريلز والمنشورات والستوريات من الحسابات العامة فقط. إذا كان الحساب خاصاً، أو المنشور محذوفاً، أو الستوري انتهت مدته (24 ساعة)، فلن تتوفر روابط التحميل.",
          "لا نطلب تسجيل دخول انستجرام أبداً، ولا يمكن لأي أداة صادقة أن تحمل من حساب خاص دون إذن صاحبه. أي موقع يدّعي ذلك يطلب بيانات حسابك، فتجنبه.",
        ],
      },
      {
        heading: "تحميل الريلز على الهاتف",
        paragraphs: [
          "على الأندرويد يُحفظ الفيديو عادة في مجلد التنزيلات مباشرة، وتجده في تطبيق «الملفات» أو معرض الصور. على الآيفون يُحفظ في تطبيق «الملفات» أولاً، ثم تضغط زر المشاركة وتختار «حفظ الفيديو» لينتقل إلى ألبوم الصور.",
          "إذا فُتح الفيديو في المتصفح بدلاً من حفظه، اضغط مطولاً على الفيديو واختر «تنزيل» أو «حفظ».",
        ],
      },
      {
        heading: "لماذا يفشل بعض الروابط؟",
        paragraphs: [
          "أكثر الأسباب شيوعاً: رابط منسوخ ناقصاً، منشور محذوف، حساب تحوّل إلى خاص، أو ستوري انتهت. انسخ الرابط مجدداً من زر المشاركة وتأكد أن المنشور ما زال ظاهراً للعامة.",
          "إذا استمر الفشل مع رابط عام صحيح، انتظر قليلاً ثم أعد المحاولة؛ فقد يكون انستجرام يقيّد الوصول مؤقتاً.",
        ],
      },
      {
        heading: "استخدام الريلز بعد تحميلها",
        paragraphs: [
          "استخدم الريلز التي تحملها للاستخدام الشخصي أو للمحتوى الذي تملكه. عند إعادة النشر، اذكر صاحب المحتوى واحترم حقوق النشر؛ فإعادة نشر عمل شخص آخر دون إذن قد يخالف قواعد المنصة والقانون.",
        ],
      },
    ],
    faq: [
      {
        question: "كيف أحمّل ريلز انستجرام على الهاتف؟",
        answer:
          "انسخ رابط الريلز من زر المشاركة داخل التطبيق، الصقه في الصندوق بالأعلى واضغط تحميل، وسيُحفظ الفيديو في ملف التنزيلات على جهازك.",
      },
      {
        question: "هل يمكن تحميل ستوري من حساب خاص؟",
        answer: "لا. الأداة تعمل فقط مع الحسابات العامة، ولا يمكنها الوصول لأي محتوى يتطلب متابعة أو تسجيل دخول.",
      },
      {
        question: "هل يظهر اسمي لصاحب الحساب عند التحميل؟",
        answer: "لا، التحميل لا يُرسل أي إشعار لصاحب المنشور.",
      },
      {
        question: "هل تحميل الريلز مجاني؟",
        answer: "نعم، الأداة مجانية وتعمل من المتصفح بدون حساب وبدون تثبيت أي برنامج.",
      },
    ],
    en: {
      title: "Download Instagram Reels — Step-by-Step Guide (Phone & Desktop) | SnapSave",
      description:
        "Learn how to download public Instagram Reels, posts and Stories in high quality. Fast steps on iPhone, Android and desktop, no app or sign-in.",
      keywords:
        "download Instagram Reels, save Instagram video, Instagram Reels downloader, download public Instagram Story",
      h1: "Download Instagram Reels",
      intro:
        "Reels are the most shared type of Instagram content, but the app offers no direct save button for the video file. This guide explains the correct way to copy a link and download a Reel in high quality, and what blocks a download.",
      steps: [
        "Open the Reel in the Instagram app or in a browser.",
        "Tap Share, then Copy link.",
        "Paste the link in the download box above and select Download.",
        "Choose an available quality and save the video to Downloads.",
        "On iPhone, move the video from the Files app to Photos if you want it there.",
      ],
      sections: [
        {
          heading: "What can be downloaded, and what cannot?",
          paragraphs: [
            "The tool works with Reels, posts and Stories from public accounts only. If the account is private, the post was deleted, or a Story expired after 24 hours, no download links will be available.",
            "We never ask for your Instagram login, and no honest tool can download from a private account without the owner's permission. Any site that claims to do so is asking for your account details — avoid it.",
          ],
        },
        {
          heading: "Downloading Reels on your phone",
          paragraphs: [
            "On Android, the video is usually saved straight to the Downloads folder, where you can find it in Files or your gallery. On iPhone, it is first saved in the Files app; tap Share and choose Save Video to move it to Photos.",
            "If the video opens in the browser instead of downloading, press and hold it and choose Download or Save.",
          ],
        },
        {
          heading: "Why do some links fail?",
          paragraphs: [
            "The most common reasons: an incomplete copied link, a deleted post, an account that became private, or an expired Story. Copy the link again from the Share button and confirm the post is still public.",
            "If a valid public link keeps failing, wait a little and try again; Instagram may be limiting access temporarily.",
          ],
        },
        {
          heading: "Using Reels after downloading them",
          paragraphs: [
            "Use downloaded Reels for personal use or for content you own. When reposting, credit the creator and respect copyright; reposting someone else's work without permission may violate platform rules and the law.",
          ],
        },
      ],
      faq: [
        {
          question: "How do I download Instagram Reels to my phone?",
          answer:
            "Copy the Reel link from the Share button in Instagram, paste it in the box above and select Download. The video is saved to your device's Downloads folder.",
        },
        {
          question: "Can I download a Story from a private account?",
          answer: "No. Only publicly accessible links are supported; content that requires following an account or signing in cannot be accessed.",
        },
        {
          question: "Will the account owner be notified?",
          answer: "SnapSave does not send notifications to account owners when a link is processed.",
        },
        {
          question: "Is downloading Reels free?",
          answer: "Yes, the tool is free and works in your browser without an account or any app installation.",
        },
      ],
    },
  },
  youtubeMp3: {
    slug: "youtube-to-mp3",
    path: "/guides/youtube-to-mp3",
    tool: "youtube",
    toolPath: "/youtube",
    title: "تحويل يوتيوب إلى MP3 — دليل خطوة بخطوة | سناب سيف",
    description:
      "تعلم كيف تستخرج صوت MP3 من فيديو يوتيوب بأعلى جودة متاحة، على الهاتف والكمبيوتر. خطوات سريعة بدون برامج وبدون تسجيل دخول.",
    keywords:
      "تحويل يوتيوب الى mp3, تنزيل اغاني يوتيوب, يوتيوب mp3 مجانا, استخراج صوت من يوتيوب",
    h1: "تحويل يوتيوب إلى MP3",
    intro:
      "كثير من المستخدمين يريدون الصوت فقط من فيديو يوتيوب: محاضرة، بودكاست، أغنية، أو خطبة. في هذا الدليل نشرح كيف تستخرج المسار الصوتي بصيغة MP3، وما الجودة التي تتوقعها، ومتى لا يتوفر خيار الصوت.",
    steps: [
      "انسخ رابط فيديو يوتيوب من زر المشاركة أو من شريط العنوان.",
      "الصق الرابط في صندوق التحميل بالأعلى واضغط تحميل.",
      "ابحث في قائمة الروابط عن خيار بصيغة MP3 أو «الصوت فقط».",
      "اضغط زر التحميل بجانب خيار الصوت واحفظ الملف.",
      "على الهاتف، تجد الملف في مجلد التنزيلات أو في تطبيق «الملفات».",
    ],
    sections: [
      {
        heading: "ما جودة الصوت التي ستحصل عليها؟",
        paragraphs: [
          "جودة الصوت المستخرج تعتمد على الفيديو الأصلي: فيديو مرفوع بصوت واضح يعطي ملف MP3 واضحاً، أما فيديو مسجل بصوت ضعيف فلن يحسّنه التحويل. لا تتوقع جودة استوديو من فيديو صُوّر بهاتف في مكان مزدحم.",
          "عند توفر أكثر من خيار صوتي، اختر الأعلى جودة (الأعلى بت-ريت). الفرق يظهر بوضوح عند الاستماع بسماعات جيدة.",
        ],
      },
      {
        heading: "هل تعمل الطريقة مع Shorts والبث المسجل؟",
        paragraphs: [
          "نعم، روابط Shorts وروابط youtu.be المختصرة مدعومة مثل الفيديوهات العادية، وكذلك البث المسجل (Live) بعد انتهائه. الفيديوهات الخاصة لا تعمل لأنها تتطلب تسجيل دخول صاحبها.",
          "إذا كان الفيديو طويلاً جداً (ساعات)، قد يستغرق الاستخراج وقتاً أطول قليلاً؛ انتظر حتى تظهر الروابط ولا تعيد إرسال الرابط عدة مرات.",
        ],
      },
      {
        heading: "ماذا لو لم يظهر خيار MP3؟",
        paragraphs: [
          "في بعض الفيديوهات لا يتوفر مسار صوتي منفصل من المزوّد، فتظهر روابط الفيديو فقط. في هذه الحالة جرّب إعادة المحاولة بعد دقائق، فقد ينجح مزوّد احتياطي آخر في استخراج الصوت.",
          "تأكد أيضاً أن الرابط كامل وصحيح: روابط قوائم التشغيل الطويلة أحياناً تُنسخ ناقصة. انسخ رابط الفيديو نفسه من زر المشاركة داخل الفيديو.",
        ],
      },
      {
        heading: "استخدام ملفات MP3 باحترام",
        paragraphs: [
          "استخرج الصوت للاستخدام الشخصي أو للمحتوى الذي تملكه أو المسموح بإعادة استخدامه. إعادة توزيع أغانٍ أو تسجيلات محمية بحقوق نشر دون إذن قد يخالف القانون، والمسؤولية تقع على المستخدم.",
        ],
      },
    ],
    faq: [
      {
        question: "كيف أحوّل فيديو يوتيوب إلى MP3؟",
        answer:
          "الصق رابط الفيديو في الصندوق بالأعلى واضغط تحميل، ثم اختر من قائمة الروابط الخيار الذي يحمل صيغة MP3 لتنزيل المسار الصوتي بأعلى جودة متاحة.",
      },
      {
        question: "هل يمكن تحويل فيديو Shorts إلى MP3؟",
        answer: "نعم، روابط Shorts مدعومة مثل الفيديوهات العادية، ويظهر خيار الصوت عندما يكون متاحاً.",
      },
      {
        question: "هل أحتاج برنامجاً أو حساباً؟",
        answer: "لا، التحويل يتم من المتصفح مباشرة بدون برامج وبدون تسجيل دخول.",
      },
      {
        question: "هل الملف الصوتي مجاني؟",
        answer: "نعم، استخراج الصوت MP3 مجاني ضمن الأداة.",
      },
    ],
    en: {
      title: "YouTube to MP3 Converter — Step-by-Step Guide | SnapSave",
      description:
        "Learn how to extract MP3 audio from a YouTube video at the best available quality, on phone and desktop. Fast steps, no app or sign-in.",
      keywords:
        "YouTube to MP3, convert YouTube to MP3, download YouTube audio, YouTube MP3 converter",
      h1: "Convert YouTube to MP3",
      intro:
        "Many people only want the audio from a YouTube video: a lecture, a podcast, a song, or a talk. This guide explains how to extract the audio track as MP3, what quality to expect, and when an audio option may not appear.",
      steps: [
        "Copy a YouTube video link using Share or your browser's address bar.",
        "Paste the link in the download box above and select Download.",
        "Look for an MP3 or audio-only option in the list of links.",
        "Select Download next to the audio option and save the file.",
        "On your phone, find the file in Downloads or in the Files app.",
      ],
      sections: [
        {
          heading: "What audio quality will you get?",
          paragraphs: [
            "The extracted audio quality depends on the original video: a video uploaded with clear audio produces a clear MP3, while a video recorded with weak audio will not be improved by conversion. Do not expect studio quality from a phone recording made in a noisy place.",
            "When more than one audio option is available, choose the highest quality (the highest bitrate). The difference is clear when listening with good headphones.",
          ],
        },
        {
          heading: "Does it work with Shorts and recorded streams?",
          paragraphs: [
            "Yes, Shorts links and short youtu.be links are supported like regular videos, as are recorded live streams after they end. Private videos do not work because they require the owner's login.",
            "Very long videos (several hours) may take a little longer to process; wait for the links to appear instead of resubmitting the link several times.",
          ],
        },
        {
          heading: "What if no MP3 option appears?",
          paragraphs: [
            "For some videos, the provider does not return a separate audio track, so only video links appear. In that case, retry after a few minutes; another fallback provider may succeed in extracting the audio.",
            "Also confirm the link is complete and correct: long playlist links are sometimes copied incompletely. Copy the video link itself from the Share button inside the video.",
          ],
        },
        {
          heading: "Using MP3 files respectfully",
          paragraphs: [
            "Extract audio for personal use or for content you own or are permitted to reuse. Redistributing copyrighted songs or recordings without permission may violate the law; you are responsible for how you use downloads.",
          ],
        },
      ],
      faq: [
        {
          question: "How do I convert a YouTube video to MP3?",
          answer:
            "Paste the video link above and select Download, then choose an MP3 option from the available links to save the audio track at the best available quality.",
        },
        {
          question: "Can I convert a YouTube Short to MP3?",
          answer: "Yes, Shorts links are supported like regular videos, and an audio option appears when it is available.",
        },
        {
          question: "Do I need an app or an account?",
          answer: "No, conversion happens directly in your browser, with no app and no sign-in.",
        },
        {
          question: "Is the MP3 audio free?",
          answer: "Yes, extracting MP3 audio is free within the tool.",
        },
      ],
    },
  },
  facebook: {
    slug: "download-facebook-videos",
    path: "/guides/download-facebook-videos",
    tool: "facebook",
    toolPath: "/facebook",
    title: "تحميل فيديو فيسبوك — دليل خطوة بخطوة (هاتف وكمبيوتر) | سناب سيف",
    description:
      "تعلم كيف تحمل فيديو فيسبوك والريلز من المنشورات العامة بجودة عالية. خطوات سريعة على الهاتف والكمبيوتر، بدون برامج وبدون تسجيل دخول.",
    keywords:
      "تحميل فيديو فيسبوك, تنزيل فيديو من فيس بوك, حفظ ريلز فيسبوك, تحميل فيديو فيسبوك بدون برامج",
    h1: "تحميل فيديو فيسبوك",
    intro:
      "فيسبوك لا يوفر زر حفظ مباشر للفيديو، والريلز والفيديوهات الطويلة كلها تحتاج نسخ الرابط أولاً. في هذا الدليل نشرح كيف تحمل فيديو فيسبوك من منشور عام بجودة عالية، وما الذي يمنع التحميل أحياناً.",
    steps: [
      "افتح فيسبوك واختر الفيديو أو الريلز الذي تريد حفظه.",
      "اضغط زر المشاركة ثم «نسخ الرابط».",
      "الصق الرابط في صندوق التحميل بالأعلى واضغط تحميل.",
      "اختر الجودة المتاحة (HD عند ظهورها) واحفظ الفيديو.",
      "على الهاتف، تجد الفيديو في مجلد التنزيلات أو في تطبيق «الملفات».",
    ],
    sections: [
      {
        heading: "ما الذي يمكن تحميله وما الذي لا يمكن؟",
        paragraphs: [
          "تعمل الأداة مع الفيديوهات والريلز من المنشورات العامة فقط. إذا كان المنشور خاصاً أو للأصدقاء فقط أو داخل مجموعة مغلقة، فلن تتوفر روابط التحميل.",
          "لا نطلب تسجيل دخول فيسبوك أبداً، ولا يمكن لأي أداة صادقة أن تحمل من منشور خاص دون إذن صاحبه. أي موقع يدّعي ذلك يطلب بيانات حسابك، فتجنبه.",
        ],
      },
      {
        heading: "هل تعمل روابط fb.watch المختصرة؟",
        paragraphs: [
          "نعم. روابط fb.watch المختصرة تُفتح تلقائياً للوصول إلى الفيديو الأصلي قبل المعالجة. انسخ الرابط كما هو من زر المشاركة، ولا تحاول فك اختصاره بنفسك.",
          "إذا فشل رابط مختصر، جرّب نسخ الرابط الكامل من المتصفح: افتح الفيديو على facebook.com من الكمبيوتر أو الهاتف، وانسخ الرابط من شريط العنوان.",
        ],
      },
      {
        heading: "تحميل فيديو فيسبوك على الهاتف",
        paragraphs: [
          "على الأندرويد يُحفظ الفيديو عادة في مجلد التنزيلات مباشرة، وتجده في تطبيق «الملفات» أو معرض الصور. على الآيفون يُحفظ في تطبيق «الملفات» أولاً، ثم تضغط زر المشاركة وتختار «حفظ الفيديو» لينتقل إلى ألبوم الصور.",
          "إذا فُتح الفيديو في المتصفح بدلاً من حفظه، اضغط مطولاً على الفيديو واختر «تنزيل» أو «حفظ».",
        ],
      },
      {
        heading: "متى لا يعمل التحميل؟",
        paragraphs: [
          "إذا كان الفيديو محذوفاً أو المنشور خاصاً أو الفيديو مقيداً ببلد معين، فلن تتوفر روابط التحميل. كذلك قد يقيّد فيسبوك الوصول مؤقتاً عند الضغط الشديد؛ في هذه الحالة انتظر دقائق ثم أعد المحاولة.",
          "تذكّر: حمّل فقط المحتوى الذي تملكه أو المسموح لك باستخدامه، واحترم حقوق صاحب الفيديو عند إعادة النشر.",
        ],
      },
    ],
    faq: [
      {
        question: "كيف أحمّل فيديو فيسبوك على الهاتف؟",
        answer:
          "انسخ رابط الفيديو من زر المشاركة داخل التطبيق، الصقه في الصندوق بالأعلى واضغط تحميل، وسيُحفظ الفيديو في ملف التنزيلات على جهازك.",
      },
      {
        question: "هل يمكن تحميل فيديو من مجموعة مغلقة أو منشور خاص؟",
        answer: "لا. الأداة تعمل فقط مع المنشورات العامة، ولا يمكنها الوصول لأي محتوى يتطلب تسجيل دخول أو عضوية في مجموعة مغلقة.",
      },
      {
        question: "هل يعلم صاحب المنشور أنني حمّلت الفيديو؟",
        answer: "لا، عملية التحميل لا تُرسل أي إشعار لصاحب المنشور.",
      },
      {
        question: "هل تحميل فيديو فيسبوك مجاني؟",
        answer: "نعم، الأداة مجانية وتعمل من المتصفح بدون حساب وبدون تثبيت أي برنامج.",
      },
    ],
    en: {
      title: "Download Facebook Videos — Step-by-Step Guide (Phone & Desktop) | SnapSave",
      description:
        "Learn how to download Facebook videos and Reels from public posts in high quality. Fast steps on phone and desktop, no app or sign-in.",
      keywords:
        "download Facebook video, save Facebook video, Facebook Reels downloader, download public Facebook video",
      h1: "Download Facebook videos",
      intro:
        "Facebook offers no direct save button for videos, and both Reels and longer videos require copying the link first. This guide explains how to download a Facebook video from a public post in high quality, and what blocks a download.",
      steps: [
        "Open Facebook and choose the video or Reel you want to save.",
        "Tap Share, then Copy link.",
        "Paste the link in the download box above and select Download.",
        "Choose an available quality (HD when it appears) and save the video.",
        "On your phone, find the video in Downloads or in the Files app.",
      ],
      sections: [
        {
          heading: "What can be downloaded, and what cannot?",
          paragraphs: [
            "The tool works with videos and Reels from public posts only. If a post is private, friends-only, or inside a closed group, no download links will be available.",
            "We never ask for your Facebook login, and no honest tool can download from a private post without the owner's permission. Any site that claims to do so is asking for your account details — avoid it.",
          ],
        },
        {
          heading: "Do short fb.watch links work?",
          paragraphs: [
            "Yes. Short fb.watch links are resolved automatically to the original video before processing. Copy the link as it comes from the Share button; you do not need to expand it yourself.",
            "If a short link fails, try copying the full link from a browser: open the video on facebook.com on desktop or mobile and copy the address from the address bar.",
          ],
        },
        {
          heading: "Downloading Facebook videos on your phone",
          paragraphs: [
            "On Android, the video is usually saved straight to the Downloads folder, where you can find it in Files or your gallery. On iPhone, it is first saved in the Files app; tap Share and choose Save Video to move it to Photos.",
            "If the video opens in the browser instead of downloading, press and hold it and choose Download or Save.",
          ],
        },
        {
          heading: "When does a download fail?",
          paragraphs: [
            "If the video was deleted, the post is private, or the video is restricted in your region, no download links will be available. Facebook may also limit access temporarily under heavy load; in that case wait a few minutes and try again.",
            "Remember: download only content you own or are permitted to use, and respect the creator's rights when reposting.",
          ],
        },
      ],
      faq: [
        {
          question: "How do I download a Facebook video to my phone?",
          answer:
            "Copy the video link from the Share button in Facebook, paste it in the box above and select Download. The video is saved to your device's Downloads folder.",
        },
        {
          question: "Can I download a video from a closed group or a private post?",
          answer: "No. Only publicly accessible links are supported; content that requires signing in or membership in a closed group cannot be accessed.",
        },
        {
          question: "Will the post owner know I downloaded the video?",
          answer: "No, downloading does not send any notification to the post owner.",
        },
        {
          question: "Is downloading Facebook videos free?",
          answer: "Yes, the tool is free and works in your browser without an account or any app installation.",
        },
      ],
    },
  },
};

export function buildGuideHead(content: GuideContent, locale: Locale) {
  const text = locale === "en" ? content.en : content;
  const absoluteUrl = `${SITE_URL}${content.path}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: text.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: text.h1,
    step: text.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };
  return {
    meta: [
      { title: text.title },
      { name: "description", content: text.description },
      { name: "keywords", content: text.keywords },
      { property: "og:title", content: text.title },
      { property: "og:description", content: text.description },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: locale === "ar" ? "ar_AR" : "en_US" },
      { property: "og:url", content: absoluteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: text.title },
      { name: "twitter:description", content: text.description },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl },
      { rel: "alternate", hreflang: "ar", href: absoluteUrl },
      { rel: "alternate", hreflang: "en", href: absoluteUrl },
      { rel: "alternate", hreflang: "x-default", href: absoluteUrl },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(howTo) },
    ],
  };
}
