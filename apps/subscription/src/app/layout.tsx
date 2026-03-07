import type { Metadata, Viewport } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dancing",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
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
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${dancingScript.variable}`}>
      <head>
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
