import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: {
    default: "Portfolio",
    template: "%s | Portfolio",
  },
  description: "Designer portfolio showcasing selected work, bio, and contact.",
  openGraph: {
    title: "Portfolio",
    description: "Designer portfolio showcasing selected work, bio, and contact.",
    url: "/",
    siteName: "Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio",
    description: "Designer portfolio showcasing selected work, bio, and contact.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-black/10 dark:border-white/10">
            <nav className="mx-auto max-w-5xl w-full px-4 py-3 flex items-center justify-between">
              <Link href="/" className="font-semibold tracking-tight">Portfolio</Link>
              <div className="flex items-center gap-6 text-sm">
                <Link href="/projects" className="hover:underline">Projects</Link>
                <Link href="/about" className="hover:underline">About</Link>
                <Link href="/contact" className="hover:underline">Contact</Link>
              </div>
            </nav>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-black/10 dark:border-white/10">
            <div className="mx-auto max-w-5xl w-full px-4 py-6 text-sm text-center opacity-80">
              © {new Date().getFullYear()} Your Name. All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
