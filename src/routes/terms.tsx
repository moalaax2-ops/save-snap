import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { buildLegalPageHead } from "@/lib/legal-content";
import { localeFromMatches } from "@/lib/locale";

export const Route = createFileRoute("/terms")({
  component: () => <LegalPage page="terms" />,
  head: ({ matches }) => buildLegalPageHead("terms", localeFromMatches(matches)),
});