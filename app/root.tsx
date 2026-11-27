import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { MDXProvider } from "@mdx-js/react";
import { mdxComponents } from "~/components/mdx";
import { Masthead } from "~/components/Masthead";
import { SiteFooter } from "~/components/SiteFooter";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@400;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=IBM+Plex+Mono:wght@400;600&display=swap",
  },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#020101" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip" href="#main">Skip to the paper</a>
        <MDXProvider components={mdxComponents}>{children}</MDXProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <Masthead />
      <main id="main" className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something's gone round the back.";
  let details = "An unexpected error occurred.";
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Not this gate." : "Error";
    details = error.status === 404 ? "There's nothing at this address. Try the archive." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
  }
  return (
    <>
      <Masthead />
      <main id="main" className="site-main wrap">
        <section className="sec">
          <h1 className="headline">{message}</h1>
          <p className="standfirst">{details}</p>
          <p><a className="btn" href="/dispatch/archive">Go to the archive</a></p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
