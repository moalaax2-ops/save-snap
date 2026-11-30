import { createFileRoute } from "@tanstack/react-router";

import { GuidePageView } from "@/components/GuidePageView";
import { GUIDE_PAGES, buildGuideHead } from "@/lib/guides";
import { localeFromMatches } from "@/lib/locale";

const CONTENT = GUIDE_PAGES.facebook;

export const Route = createFileRoute("/guides/download-facebook-videos")({
  component: () => <GuidePageView content={CONTENT} />,
  head: ({ matches }) => buildGuideHead(CONTENT, localeFromMatches(matches)),
});
