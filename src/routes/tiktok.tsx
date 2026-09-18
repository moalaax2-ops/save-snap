// صفحة أداة تيك توك المستقلة.
import { createFileRoute } from "@tanstack/react-router";

import { PlatformPageView } from "@/components/PlatformPageView";
import { PLATFORM_PAGES } from "@/lib/platform-pages";
import { buildPlatformHead } from "@/lib/platform-head";

const CONTENT = PLATFORM_PAGES.tiktok;

export const Route = createFileRoute("/tiktok")({
  component: () => <PlatformPageView platform="tiktok" content={CONTENT} />,
  head: () => buildPlatformHead(CONTENT),
});
