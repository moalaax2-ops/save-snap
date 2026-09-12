// قسم الأسئلة الشائعة — نفس البيانات تُستخدم في سكيما FAQPage داخل صفحة الرئيسية.
export const FAQ_ITEMS: Array<{ question: string; answer: string }> = [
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
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto w-full max-w-3xl px-4 py-12">
      <h2 id="faq-title" className="mb-6 text-center text-2xl font-extrabold text-foreground sm:text-3xl">
        الأسئلة الشائعة
      </h2>
      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            className="group rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-primary/40"
          >
            <summary className="cursor-pointer list-none text-sm font-bold text-foreground marker:hidden sm:text-base">
              <span className="ml-2 text-primary transition-transform duration-300 group-open:rotate-90 inline-block">
                ◀
              </span>
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
