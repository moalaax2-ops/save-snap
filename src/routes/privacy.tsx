import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { buildLegalPageHead } from "@/lib/legal-content";
import { localeFromMatches } from "@/lib/locale";

export const Route = createFileRoute("/privacy")({
  component: () => <LegalPage page="privacy" />,
  head: ({ matches }) => buildLegalPageHead("privacy", localeFromMatches(matches)),
});