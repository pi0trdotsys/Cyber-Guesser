import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import { useLang } from "../lib/i18n";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  const { t } = useLang();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.notFound}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFoundText}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Cyber-Guesser // Decode the Code" },
      {
        name: "description",
        content:
          "A cyberpunk code-guessing quiz. Read snippets, predict their output, level up your dev intuition.",
      },
      { property: "og:title", content: "Cyber-Guesser // Decode the Code" },
      {
        property: "og:description",
        content:
          "A cyberpunk code-guessing quiz. Read snippets, predict their output, level up your dev intuition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Cyber-Guesser // Decode the Code" },
      {
        name: "twitter:description",
        content:
          "A cyberpunk code-guessing quiz. Read snippets, predict their output, level up your dev intuition.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2ec1c65d-c709-4860-bb4d-909a263cbe2d/id-preview-b0ca527d--4e842f56-dd40-4cbb-bb35-f23b1f691b3d.lovable.app-1780262140767.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2ec1c65d-c709-4860-bb4d-909a263cbe2d/id-preview-b0ca527d--4e842f56-dd40-4cbb-bb35-f23b1f691b3d.lovable.app-1780262140767.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
  return <Outlet />;
}
