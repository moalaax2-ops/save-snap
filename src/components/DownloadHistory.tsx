// قسم "آخر التحميلات": يقرأ من ذاكرة المتصفح ويعرض آخر 3 فيديوهات.
import { History, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { PlatformIcon } from "@/components/PlatformIcon";
import { clearHistory, HISTORY_EVENT, readHistory, type HistoryItem } from "@/lib/history";
import { platformLabel, useLocale } from "@/lib/i18n";
import { PLATFORM_META } from "@/lib/platforms";

export function DownloadHistory() {
  const { locale, copy } = useLocale();
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(readHistory());
    sync();
    window.addEventListener(HISTORY_EVENT, sync);
    return () => window.removeEventListener(HISTORY_EVENT, sync);
  }, []);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="history-title" className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2
          id="history-title"
          className="flex items-center gap-2 font-heading text-xl font-extrabold text-foreground"
        >
          <History className="h-5 w-5 text-primary" aria-hidden="true" />
          {copy.history.title}
        </h2>
        <button
          type="button"
          onClick={() => {
            clearHistory();
            setItems([]);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {copy.history.clear}
        </button>
      </div>

      <ul className="grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.sourceUrl}
            className="overflow-hidden rounded-xl border border-border bg-card/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {item.thumbnail ? (
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                decoding="async"
                width={320}
                height={180}
                className="h-28 w-full object-cover"
              />
            ) : (
              <div className="flex h-28 w-full items-center justify-center bg-muted">
                <PlatformIcon platform={item.platform} className="h-7 w-7 text-muted-foreground" />
              </div>
            )}
            <div className="p-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${PLATFORM_META[item.platform].badgeClass}`}
              >
                <PlatformIcon platform={item.platform} className="h-3 w-3" />
                {platformLabel(item.platform, locale)}
              </span>
              <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-foreground">{item.title}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        {copy.history.note}
      </p>
    </section>
  );
}
