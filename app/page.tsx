"use client";

import React, { useEffect, useState } from "react";

const SHEET_ID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

interface Product {
  id: string;
  name: string;
  salePrice: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  video: string;
  description: string;
}

interface CartItem {
  product: Product;
  qty: number;
}

const ALLOWED_COUNTRIES = [
  "United States (USA)",
  "Canada",
  "United Kingdom (Europe)",
  "Germany (Europe)",
  "France (Europe)",
  "Italy (Europe)",
  "Spain (Europe)",
  "Netherlands (Europe)",
  "Sweden (Europe)",
  "Switzerland (Europe)",
];

function parseCSV(text: string, fallbackImg: string): Product[] {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  return lines
    .slice(1)
    .map((line, index) => {
      const cols = line
        .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
        .map((c) => c.replace(/^"|"$/g, "").trim());

      const rawNum = parseFloat((cols[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99;
      const salePrice = Number(rawNum.toFixed(2));
      const originalPrice = Number((salePrice * 2).toFixed(2));
      const discountPercent = Math.round(((originalPrice - salePrice) / originalPrice) * 100);

      const mediaUrl = cols[2] && cols[2].startsWith("http") ? cols[2] : fallbackImg;
      const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(mediaUrl);

      return {
        id: `prod-${index}`,
        name: cols[0] || "",
        salePrice,
        originalPrice,
        discountPercent,
        image: isVideo ? fallbackImg : mediaUrl,
        video: isVideo ? mediaUrl : "",
        description:
          cols[4] ||
          "Engineered for modern homes in USA, Canada & Europe. Plug-and-play setup, durable build quality, and 30-day easy return warranty.",
      };
    })
    .filter((p) => p.name.length > 0 && p.name.toLowerCase() !== "name");
}

function PaymentBadges() {
  const badges = ["VISA", "Mastercard", "Maestro", "JCB", "AMEX", "Diners", "DISCOVER", "Klarna."];
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
      {badges.map((b) => (
        <span
          key={b}
          className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-[9px] font-black tracking-wider text-slate-200"
        >
          {b}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [returnOpen, setReturnOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState(ALLOWED_COUNTRIES[0]);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");

  const [returnEmail, setReturnEmail] = useState("");
  const [returnProduct, setReturnProduct] = useState("");
  const [returnReason, setReturnReason] = useState("Changed my mind");
  const [returnDone, setReturnDone] = useState(false);

  useEffect(() => {
    const csvUrl =
      atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") +
      SHEET_ID +
      "/gviz/tq?tqx=out:csv";
    const defaultImg = atob(
      "aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA="
    );

    fetch(csvUrl)
      .then((res) => res.text())
      .then((csv) => {
        setProducts(parseCSV(csv, defaultImg));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addToCart = (product: Product, openNow = false) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      if (found) {
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product, qty: 1 }];
    });
    if (openNow) setCheckoutOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = Number(cart.reduce((s, i) => s + i.product.salePrice * i.qty, 0).toFixed(2));

  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !address || !city || !postalCode || !phone) {
      setFormError("Please complete all delivery details to prevent fake orders.");
      return;
    }
    setFormError("");
    const baseBuy = atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==");
    window.open(
      `${baseBuy}?price=${subtotal}&wanted=true&email=${encodeURIComponent(email)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white font-sans antialiased">
      <div className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white text-center text-xs sm:text-sm font-bold py-2.5 px-4">
        🇺🇸 🇨🇦 🇪🇺 FREE EXPRESS SHIPPING TO USA, CANADA &amp; EUROPE • 30-DAY EASY RETURNS
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#050816]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center font-black text-slate-950 text-xl">
              N
            </div>
            <div>
              <span className="text-xl font-black tracking-wider">NEXORA</span>
              <span className="ml-1.5 px-2 py-0.5 text-[10px] font-extrabold rounded bg-cyan-400/15 text-cyan-300 border border-cyan-400/30">
                GLOBAL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setReturnDone(false);
                setReturnOpen(true);
              }}
              className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold"
            >
              ↩ Easy Return
            </button>
            <button
              onClick={() => setCheckoutOpen(true)}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg"
            >
              🛒 Cart ({totalItems})
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-semibold mb-5">
          EXCLUSIVE SHIPPING TO USA, CANADA &amp; EUROPE ONLY
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight max-w-4xl mx-auto mb-4">
          Next-Gen Smart Gadgets{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            Up To 50% Off
          </span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto mb-5">
          Bundle multiple gadgets in one cart with fast tracked delivery to USA, Canada &amp; Europe and 1-click Daraz-style easy returns.
        </p>
        <PaymentBadges />
      </section>

      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-cyan-400 text-xs font-extrabold uppercase tracking-widest">
              VERIFIED INVENTORY
            </span>
            <h2 className="text-3xl font-black mt-1">Trending Flash Deals</h2>
          </div>
          <span className="text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-4 py-2 rounded-full w-fit">
            🛡️ 100% Prepaid Card Protection • Zero Fake Orders
          </span>
        </div>

        {loading ? (
          <div className="text-center py-16 text-cyan-300 font-bold">
            Loading live deals for USA, Canada &amp; Europe...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-white/[0.03] border border-white/10 rounded-3xl p-8">
            <p className="text-lg font-bold mb-1">New Viral Gadgets Dropping Tonight!</p>
            <p className="text-sm text-slate-400">
              Our AI catalog is syncing the latest trending gadgets. Check back shortly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white/[0.04] border border-white/10 hover:border-cyan-400/60 rounded-3xl overflow-hidden flex flex-col justify-between transition"
              >
                <div>
                  <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
                    {item.video ? (
                      <video
                        src={item.video}
                        poster={item.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
