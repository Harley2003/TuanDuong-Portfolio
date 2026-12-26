import type React from "react";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, ThemeWrapper } from "@/components/theme";
import Script from "next/script";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Harley — Frontend & Full-Stack Developer",
  description:
    "Frontend-focused Full-Stack Developer crafting crisp, accessible, and fast web interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "frontend developer",
    "full stack developer",
    "software engineer",
    "react",
    "nextjs",
    "typescript",
    "tailwindcss",
    "portfolio",
  ],
  authors: [{ name: "Harley" }],
  openGraph: {
    title: "Harley — Frontend & Full-Stack Developer",
    description:
      "Frontend-focused Full-Stack Developer crafting crisp, accessible, and fast web interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/15 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={false}
          storageKey="portfolio-theme"
        >
          <ThemeWrapper>
            {children}
            {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID && (
              <>
                <Script
                  strategy="afterInteractive"
                  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}`}
                />
                <Script id="google-analytics" strategy="afterInteractive">
                  {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}', {
                      page_path: window.location.pathname,
                    });
                  `}
                </Script>
              </>
            )}
          </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
