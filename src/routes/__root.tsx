import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { LoadingScreen } from "../components/site/LoadingScreen";
import { SmoothScroll } from "../components/site/SmoothScroll";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 overflow-hidden">
      <div className="aurora-bg animate-aurora" />
      <div className="relative max-w-md text-center glass-strong p-10">
        <h1 className="text-7xl font-display font-semibold text-gradient-brand">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Signal lost</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for isn't in this region. Route back home.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center glass-strong p-8">
        <h1 className="text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try again or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary">Try again</button>
          <a href="/" className="btn-ghost">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0b1020" },
      { title: "VisiHost — Enterprise Cloud Infrastructure for Modern Developers" },
      { name: "description", content: "VisiHost delivers enterprise-grade Discord bot, Minecraft, Lavalink, VPS and dedicated hosting on a global 10 Gbps network with 99.99% uptime and DDoS protection." },
      { name: "author", content: "VisiHost" },
      { name: "keywords", content: "Discord bot hosting, Minecraft hosting, Lavalink hosting, VPS hosting, dedicated servers, cloud hosting, India VPS, DDoS protection" },
      { property: "og:site_name", content: "VisiHost" },
      { property: "og:title", content: "VisiHost — Enterprise Cloud Infrastructure" },
      { property: "og:description", content: "Deploy Discord bots, Minecraft, Lavalink, VPS and dedicated servers on a global 10 Gbps network." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@VisiHost" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "VisiHost",
          url: "/",
          logo: "/favicon.ico",
          sameAs: ["https://discord.gg/visihost", "https://twitter.com/visihost"],
          description: "Enterprise cloud infrastructure for modern developers.",
        }),
      },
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
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [loading, setLoading] = useState(true);

  // Only show loading screen once per session
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("vh-loaded")) setLoading(false);
  }, []);

  const handleDone = () => {
    if (typeof window !== "undefined") sessionStorage.setItem("vh-loaded", "1");
    setLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll />
      {loading && <LoadingScreen onDone={handleDone} />}
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
