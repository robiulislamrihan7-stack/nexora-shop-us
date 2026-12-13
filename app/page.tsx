"use client";

import React, { useEffect, useState } from "react";

const SHEET_CSV_URL =
  "https://google.com";
const DEFAULT_BUY_URL = "https://gumroad.com";
const DEFAULT_IMAGE =
  "https://unsplash.com";

interface Product {
  name: string;
  price: string;
  image: string;
  buy_link: string;
}

const FALLBACK_PRODUCTS: Product[] = [
  {
    name: "Smart LED Ambient Light Bar",
    price: "$50.00",
    image:
      "https://unsplash.com",
    buy_link: DEFAULT_BUY_URL,
  },
  {
    name: "Portable 4K Mini Cinema Projector",
    price: "$50.00",
    image:
      "https://unsplash.com",
    buy_link: DEFAULT_BUY_URL,
  },
  {
    name: "3-in-1 Magnetic Wireless Station",
    price: "$50.00",
    image:
      "https://unsplash.com",
    buy_link: DEFAULT_BUY_URL,
  },
  {
    name: "Aura Sunset Projection Lamp",
    price: "$50.00",
    image:
      "https://unsplash.com",
    buy_link: DEFAULT_BUY_URL,
  },
];

function parseCSV(text: string): Product[] {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  return lines
    .slice(1)
    .map((line) => {
      const cols = line
        .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
        .map((c) => c.replace(/^"|"$/g, "").trim());
      return {
        name: cols[0] || "",
        price: cols[1] || "$50.00",
        image: cols[2] && cols[2].startsWith("http") ? cols[2] : DEFAULT_IMAGE,
        buy_link:
          cols[3] && cols[3].startsWith("http") ? cols[3] : DEFAULT_BUY_URL,
      };
    })
    .filter((p) => p.name.length > 0 && p.name.toLowerCase() !== "name");
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((res) => res.text())
      .then((csv) => {
        const parsed = parseCSV(csv);
        if (parsed.length > 0) setProducts(parsed);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white font-sans antialiased selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />
      </div>

      <div className="relative z-20 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white text-center text-xs sm:text-sm font-bold py-2.5 px-4 tracking-wide shadow-md">
        🇺🇸 HOLIDAY FLASH SALE: FREE EXPRESS US SHIPPING + 30-DAY MONEY-BACK GUARANTEE
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#050816]/75 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg shadow-cyan-500/30">
              N
            </div>
            <div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                NEXORA
              </span>
              <span className="ml-1.5 px-2 py-0.5 text-[10px] font-extrabold rounded-md bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                USA
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#products" className="hover:text-cyan-400 transition">
              Trending Catalog
            </a>
            <a href="#features" className="hover:text-cyan-400 transition">
              Why Nexora
            </a>
            <a href="#reviews" className="hover:text-cyan-400 transition">
              US Reviews
            </a>
            <a href="#faq" className="hover:text-cyan-400 transition">
              FAQ
            </a>
          </nav>

          <a
            href="#products"
            className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full transition shadow-lg shadow-cyan-500/25"
          >
            Shop Now →
          </a>
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-300 text-xs font-semibold mb-7">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          RATED 4.9/5 BY 12,000+ US SMART HOME CUSTOMERS
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] max-w-4xl mx-auto mb-6">
          Transform Your Room Into A{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Next-Gen Smart Studio
          </span>
        </h1>

        <p className="text-slate-300/90 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Curated viral gadgets engineered for modern American setups. Instant visual upgrades, fast US tracked delivery, and effortless 1-click checkout.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#products"
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:opacity-95 text-slate-950 font-black text-base shadow-2xl shadow-cyan-500/30 transition transform hover:-translate-y-0.5"
          >
            Explore Viral Gadgets ⚡
          </a>
          <a
            href="#reviews"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-md text-white font-semibold text-base transition"
          >
            Read Verified US Reviews
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span>🔒 256-Bit SSL Encrypted</span>
          <span>💳 Visa • Mastercard • Amex • Apple Pay</span>
          <span>📦 Fast US Tracked Delivery</span>
        </div>
      </section>

      <section id="products" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-cyan-400 text-xs font-extrabold uppercase tracking-widest">
              LIVE INVENTORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-1">
              Trending Smart Gadgets
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-4 py-2 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            In Stock • Ships Across All 50 US States
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-cyan-400/60 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-2xl"
            >
              <div>
                <div className="relative h-60 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-60" />
                  <span className="absolute top-3.5 left-3.5 bg-slate-950/80 backdrop-blur-md text-cyan-300 text-[10px] font-extrabold px-3 py-1 rounded-full border border-cyan-400/30">
                    ⚡ USA EXPRESS
                  </span>
                  <span className="absolute bottom-3 left-3.5 text-xs font-bold text-amber-300">
                    ★★★★★ <span className="text-white/80 font-normal">(4.9)</span>
                  </span>
                </div>

                <div className="p-6 pb-3">
                  <h3 className="text-lg font-extrabold text-white leading-snug group-hover:text-cyan-300 transition">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2">
                    Plug &amp; play setup • Free US tracked shipping included.
                  </p>
                </div>
              </div>

              <div className="p-6 pt-3">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-2xl font-black text-white">{item.price}</span>
                    <span className="ml-2 text-xs text-slate-500 line-through">$89.99</span>

