"use client";

import React, { useEffect, useState } from "react";

const SHEET_ID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";

interface Product {
  name: string;
  price: string;
  image: string;
  buy_link: string;
}

function parseCSV(text: string, fallbackImg: string, fallbackBuy: string): Product[] {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  return lines
    .slice(1)
    .map((line) => {
      const cols = line
        .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
        .map((c) => c.replace(/^"|"$/g, "").trim());
      const rawPrice = cols[1] || "";
      const formattedPrice = rawPrice
        ? rawPrice.startsWith("$")
          ? rawPrice
          : `$${rawPrice}`
        : "$39.99";
      return {
        name: cols[0] || "",
        price: formattedPrice,
        image: cols[2] && cols[2].startsWith("http") ? cols[2] : fallbackImg,
        buy_link:
          cols[3] && cols[3].startsWith("http") ? cols[3] : fallbackBuy,
      };
    })
    .filter((p) => p.name.length > 0 && p.name.toLowerCase() !== "name");
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const csvUrl =
      atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") +
      SHEET_ID +
      "/gviz/tq?tqx=out:csv";
    const defaultBuy = atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==");
    const defaultImg = atob(
      "aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA="
    );

    fetch(csvUrl)
      .then((res) => res.text())
      .then((csv) => {
        setProducts(parseCSV(csv, defaultImg, defaultBuy));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white font-sans antialiased selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />
      </div>

      <div className="relative z-20 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white text-center text-xs sm:text-sm font-bold py-2.5 px-4 tracking-wide shadow-md">
        🇺🇸 FREE EXPRESS US SHIPPING ON ALL ORDERS TODAY • 30-DAY MONEY-BACK GUARANTEE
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

          <a
            href="#products"
            className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full transition shadow-lg shadow-cyan-500/25"
          >
            Shop Now →
          </a>
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-300 text-xs font-semibold mb-7">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          AI-CURATED US SMART HOME &amp; TECH STORE
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] max-w-4xl mx-auto mb-6">
          Transform Your Room Into A{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Next-Gen Smart Studio
          </span>
        </h1>

        <p className="text-slate-300/90 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Viral smart gadgets updated daily at unbeatable US prices. Fast tracked delivery and effortless 1-click checkout.
        </p>

        <a
          href="#products"
          className="inline-block px-9 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:opacity-95 text-slate-950 font-black text-base shadow-2xl shadow-cyan-500/30 transition"
        >
          Explore Live Catalog ⚡
        </a>
      </section>

      <section id="products" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-cyan-400 text-xs font-extrabold uppercase tracking-widest">
              LIVE AI INVENTORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-1">
              Trending Smart Gadgets
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-4 py-2 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Auto-Synced • Ships Across All 50 US States
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-cyan-300 font-bold animate-pulse">
            Loading live trending gadgets from US warehouse...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white/[0.03] border border-white/10 rounded-3xl p-8">
            <p className="text-lg font-bold text-white mb-2">
              New Viral Gadgets Dropping Tonight!
            </p>
            <p className="text-sm text-slate-400">
              Our AI catalog is syncing the latest trending US gadgets. Check back shortly.
            </p>
          </div>
        ) : (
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
                    <span className="absolute top-3.5 left-3.5 bg-slate-950/80 backdrop-blur-md text-cyan-300 text-[10px] font-extrabold px-3 py-1 rounded-full border border-cyan-400/30">
                      ⚡ USA EXPRESS
                    </span>
                  </div>

                  <div className="p-6 pb-3">
                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2">
                      Plug &amp; play setup • Free US tracked shipping included.
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-3">
                  <div className="text-2xl font-black text-white mb-4">
                    {item.price}
                  </div>
                  <a
                    href={item.buy_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-sm tracking-wide shadow-lg shadow-cyan-500/20 transition"
                  >
                    Buy Now →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="relative z-10 border-t border-white/10 mt-16 py-10 px-4 text-center text-xs text-slate-400">
        <p className="font-extrabold text-white text-sm mb-1">
          NEXORA USA — Next-Gen Smart Home &amp; Tech
        </p>
        <p>© {new Date().getFullYear()} Nexora Shop US. All rights reserved.</p>
      </footer>
    </div>
  );
}
