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
  metadataBase: new URL("https://vercel.app"),
  title: {
    default: "NEXORA GLOBAL | Trending Smart Gadgets & Everyday Tech Store",
    template: "%s | NEXORA GLOBAL",
  },
  description:
    "Shop trending smart gadgets and viral everyday tech up to 50% OFF. Fast tracked delivery across the USA, Canada & Europe with 30-day money-back guarantee.",
  keywords: [
    "NEXORA GLOBAL",
    "nexora shop us",
    "trending smart gadgets",
    "viral tech gadgets 2026",
    "USA online gadget store",
    "smart home gadgets",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230F172A'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='900' font-size='62' fill='%2338BDF8'>N</text></svg>",
    apple:
      "data:image/svg+xml,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230F172A'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-weight='900' font-size='62' fill='%2338BDF8'>N</text></svg>",
  },
  openGraph: {
    title: "NEXORA GLOBAL | Smart Gadgets Up To 50% Off",
    description:
      "Discover viral smart gadgets with fast tracked delivery across USA, Canada & Europe.",
    url: "https://vercel.app",
    siteName: "NEXORA GLOBAL",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA GLOBAL | Smart Gadgets Up To 50% Off",
    description:
      "Viral smart gadgets up to 50% OFF with fast USA, Canada & Europe shipping.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storeSchema = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: "NEXORA GLOBAL",
    url: "https://vercel.app",
    description:
      "Trending smart gadgets and innovative tech accessories up to 50% OFF.",
    areaServed: ["US", "CA", "GB", "EU"],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F8FAFC] text-[#0F172A] selection:bg-indigo-600 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
