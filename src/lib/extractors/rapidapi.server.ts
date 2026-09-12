// نقطة الربط الوحيدة مع مزوّد الاستخراج الخارجي.
// ─────────────────────────────────────────────────────────────
// مكان وضع المفتاح: يُحفظ المفتاح باسم RAPIDAPI_KEY في أسرار المشروع
// (وليس داخل الكود). كل وحدات المنصات تستدعي rapidApiGet من هنا فقط،
// لذلك تغيير المزوّد لاحقاً يتم من هذا الملف ومن ثوابت المضيف في كل وحدة.
// ─────────────────────────────────────────────────────────────

export class ExtractionError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

/** يقرأ المفتاح وقت التنفيذ (وليس وقت تحميل الملف). */
export function getRapidApiKey(): string {
  const key = process.env["RAPIDAPI_KEY"];
  if (!key) {
    throw new ExtractionError(
      "خدمة الاستخراج غير مهيأة بعد. يجب إضافة مفتاح RAPIDAPI_KEY في إعدادات المشروع.",
      503,
    );
  }
  return key;
}

/** طلب GET موحّد إلى أي مضيف على RapidAPI مع ترويسات المصادقة. */
export async function rapidApiGet<T = unknown>(
  host: string,
  path: string,
  query: Record<string, string>,
): Promise<T> {
  const url = new URL(`https://${host}${path}`);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, v);

  // نقرأ المفتاح قبل محاولة الاتصال حتى تظهر رسالة "غير مهيأة" بوضوح.
  const apiKey = getRapidApiKey();

  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": host,
        accept: "application/json",
      },
    });
  } catch (error) {
    console.error(`فشل الاتصال بمزوّد الاستخراج ${host}:`, error);
    throw new ExtractionError("تعذر الاتصال بخدمة الاستخراج، حاول مرة أخرى.", 504);
  }

  if (!response.ok) {
    const body = await response.text();
    console.error(`خطأ من ${host} [${response.status}]: ${body}`);
    if (response.status === 401 || response.status === 403) {
      throw new ExtractionError("مفتاح خدمة الاستخراج غير صالح أو غير مشترك بهذه الخدمة.", 502);
    }
    if (response.status === 429) {
      throw new ExtractionError("تم تجاوز حد الاستخدام المسموح، جرّب بعد قليل.", 429);
    }
    throw new ExtractionError("تعذر جلب بيانات الفيديو من المصدر.", 502);
  }

  return (await response.json()) as T;
}

/** أدوات مساعدة صغيرة للتعامل مع ردود المزوّدين غير الموحّدة. */
export function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim().length > 0) return value;
  }
  return undefined;
}
