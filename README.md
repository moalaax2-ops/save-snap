# Save Snap

Build a complete, high-performance single-page Universal Social Media Video Downloader (SnapSave/VideoMate style) with full Arabic RTL support and a serverless backend.

CORE FUNCTIONALITY:
- Single smart input box that auto-detects the platform from the pasted URL (YouTube, Facebook, Instagram, TikTok) with platform badge/icon feedback.
- Support: YouTube (HD video + MP3 audio extraction), Facebook (Reels & videos), Instagram (Reels, Stories, Posts), TikTok (strictly no-watermark video).
- On submit, call a backend edge function that processes the URL and returns clean JSON: { thumbnail, title, platform, download_links: [{ quality, format, url }] }. Use a working extraction approach (e.g., yt-dlp-compatible public API endpoints or scraping logic per platform) — no fake placeholder logic for detecting/parsing URLs, platform detection, error handling, or response shape. If a specific platform requires a third-party extraction API, structure the edge function so the extraction call is real, modular, and configurable via a secret (e.g., RAPIDAPI_KEY style), with per-platform handler modules and clear Arabic comments on where to plug keys.
- Show a sleek video preview card before generating download links: thumbnail, title, platform icon.
- Distinct, brand-colored download buttons per format (e.g., red for YouTube MP4, blue for Facebook, gradient for Instagram, black for TikTok) with icons — never fake buttons. Copy-to-clipboard fallback for links that can't be direct-downloaded due to CORS/headers.
- Toast notifications for all states: invalid URL, unsupported platform, network error, success.

UI/UX (Tailwind CSS + vanilla-feel React SPA):
- Clean, modern, ultra-fast single page. Arabic-first RTL layout with elegant Arabic fonts (Cairo and/or Almarai from Google Fonts), lang="ar" dir="rtl".
- Fully functional dark/light mode toggle saving preference in localStorage, respecting prefers-color-scheme on first visit.
- Smooth animations and hover effects via Tailwind transitions.
- Semantic HTML: proper H1/H2 hierarchy, main, section, header, footer.
- Mobile-first responsive design.

SMART MONETIZATION (UX-friendly, non-intrusive):
- Top leaderboard ad slot directly under the navbar (styled placeholder ad container with clear integration point comments for AdSense).
- Native/in-article ad slot between the input box and FAQ section.
- NO fake download buttons anywhere that confuse users; ads visually distinct from CTAs.
- Smart pop-under trigger: a single background pop-under ad fires ONLY when the user clicks an actual download button (implement as a window.open on the click handler, one-time per session tracked in localStorage/sessionStorage).

SEO (crucial):
- Lightning-fast: minimal JS, lazy-load preview images, preconnect hints, inline critical styles.
- SEO-optimized Arabic meta title and description targeting keywords: "تحميل ريلز انستجرام", "تنزيل فيديو تيك توك بدون علامة", "تحميل من يوتيوب وفيسبوك". Also set og: and twitter: meta tags.
- Robust FAQ section at the bottom with 6-8 real Arabic Q&As (about downloading reels, TikTok no-watermark, YouTube MP3, legality/privacy, supported platforms) coded with FAQPage JSON-LD schema markup for rich snippets.
- Add robots-friendly structure and canonical link placeholder.

CODE QUALITY:
- Modular, well-commented in Arabic throughout (frontend components and backend functions).
- Enable Lovable Cloud for the edge function backend. Ready to deploy/publish.
- After building, do a quick self-check that the page renders correctly in RTL, dark mode persists, and the input flow + toasts work end to end.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/acfe06b5-b17a-4013-bef7-b7b56934fbe5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
