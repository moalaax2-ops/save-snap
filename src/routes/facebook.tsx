// صفحة أداة فيسبوك المستقلة.
import { createFileRoute } from "@tanstack/react-router";

import { PlatformPageView } from "@/components/PlatformPageView";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { buildPlatformHead } from "@/lib/platform-head";
import { localeFromMatches } from "@/lib/locale";

const CONTENT = PLATFORM_PAGES.facebook;

export const Route = createFileRoute("/facebook")({
  component: () => <PlatformPageView platform="facebook" content={CONTENT} />,
  head: ({ matches }) => buildPlatformHead(CONTENT, localeFromMatches(matches)),
});
