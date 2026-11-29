import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { buildLegalPageHead } from "@/lib/legal-content";
import { localeFromMatches } from "@/lib/locale";

export const Route = createFileRoute("/dmca")({
  component: () => <LegalPage page="dmca" />,
  head: ({ matches }) => buildLegalPageHead("dmca", localeFromMatches(matches)),
});