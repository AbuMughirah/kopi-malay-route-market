import { SiteFooter } from "@/components/site-footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useContext, useEffect, type ReactNode } from "react";
import { TrafficTracker } from "@/components/traffic-tracker";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/hooks/use-cart";
import { MarqueeBanner, SiteHeader } from "@/components/site-header";
import { WishlistProvider } from "@/hooks/use-wishlist";
import { CartDrawer } from "@/components/cart-drawer";
import { Button } from "@/components/ui/button";
import { I18nProvider, useI18n } from "@/hooks/use-i18n";
import { I18nContext } from "@/hooks/i18n-context";

function NotFoundComponent() {
  const i18n = useContext(I18nContext);
  return i18n ? <NotFoundContent /> : <I18nProvider><NotFoundContent /></I18nProvider>;
}

function NotFoundContent() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">{t("fallback.notFound")}</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">{t("fallback.home")}</Link>
      </div>
    </div>
  );
}

function ErrorComponent(props: ErrorComponentProps) {
  const i18n = useContext(I18nContext);
  return i18n ? <ErrorContent {...props} /> : <I18nProvider><ErrorContent {...props} /></I18nProvider>;
}

function ErrorContent({ error, reset }: ErrorComponentProps) {
  const { t } = useI18n();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">{t("fallback.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("fallback.body")}</p>
        <div className="mt-6 flex justify-center gap-2">
          <Button onClick={() => { router.invalidate(); reset(); }}>{t("fallback.retry")}</Button>
          <Button variant="outline" asChild><a href="/">{t("fallback.home")}</a></Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({ staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Kopi Malay — Route 1 Official Merchandise" },
      { name: "description", content: "Official Route 1 merchandise for riders and coffee lovers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { rel: "icon", href: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/favicon-192x192.png", sizes: "192x192" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
      <CartProvider>
      <WishlistProvider>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <MarqueeBanner />
          <main className="flex-1"><Outlet /></main>
          <SiteFooter />
        </div>
        <CartDrawer />
        <TrafficTracker />
        <Toaster position="top-center" richColors />
      </WishlistProvider>
      </CartProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}
