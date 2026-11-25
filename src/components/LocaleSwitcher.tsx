import { Check, Languages, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocale } from "@/lib/i18n";

export function LocaleSwitcher() {
  const { locale, copy, setManualLocale, resetAutomaticLocale } = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={copy.language.change}
          className="h-10 gap-1.5 px-3"
        >
          <Languages className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "ar" ? "AR" : "EN"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" dir={locale === "ar" ? "rtl" : "ltr"} className="min-w-60">
        <DropdownMenuLabel>{copy.language.menu}</DropdownMenuLabel>
        <DropdownMenuItem onSelect={resetAutomaticLocale}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{copy.language.automatic}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => setManualLocale("ar")}>
          {locale === "ar" ? <Check className="h-4 w-4" aria-hidden="true" /> : <span className="h-4 w-4" />}
          <span>{copy.language.arabic}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setManualLocale("en")}>
          {locale === "en" ? <Check className="h-4 w-4" aria-hidden="true" /> : <span className="h-4 w-4" />}
          <span>{copy.language.english}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}