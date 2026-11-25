// زر تبديل الوضع الليلي/النهاري — يحفظ الاختيار في المتصفح (localStorage).
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { useLocale } from "@/lib/i18n";

export const THEME_KEY = "sv-theme";

export function ThemeToggle() {
  const { copy } = useLocale();
  const [isDark, setIsDark] = useState(false);

  // نقرأ الحالة بعد التحميل فقط لتجنب اختلاف العرض بين الخادم والمتصفح.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      // تجاهل: بعض المتصفحات تمنع التخزين في وضع التصفح الخاص.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? copy.theme.light : copy.theme.dark}
      title={isDark ? copy.theme.light : copy.theme.dark}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:scale-105 hover:bg-accent"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
