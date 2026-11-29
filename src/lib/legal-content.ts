import type { Locale } from "@/lib/locale";

// البريد الرسمي للتواصل — غيّره هنا فقط وسيتحدث في كل الصفحات القانونية.
// تأكد أن هذا البريد موجود فعلاً ويستقبل الرسائل قبل النشر.
export const CONTACT_EMAIL = "contact@snapsav.xyz";

export type LegalPageSlug = "privacy" | "terms" | "dmca" | "contact" | "about";

export type LegalSection = {
  heading: string;
  paragraphs?: Array<{ text: string; link?: { label: string; href: string } }>;
  bullets?: string[];
};

export type LegalPageContent = {
  title: string;
  description: string;
  sections: LegalSection[];
  form?: {
    heading: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    success: string;
    required: string;
    invalidEmail: string;
    nameTooLong: string;
    messageTooLong: string;
  };
};

export const LEGAL_PAGES: Record<Locale, Record<LegalPageSlug, LegalPageContent>> = {
  en: {
    privacy: {
      title: "Privacy Policy | SnapSave",
      description:
        "Learn how SnapSave handles public video links, browser history, advertising, fonts, and visitor analytics. Videos are not stored on SnapSave servers.",
      sections: [
        {
          heading: "What SnapSave processes",
          paragraphs: [
            {
              text: "SnapSave processes publicly accessible video URLs that you submit so it can identify the platform and request available download options. Do not submit private links, account credentials, or content you are not allowed to access.",
            },
            {
              text: "We do not store video files on SnapSave servers or maintain a server-side download history. A link may be sent to an extraction provider, such as TikWM or a RapidAPI service, and to the relevant platform or media host to return the result. Those third parties handle requests under their own privacy practices. The latest-download history, when used, stays in your browser.",
            },
          ],
        },
        {
          heading: "Information saved in your browser",
          bullets: [
            "Your theme and language preferences are saved in browser storage; a language choice is also kept in a preference cookie so the page can use it on your next visit.",
            "If you use Recent Downloads, the latest three items (video title, thumbnail, platform, source link, and time) are saved in local storage on your device. They are not sent to SnapSave and can be cleared from the page or your browser settings.",
            "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
          ],
        },
        {
          heading: "Visitor analytics",
          paragraphs: [
            {
              text: "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.",
            },
            {
              text: "We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.",
            },
            {
              text: "Lovable's analytics records pages visited, referral source, country, browser, operating system, device type, time spent, page speed, errors, and clicks. It uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. Lovable collects this data for us. Its detailed data is kept for 90 days and daily summaries for a year.",
              link: { label: "Lovable's privacy policy", href: "https://lovable.dev/privacy" },
            },
          ],
        },
        {
          heading: "Advertising and external fonts",
          paragraphs: [
            {
              text: "SnapSave loads advertising technology from Monetag. The advertising provider may receive browser and device information and may use cookies or similar identifiers to deliver or measure ads under its own privacy practices. Your browser settings can limit cookies and tracking technologies.",
            },
            {
              text: "The site loads the Cairo and Almarai fonts from Google Fonts. When your browser requests those font files, Google may receive standard connection and browser information needed to deliver them.",
            },
          ],
        },
        {
          heading: "Your choices and contact",
          paragraphs: [
            {
              text: "You can clear the local download history and preferences in your browser, block third-party cookies, or use a browser that sends Global Privacy Control. For privacy questions, contact [CONTACT_EMAIL].",
            },
            {
              text: "Privacy and advertising rules differ by country. Please check the rules that apply where your visitors are with someone familiar with local requirements.",
            },
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Service | SnapSave",
      description:
        "Read SnapSave's terms for using its free browser-based video link and download tool for public YouTube, TikTok, Instagram, and Facebook content.",
      sections: [
        {
          heading: "Using SnapSave",
          paragraphs: [
            {
              text: "SnapSave is a free browser tool that processes public links from supported platforms and returns download options when available. You do not need an account or app. Availability may vary by platform, region, link, and third-party provider.",
            },
          ],
        },
        {
          heading: "Your responsibilities",
          bullets: [
            "Submit only public links that you are authorized to access and process. Do not attempt to access private, restricted, or account-protected content.",
            "You are responsible for having the rights and permissions needed to download, copy, store, or share any content.",
            "Respect copyright, privacy, and the terms of service of the platform where the content is published. Do not use SnapSave to infringe another person's rights or evade access restrictions.",
          ],
        },
        {
          heading: "Copyright and platform ownership",
          paragraphs: [
            {
              text: "SnapSave does not own or endorse videos available through third-party platforms and is not affiliated with YouTube, TikTok, Instagram, or Facebook. Content remains the responsibility of its owner and the relevant platform.",
            },
          ],
        },
        {
          heading: "Availability and third-party services",
          paragraphs: [
            {
              text: "The service is provided without a promise that every link, format, or quality will work. Platforms and extraction providers may change or restrict access at any time. We may modify, pause, or discontinue parts of SnapSave to maintain or protect the service.",
            },
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            {
              text: "Questions about these terms can be sent to [CONTACT_EMAIL]. If you believe content accessed through SnapSave infringes your copyright, see our DMCA / Copyright page.",
            },
          ],
        },
      ],
    },
    dmca: {
      title: "DMCA & Copyright Removal | SnapSave",
      description:
        "How copyright owners can report a public video link processed by SnapSave. Send a detailed takedown notice to [CONTACT_EMAIL].",
      sections: [
        {
          heading: "Report a copyright concern",
          paragraphs: [
            {
              text: "SnapSave does not host or store video files. It processes public links and may return links to media hosted by third parties. If you own copyrighted work and believe a link provided by SnapSave points to an unauthorized copy, email [CONTACT_EMAIL] with the information below.",
            },
          ],
        },
        {
          heading: "Include these details",
          bullets: [
            "Your full name and a reliable email address, plus your mailing address if you are comfortable providing it.",
            "A description of the copyrighted work you own or are authorized to represent.",
            "The exact public video URL and the SnapSave page or result where you encountered it.",
            "A statement that you have a good-faith belief that the use is not authorized by the copyright owner, its agent, or the law.",
            "A statement that the information in your notice is accurate and, under penalty of perjury, that you are the copyright owner or authorized to act for the owner.",
            "Your physical or electronic signature, or your full legal name as an electronic signature.",
          ],
        },
        {
          heading: "Review process",
          paragraphs: [
            {
              text: "We review complete notices and may disable or restrict access to the reported result when appropriate. Because the video is hosted by a third party, you may also need to contact the platform or media host directly. We may ask for more information if a notice is incomplete or unclear.",
            },
            {
              text: "If you believe a report was made in error, email [CONTACT_EMAIL] with the relevant URL and an explanation. Any counter-notice process or legal deadlines are governed by applicable law; this page is not legal advice.",
            },
          ],
        },
        {
          heading: "Misuse of the reporting process",
          paragraphs: [
            {
              text: "Please submit notices only when you have a good-faith basis and authority to do so. False or misleading claims may have legal consequences.",
            },
          ],
        },
      ],
    },
    contact: {
      title: "Contact SnapSave",
      description:
        "Contact the SnapSave team about the free video downloader, copyright notices, privacy, or a problem with a public video link.",
      sections: [
        {
          heading: "Email",
          paragraphs: [
            { text: "For general questions, privacy requests, or copyright notices, write to [CONTACT_EMAIL]." },
          ],
        },
      ],
      form: {
        heading: "Send a message",
        intro:
          "This contact form is a local demo and does not send or store your details. For a reply, email [CONTACT_EMAIL].",
        name: "Name",
        email: "Email",
        message: "Message",
        submit: "Show confirmation",
        success:
          "Your message passed the form checks. This demo did not send or store it; please email [CONTACT_EMAIL] if you need a reply.",
        required: "Please complete this field.",
        invalidEmail: "Enter a valid email address.",
        nameTooLong: "Name must be 100 characters or fewer.",
        messageTooLong: "Message must be 2,000 characters or fewer.",
      },
    },
    about: {
      title: "About SnapSave | Free Browser Video Downloader",
      description:
        "SnapSave is a free browser-based tool for finding download options for public videos from YouTube, TikTok, Instagram, and Facebook—no account or app required.",
      sections: [
        {
          heading: "A simple tool in your browser",
          paragraphs: [
            {
              text: "SnapSave helps you find available download options for public videos from YouTube, TikTok, Instagram, and Facebook. Paste a supported public link into the browser tool and choose an available format when one is returned.",
            },
          ],
        },
        {
          heading: "Free, with no account or app",
          paragraphs: [
            {
              text: "The tool is free to use in a web browser. You do not need to create an account, install an app, or add a browser extension.",
            },
          ],
        },
        {
          heading: "Your links and videos",
          paragraphs: [
            {
              text: "Videos are not stored on SnapSave servers. We process public links to request available download options from the relevant extraction service; any recent-download list is saved only in your browser. You are responsible for respecting copyright and the platform's rules when using downloaded content.",
            },
          ],
        },
      ],
    },
  },
  ar: {
    privacy: {
      title: "سياسة الخصوصية | سناب سيف",
      description:
        "تعرّف على طريقة تعامل سناب سيف مع روابط الفيديو العامة وسجل المتصفح والإعلانات والخطوط وتحليلات الزيارات. لا نخزن ملفات الفيديو على خوادمنا.",
      sections: [
        {
          heading: "ما الذي يعالجه سناب سيف؟",
          paragraphs: [
            {
              text: "يعالج سناب سيف روابط الفيديو المتاحة للعامة التي ترسلها لتحديد المنصة وطلب خيارات التنزيل المتاحة. لا ترسل روابط خاصة أو بيانات تسجيل دخول أو محتوى لا تملك حق الوصول إليه.",
            },
            {
              text: "لا نخزن ملفات الفيديو على خوادم سناب سيف ولا نحتفظ بسجل تنزيلات على الخادم. قد يُرسل الرابط إلى مزود استخراج مثل TikWM أو إحدى خدمات RapidAPI، وإلى المنصة أو مستضيف الوسائط المعني لإرجاع النتيجة. تخضع هذه الجهات لممارسات الخصوصية الخاصة بها. أما سجل آخر التنزيلات فيبقى في متصفحك.",
            },
          ],
        },
        {
          heading: "معلومات محفوظة في متصفحك",
          bullets: [
            "يُحفظ اختيار المظهر واللغة في مساحة تخزين المتصفح، ويُحفظ اختيار اللغة أيضاً في ملف ارتباط لتطبيقه عند زيارتك التالية.",
            "عند استخدام قسم آخر التنزيلات، تُحفظ أحدث ثلاثة عناصر فقط (عنوان الفيديو وصورته والمنصة والرابط الأصلي ووقت الإضافة) في التخزين المحلي على جهازك. لا تُرسل هذه المعلومات إلى سناب سيف، ويمكنك مسحها من الصفحة أو إعدادات المتصفح.",
            "يضع مزود الاستضافة ملف ارتباط واحداً ضرورياً فقط. يضمن أن تأتي كل صفحة تفتحها من النسخة نفسها من الموقع. لا يحتوي على معلومات عنك وتنتهي صلاحيته خلال 7 أيام.",
          ],
        },
        {
          heading: "تحليلات الزيارات",
          paragraphs: [
            { text: "نسجل النقرات والإجراءات الأخرى لكل زائر، إلا إذا أرسل متصفحه إشارة Global Privacy Control." },
            {
              text: "نحصي إحصاءات الزيارة الأساسية لكل زائر: الصفحات التي زارها، ومدة بقائه، وسرعة الصفحة، والأخطاء. لا تستخدم هذه الإحصاءات ملفات ارتباط ولا تحدد هويتك.",
            },
            {
              text: "تسجل تحليلات Lovable الصفحات التي تمت زيارتها، ومصدر الإحالة، والبلد، والمتصفح، ونظام التشغيل، ونوع الجهاز، ومدة الزيارة، وسرعة الصفحة، والأخطاء، والنقرات. لا تستخدم ملفات ارتباط، ولا تخزن شيئاً على جهازك، ولا تحتفظ بعنوان IP، ولا تحدد هوية الزوار. تجمع Lovable هذه البيانات نيابةً عنا. تُحفظ البيانات التفصيلية 90 يوماً، والملخصات اليومية لمدة سنة.",
              link: { label: "سياسة خصوصية Lovable", href: "https://lovable.dev/privacy" },
            },
          ],
        },
        {
          heading: "الإعلانات والخطوط الخارجية",
          paragraphs: [
            {
              text: "يحمّل سناب سيف تقنية الإعلانات من Monetag. قد يتلقى مزود الإعلانات معلومات المتصفح والجهاز، وقد يستخدم ملفات ارتباط أو معرّفات مشابهة لعرض الإعلانات أو قياسها وفق ممارسات الخصوصية الخاصة به. يمكنك تقييد ملفات الارتباط وتقنيات التتبع من إعدادات المتصفح.",
            },
            {
              text: "يحمّل الموقع خطي Cairo وAlmarai من Google Fonts. عند طلب ملفات الخطوط، قد تتلقى Google معلومات الاتصال والمتصفح المعتادة اللازمة لتقديمها.",
            },
          ],
        },
        {
          heading: "خياراتك والتواصل",
          paragraphs: [
            {
              text: "يمكنك مسح سجل التنزيلات والتفضيلات من متصفحك، أو حظر ملفات ارتباط الجهات الخارجية، أو استخدام متصفح يرسل إشارة Global Privacy Control. للاستفسارات المتعلقة بالخصوصية، راسل [CONTACT_EMAIL].",
            },
            {
              text: "تختلف قواعد الخصوصية والإعلانات من بلد إلى آخر. يُرجى مراجعة القواعد المطبقة على زوارك مع شخص مطلع على المتطلبات المحلية.",
            },
          ],
        },
      ],
    },
    terms: {
      title: "شروط الاستخدام | سناب سيف",
      description:
        "اقرأ شروط استخدام أداة سناب سيف المجانية عبر المتصفح لمعالجة روابط الفيديو العامة من يوتيوب وتيك توك وإنستجرام وفيسبوك.",
      sections: [
        {
          heading: "استخدام سناب سيف",
          paragraphs: [
            {
              text: "سناب سيف أداة مجانية عبر المتصفح تعالج الروابط العامة من المنصات المدعومة وتعرض خيارات التنزيل عند توفرها. لا تحتاج إلى حساب أو تطبيق. قد يختلف التوفر حسب المنصة والبلد والرابط ومزود الخدمة الخارجي.",
            },
          ],
        },
        {
          heading: "مسؤولياتك",
          bullets: [
            "أرسل روابط عامة فقط يحق لك الوصول إليها ومعالجتها. لا تحاول الوصول إلى محتوى خاص أو مقيد أو محمي بحساب.",
            "أنت مسؤول عن امتلاك الحقوق والأذونات اللازمة لتنزيل المحتوى أو نسخه أو حفظه أو مشاركته.",
            "احترم حقوق النشر والخصوصية وشروط استخدام المنصة التي نُشر عليها المحتوى. لا تستخدم سناب سيف لانتهاك حقوق الآخرين أو تجاوز قيود الوصول.",
          ],
        },
        {
          heading: "حقوق النشر وملكية المنصات",
          paragraphs: [
            {
              text: "سناب سيف لا يملك الفيديوهات المتاحة عبر المنصات الخارجية ولا يؤيدها، كما أنه غير تابع ليوتيوب أو تيك توك أو إنستجرام أو فيسبوك. تظل مسؤولية المحتوى على مالكه والمنصة المعنية.",
            },
          ],
        },
        {
          heading: "التوفر والخدمات الخارجية",
          paragraphs: [
            {
              text: "تُقدَّم الخدمة دون ضمان عمل كل رابط أو صيغة أو جودة. قد تغيّر المنصات ومزودو الاستخراج طريقة الوصول أو يقيّدونه في أي وقت. وقد نعدّل أجزاء من سناب سيف أو نوقفها مؤقتاً لصيانة الخدمة أو حمايتها.",
            },
          ],
        },
        {
          heading: "التواصل",
          paragraphs: [
            {
              text: "يمكن إرسال الأسئلة المتعلقة بهذه الشروط إلى [CONTACT_EMAIL]. إذا كنت تعتقد أن محتوى تم الوصول إليه عبر سناب سيف ينتهك حقوق النشر الخاصة بك، راجع صفحة DMCA وحقوق النشر.",
            },
          ],
        },
      ],
    },
    dmca: {
      title: "DMCA وطلبات إزالة المحتوى | سناب سيف",
      description:
        "طريقة إبلاغ أصحاب حقوق النشر عن رابط فيديو عام يعالجه سناب سيف. أرسل طلب إزالة مفصلاً إلى [CONTACT_EMAIL].",
      sections: [
        {
          heading: "الإبلاغ عن مشكلة حقوق نشر",
          paragraphs: [
            {
              text: "لا يستضيف سناب سيف ملفات الفيديو ولا يخزنها. يعالج روابط عامة وقد يعرض روابط لوسائط مستضافة لدى جهات خارجية. إذا كنت مالك عمل محمي بحقوق نشر وتعتقد أن رابطاً يعرضه سناب سيف يشير إلى نسخة غير مصرّح بها، أرسل رسالة إلى [CONTACT_EMAIL] تتضمن المعلومات أدناه.",
            },
          ],
        },
        {
          heading: "المعلومات المطلوب تضمينها",
          bullets: [
            "اسمك الكامل وبريد إلكتروني يمكن التواصل معك من خلاله، وعنوانك البريدي إذا رغبت في تقديمه.",
            "وصف العمل المحمي بحقوق النشر الذي تملكه أو تمثّل صاحبه بتفويض.",
            "رابط الفيديو العام بدقة، وصفحة سناب سيف أو النتيجة التي ظهر فيها.",
            "إفادة بأن لديك اعتقاداً حسن النية بأن الاستخدام غير مصرح به من مالك الحقوق أو وكيله أو القانون.",
            "إفادة بأن المعلومات الواردة صحيحة، وتحت طائلة عقوبة الحنث باليمين، أنك مالك الحقوق أو مخول بالتصرف نيابةً عنه.",
            "توقيعك الورقي أو الإلكتروني، أو اسمك القانوني الكامل كتوقيع إلكتروني.",
          ],
        },
        {
          heading: "مراجعة الطلب",
          paragraphs: [
            {
              text: "نراجع الطلبات المكتملة، وقد نقيّد الوصول إلى النتيجة المبلغ عنها أو نعطله عند الاقتضاء. لأن الفيديو مستضاف لدى جهة خارجية، قد تحتاج أيضاً إلى التواصل مباشرةً مع المنصة أو مستضيف الوسائط. وقد نطلب معلومات إضافية إذا كان البلاغ ناقصاً أو غير واضح.",
            },
            {
              text: "إذا كنت تعتقد أن بلاغاً قُدّم بالخطأ، راسل [CONTACT_EMAIL] مع الرابط المعني وشرحك. تخضع إجراءات الرد والمواعيد القانونية للقانون المعمول به؛ وهذه الصفحة ليست استشارة قانونية.",
            },
          ],
        },
        {
          heading: "إساءة استخدام الإبلاغ",
          paragraphs: [
            {
              text: "قدّم البلاغات فقط عندما يكون لديك أساس حسن النية وصلاحية للقيام بذلك. قد تترتب آثار قانونية على الادعاءات الكاذبة أو المضللة.",
            },
          ],
        },
      ],
    },
    contact: {
      title: "تواصل مع سناب سيف",
      description:
        "تواصل مع فريق سناب سيف بشأن أداة تحميل الفيديو المجانية أو بلاغات حقوق النشر أو الخصوصية أو مشكلة في رابط فيديو عام.",
      sections: [
        {
          heading: "البريد الإلكتروني",
          paragraphs: [
            { text: "للأسئلة العامة أو طلبات الخصوصية أو بلاغات حقوق النشر، راسل [CONTACT_EMAIL]." },
          ],
        },
      ],
      form: {
        heading: "أرسل رسالة",
        intro:
          "هذا نموذج تجريبي محلي ولا يرسل بياناتك أو يحفظها. للحصول على رد، راسل [CONTACT_EMAIL].",
        name: "الاسم",
        email: "البريد الإلكتروني",
        message: "الرسالة",
        submit: "عرض التأكيد",
        success:
          "اجتازت رسالتك فحص النموذج. لم تُرسل أو تُحفظ في هذا النموذج التجريبي؛ راسل [CONTACT_EMAIL] إذا كنت تحتاج إلى رد.",
        required: "يرجى تعبئة هذا الحقل.",
        invalidEmail: "أدخل بريداً إلكترونياً صحيحاً.",
        nameTooLong: "يجب ألا يتجاوز الاسم 100 حرف.",
        messageTooLong: "يجب ألا تتجاوز الرسالة 2,000 حرف.",
      },
    },
    about: {
      title: "عن سناب سيف | أداة تحميل فيديو مجانية عبر المتصفح",
      description:
        "سناب سيف أداة مجانية عبر المتصفح للعثور على خيارات تنزيل الفيديوهات العامة من يوتيوب وتيك توك وإنستجرام وفيسبوك، دون حساب أو تطبيق.",
      sections: [
        {
          heading: "أداة بسيطة تعمل في المتصفح",
          paragraphs: [
            {
              text: "يساعدك سناب سيف على العثور على خيارات التنزيل المتاحة للفيديوهات العامة من يوتيوب وتيك توك وإنستجرام وفيسبوك. الصق رابطاً عاماً مدعوماً في الأداة واختر صيغة متاحة عند ظهورها.",
            },
          ],
        },
        {
          heading: "مجاني دون حساب أو تطبيق",
          paragraphs: [
            {
              text: "الأداة مجانية وتعمل من متصفح الويب. لا تحتاج إلى إنشاء حساب أو تثبيت تطبيق أو إضافة للمتصفح.",
            },
          ],
        },
        {
          heading: "روابطك وفيديوهاتك",
          paragraphs: [
            {
              text: "لا نخزن الفيديوهات على خوادم سناب سيف. نعالج الروابط العامة لطلب خيارات التنزيل المتاحة من خدمة الاستخراج المعنية، ويُحفظ سجل آخر التنزيلات في متصفحك فقط. أنت مسؤول عن احترام حقوق النشر وقواعد المنصة عند استخدام المحتوى الذي تنزله.",
            },
          ],
        },
      ],
    },
  },
};

export function getLegalPageContent(page: LegalPageSlug, locale: Locale): LegalPageContent {
  // استبدال [CONTACT_EMAIL] بالبريد الرسمي في كل النصوص، عربي وإنجليزي.
  const raw = LEGAL_PAGES[locale][page];
  return JSON.parse(
    JSON.stringify(raw).replaceAll("[CONTACT_EMAIL]", CONTACT_EMAIL),
  ) as LegalPageContent;
}

export function buildLegalPageHead(page: LegalPageSlug, locale: Locale) {
  const content = getLegalPageContent(page, locale);
  const canonicalUrl = `https://snapsav.xyz/${page}`;

  return {
    meta: [
      { title: content.title },
      { name: "description", content: content.description },
      { property: "og:title", content: content.title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: content.title },
      { name: "twitter:description", content: content.description },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      { rel: "alternate", hreflang: "ar", href: canonicalUrl },
      { rel: "alternate", hreflang: "en", href: canonicalUrl },
      { rel: "alternate", hreflang: "x-default", href: canonicalUrl },
    ],
  };
}