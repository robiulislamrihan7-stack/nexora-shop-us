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
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "NEXORA GLOBAL | Trending Smart Gadgets & Everyday Tech Store",
  description:
    "Shop trending smart gadgets and viral everyday tech up to 50% OFF. Fast tracked 7-12 business days delivery across the USA, Canada, UK & Europe with 30-day money-back guarantee.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230F172A'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='900' font-size='62' fill='%23FBBF24'>N</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="Gl1qqNzd90Z7mFYxMldW78qFHTbhHDrbO_8ITXcRVBY"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F8FAFC] text-[#0F172A]`}
      >
        {children}
      </body>
    </html>
  );
}
