// صندوق إرشادي لمستخدمي iPhone: كيف يحفظ الفيديو في ألبوم الصور.
import { Apple, ImageDown } from "lucide-react";

export function IosGuide() {
  return (
    <section
      aria-labelledby="ios-guide-title"
      className="mx-auto w-full max-w-3xl px-4 py-6"
    >
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5 backdrop-blur">
        <h2
          id="ios-guide-title"
          className="flex items-center gap-2 font-heading text-lg font-extrabold text-foreground"
        >
          <Apple className="h-5 w-5 text-primary" aria-hidden="true" />
          دليل مستخدمي الآيفون: حفظ الفيديو في ألبوم الصور
        </h2>
        <ol className="mt-4 space-y-2 text-sm leading-7 text-muted-foreground">
          <li>1. اضغط زر التحميل — سيبدأ الحفظ مباشرة في تطبيق «الملفات» (التنزيلات).</li>
          <li>2. افتح تطبيق «الملفات» ثم مجلد التنزيلات واضغط على الفيديو.</li>
          <li>
            3. اضغط زر المشاركة <span className="font-bold text-foreground">↑</span> ثم اختر «حفظ
            الفيديو» لينتقل إلى ألبوم الصور.
          </li>
          <li>4. لو فُتح الفيديو في المتصفح بدل الحفظ، اضغط مطولاً على الفيديو واختر «تنزيل».</li>
        </ol>
        <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <ImageDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          نستخدم وسيط تحميل يجبر Safari على حفظ الملف بدل تشغيله.
        </p>
      </div>
    </section>
  );
}
