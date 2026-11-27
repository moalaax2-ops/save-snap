import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScriptOnce,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { LocaleProvider, useLocale } from "@/lib/i18n";
import { getVisitorLocale } from "@/lib/locale.functions";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getVisitorLocale(),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "-26HON80qBnPI6mK7W1BfLzTyKtJIZX1EzIPmlgO1hg" },
      // حماية: عدم تسريب الروابط الكاملة للمواقع الخارجية.
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      { property: "og:site_name", content: "سناب سيف" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      // تحميل الخطوط العربية (Cairo للعناوين و Almarai للنصوص) مع تلميحات الاتصال المسبق.
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@600;800&family=Almarai:wght@400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// سكربت مبكر يضبط المظهر واللغة المحفوظة قبل ظهور الصفحة.
const THEME_SCRIPT = `try{var t=localStorage.getItem('sv-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}var cookies=document.cookie.split('; ');var a=cookies.find(function(x){return x.indexOf('sv-locale=')===0});var b=cookies.find(function(x){return x.indexOf('sv-auto-locale=')===0});var l=a?a.substring(a.indexOf('=')+1):b?b.substring(b.indexOf('=')+1):localStorage.getItem('sv-locale');if(l!=='ar'&&l!=='en')l=(navigator.language||'en').toLowerCase().startsWith('ar')?'ar':'en';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr'}catch(e){}`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ScriptOnce>{THEME_SCRIPT}</ScriptOnce>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const visitorLocale = Route.useLoaderData();

  // تحميل إعلانات Monetag (Multitag) بعد اكتمال تحميل الصفحة حتى لا تبطئ الموقع أو تؤثر على السيو.
  useEffect(() => {
    if (document.querySelector('script[data-zone="12011947"]')) return;
    const load = () => {
      const s = document.createElement("script");
      s.dataset["zone"] = "12011947";
      s.src = "https://al5sm.com/tag.min.js";
      s.async = true;
      document.body.appendChild(s);
    };
    const t = window.setTimeout(load, 2500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider initialLocale={visitorLocale}>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <LocalizedToaster />
      </LocaleProvider>
    </QueryClientProvider>
  );
}

function LocalizedToaster() {
  const { locale } = useLocale();
  return <Toaster position="top-center" dir={locale === "ar" ? "rtl" : "ltr"} richColors closeButton />;
}
