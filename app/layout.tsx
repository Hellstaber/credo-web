import type { Metadata } from "next";
// Fallback for Georgian text when a Georgian-capable Helvetica Neue isn't installed.
// Self-hosted (not next/font/google) so the build never depends on Google Fonts.
import "./noto-sans-georgian.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "კრედო ბანკი",
  description: "კრედო ბანკი",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Browser extensions (e.g. Grammarly) add attributes to <html>/<body> before hydration;
    // this only silences attribute mismatches on these two tags, not their children.
    <html lang="ka" suppressHydrationWarning>
      <head>
        {/* The Georgian subset is on every page, as next/font preloaded it before */}
        <link rel="preload" href="/fonts/noto-sans-georgian/georgian.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
