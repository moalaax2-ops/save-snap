// أيقونات المنصات (من lucide مع بديل لتيك توك عبر مسار SVG بسيط).
import { Facebook, Instagram, Music2, Youtube } from "lucide-react";

import type { Platform } from "@/lib/platforms";

const ICONS = {
  youtube: Youtube,
  facebook: Facebook,
  instagram: Instagram,
  tiktok: Music2,
} as const;

export function PlatformIcon({
  platform,
  className = "h-5 w-5",
}: {
  platform: Platform;
  className?: string;
}) {
  const Icon = ICONS[platform];
  return <Icon className={className} aria-hidden="true" />;
}
