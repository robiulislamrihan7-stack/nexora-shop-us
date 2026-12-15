import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "NEXORA GLOBAL | Trending Smart Gadgets & Tech Store",
    template: "%s | NEXORA GLOBAL",
  },
  description:
    "Discover viral smart gadgets and innovative tech accessories up to 50% OFF. Fast & reliable shipping across the USA, Canada & Europe with 30-day money-back protection.",
  keywords: [
    "smart gadgets",
    "trending tech",
    "USA gadget store",
    "NEXORA GLOBAL",
    "viral gadgets 2026",
  ],
  openGraph: {
    title: "NEXORA GLOBAL | Smart Gadgets Up To 50% Off",
    description:
      "Shop top-rated smart gadgets with fast USA, Canada & Europe delivery.",
    url: "https://vercel.app",
    siteName: "NEXORA GLOBAL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#090d16] text-white selection:bg-cyan-500 selection:text-slate-950`}
      >
        {children}
      </body>
    </html>
  );
}
