import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dossii Cafe — Where Every Cup Tells a Story" },
      {
        name: "description",
        content:
          "Premium neighborhood coffee shop offering ethically sourced specialty coffee, artisanal pastries, and a warm community-focused space.",
      },
      { name: "theme-color", content: "#2C1810" },
      { property: "og:title", content: "Dossii Cafe — Premium Coffee Experience" },
      {
        property: "og:description",
        content:
          "Where Every Cup Tells a Story. Specialty coffee, artisanal pastries, and community warmth.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#FFF8F0] text-[#2C1810] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
