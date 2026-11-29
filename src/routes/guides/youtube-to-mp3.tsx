import { createFileRoute } from "@tanstack/react-router";

import { GuidePageView } from "@/components/GuidePageView";
import { GUIDE_PAGES, buildGuideHead } from "@/lib/guides";
import { localeFromMatches } from "@/lib/locale";

const CONTENT = GUIDE_PAGES.youtubeMp3;

export const Route = createFileRoute("/guides/youtube-to-mp3")({
  component: () => <GuidePageView content={CONTENT} />,
  head: ({ matches }) => buildGuideHead(CONTENT, localeFromMatches(matches)),
});
