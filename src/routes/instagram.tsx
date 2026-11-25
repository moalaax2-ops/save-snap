// صفحة أداة إنستجرام المستقلة.
import { createFileRoute } from "@tanstack/react-router";

import { PlatformPageView } from "@/components/PlatformPageView";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { buildPlatformHead } from "@/lib/platform-head";
import { localeFromMatches } from "@/lib/locale";

const CONTENT = PLATFORM_PAGES.instagram;

export const Route = createFileRoute("/instagram")({
  component: () => <PlatformPageView platform="instagram" content={CONTENT} />,
  head: ({ matches }) => buildPlatformHead(CONTENT, localeFromMatches(matches)),
});
