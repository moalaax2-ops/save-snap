import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { buildLegalPageHead } from "@/lib/legal-content";
import { localeFromMatches } from "@/lib/locale";

export const Route = createFileRoute("/contact")({
  component: () => <LegalPage page="contact" />,
  head: ({ matches }) => buildLegalPageHead("contact", localeFromMatches(matches)),
});