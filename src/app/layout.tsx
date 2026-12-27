import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/data/site";
import { AppShell } from "@/components/AppShell";
import "./globals.css";
import "./simple.css";

const display = Inter({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  metadataBase: new URL(siteConfig.url),
  openGraph: { images: [{ url: "/social/portfolio.png", width: 1200, height: 630 }],
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: { images: ["/social/portfolio.png"],
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("portfolio-theme") === "light") {
              document.documentElement.className = "light";
              document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#fafaf9");
            }
          } catch {}
        ` }} />
      </head>
      <body className={[display.variable, mono.variable, "font-sans", "antialiased", "bg-bg", "text-fg"].join(" ")}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
