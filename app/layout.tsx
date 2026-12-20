import type { Metadata } from "next";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";
import "./studio-sections.css";
import "./nexnid-pages.css";
import "./inner-pages.css";
import { company } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Nexnid | Interior Design in Mumbai", template: "%s | Nexnid" },
  description: company.description,
  icons: { icon: company.favicon, shortcut: "/nexnid/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content="base-uri 'none'; object-src 'none'; form-action https://nexnid.com/form-handler.php https://nexnid.com/form-handler-career.php https://nexnid.com/form-handler-estimate.php https://nexnid.com/form-handler-estimate-kitchen.php" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
          const classes = document.documentElement.classList;
          classes.add('motion-preflight');
          if (!location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') classes.add('motion-boot');
          setTimeout(() => classes.remove('motion-preflight', 'motion-boot'), 8000);
        })();` }} />
      </head>
      <body>
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <defs>
            <filter id="photo-detail" colorInterpolationFilters="sRGB">
              <feConvolveMatrix order="3" kernelMatrix="0 -.08 0 -.08 1.32 -.08 0 -.08 0" edgeMode="duplicate" preserveAlpha="true" />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
