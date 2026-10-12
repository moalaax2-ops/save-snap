// مساحة إعلانية: حاوية واضحة أنها إعلان، مفصولة بصرياً عن أزرار التحميل.
// نقطة دمج AdSense: استبدل محتوى <div> الداخلي بكود الوحدة الإعلانية، مثال:
// <ins className="adsbygoogle" data-ad-client="ca-pub-XXXX" data-ad-slot="YYYY" />
// ثم نفّذ (adsbygoogle = window.adsbygoogle || []).push({}) داخل useEffect.

type AdSlotProps = {
  /** leaderboard = الإعلان العلوي، native = الإعلان بين الأقسام */
  variant: "leaderboard" | "native";
};

// الإعلانات تُدار الآن تلقائياً عبر Monetag Multitag، لذلك نُخفي المربعات الفارغة.
export function AdSlot(_props: AdSlotProps) {
  return null;
}

export function AdSlotPlaceholder({ variant }: AdSlotProps) {
  const height = variant === "leaderboard" ? "min-h-[90px]" : "min-h-[120px]";
  return (
    <aside
      aria-label="مساحة إعلانية"
      className={`mx-auto w-full max-w-5xl px-4 ${variant === "leaderboard" ? "pt-4" : "py-8"}`}
    >
      <div
        className={`flex ${height} w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 p-4 text-center`}
      >
        <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
          إعلان
        </span>
        <span className="mt-1 text-xs text-muted-foreground/80">
          {variant === "leaderboard" ? "مساحة إعلانية علوية" : "مساحة إعلانية داخل المحتوى"}
        </span>
      </div>
    </aside>
  );
}
