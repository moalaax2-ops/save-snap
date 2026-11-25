// صفحة أداة يوتيوب المستقلة (لتحسين الظهور في نتائج البحث).
import { createFileRoute } from "@tanstack/react-router";

import { PlatformPageView } from "@/components/PlatformPageView";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { buildPlatformHead } from "@/lib/platform-head";
import { localeFromMatches } from "@/lib/locale";

const CONTENT = PLATFORM_PAGES.youtube;

export const Route = createFileRoute("/youtube")({
  component: () => <PlatformPageView platform="youtube" content={CONTENT} />,
  head: ({ matches }) => buildPlatformHead(CONTENT, localeFromMatches(matches)),
});
