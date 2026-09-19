// سجل التحميلات الأخيرة داخل المتصفح فقط (localStorage) — لا يُرسل أي شيء للخادم.
import type { Platform } from "./platforms";

export type HistoryItem = {
  title: string;
  thumbnail: string;
  platform: Platform;
  sourceUrl: string;
  at: number;
};

const KEY = "sv-history";
const MAX = 3; // نعرض آخر 3 فيديوهات فقط.

export function readHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed.slice(0, MAX) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

export function pushHistory(item: HistoryItem): HistoryItem[] {
  const next = [item, ...readHistory().filter((old) => old.sourceUrl !== item.sourceUrl)].slice(0, MAX);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* تجاهل امتلاء التخزين */
  }
  return next;
}

export function clearHistory() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* تجاهل */
  }
}

/** حدث داخلي لتحديث قسم "آخر التحميلات" فور إضافة عنصر. */
export const HISTORY_EVENT = "sv-history-change";
export function notifyHistoryChange() {
  window.dispatchEvent(new CustomEvent(HISTORY_EVENT));
}
