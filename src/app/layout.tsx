import type { Metadata, Viewport } from "next";
import "./globals.css";

/*
 * TODO (production): migrate to next/font/google for self-hosted fonts:
 *
 *   import { Inter, Dancing_Script } from "next/font/google";
 *   const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
 *   const dancingScript = Dancing_Script({ subsets: ["latin"], display: "swap",
 *     variable: "--font-dancing", weight: ["400","500","600","700"] });
 *
 * Then add `${inter.variable} ${dancingScript.variable}` to <html className>
 * and update tokens.css: --font-family: var(--font-inter), …
 * This requires network access at build time (unavailable in current CI env).
 */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Livia — Assurance Santé pour Physiothérapeutes",
    template: "%s | Livia",
  },
  description:
    "Configurez et signez votre contrat d'assurance santé en quelques minutes. Offres sur-mesure pour les kinésithérapeutes et professionnels de santé.",
  metadataBase: new URL("https://livia.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Livia",
    title: "Livia — Assurance Santé pour Physiothérapeutes",
    description:
      "Configurez et signez votre contrat d'assurance santé en quelques minutes.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Livia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Livia — Assurance Santé",
    description:
      "Configurez votre contrat santé rapidement. Offres sur-mesure pour les TNS.",
    images: ["/og-image.png"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Livia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(_) { /* localStorage may be unavailable (SSR / privacy mode) */ }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-surface font-sans">{children}</body>
    </html>
  );
}
