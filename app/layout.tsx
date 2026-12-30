import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteMetadata } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ParticleExperience from "@/components/hero/particles/ParticleExperience";

const hanken = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  weight: "400 700",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={hanken.className}
      >
        <noscript><style>{'[data-seo-reveal] { opacity: 1 !important; transform: none !important; }'}</style></noscript>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-background focus:p-3 focus:text-foreground">Skip to main content</a>
        <ThemeProvider attribute="class">
          <SmoothScrollProvider>
            <ParticleExperience>{children}</ParticleExperience>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
