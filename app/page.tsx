"use client";
import React, { useEffect, useState } from "react";

const SHEET_URL =
  "https://google.com";
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

const SHIPPING: Record<string, number> = {
  "United States (USA)": 4.99,
  Canada: 6.99,
  "United Kingdom (UK)": 5.99,
  "Germany (Europe)": 5.99,
  "France (Europe)": 5.99,
  "Italy (Europe)": 5.99,
  "Spain (Europe)": 5.99,
  "Netherlands (Europe)": 5.99,
};

const POLICIES: Record<string, string> = {
  Privacy:
    "Your personal & shipping information is 256-bit SSL encrypted and used strictly for order fulfillment.",
  Shipping:
    "Insured Tracked Delivery in 7-12 business days: USA $4.99, UK & Europe $5.99, Canada $6.99. FREE shipping on orders $50+.",
  Refund:
    "30-Day Hassle-Free Money-Back Guarantee. Contact support with a photo within 30 days for instant return instructions.",
  Terms:
    "Available exclusively for USA, Canada, UK & Europe customers with 100% Prepaid Card & Klarna Buyer Protection.",
};

const PAY_BADGES = [
  "VISA",
  "Mastercard",
  "Maestro",
  "JCB",
  "AMEX",
  "Diners",
  "DISCOVER",
  "Klarna",
];

type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  gallery: string[];
  description: string;
};

export default function Page() {
  const [items, setItems] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{ p: Product; q: number }[]>([]);
  const [modal, setModal] = useState("");
  const [detail, setDetail] = useState<Product | null>(null);
  const [activeImg, setActiveImg] = useState("");
  const [policy, setPolicy] = useState("");
  const [user, setUser] = useState("");
  const [trackId, setTrackId] = useState("");
  const [retFile, setRetFile] = useState("");
  const [retDone, setRetDone] = useState(false);
  const [savedAddrs, setSavedAddrs] = useState<any[]>([]);
  const [form, setForm] = useState({
    email: "",
    name: "",
    country: "United States (USA)",
    addr: "",
    city: "",
    zip: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nx_addrs");
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list) && list.length > 0) {
          setSavedAddrs(list);
          setForm(list[0]);
        }
      }
    } catch {}

    fetch(SHEET_URL)
      .then((r) => r.text())
      .then((csv) => {
        const fallback =
          "https://unsplash.com";
        const rows = csv.trim().split("\n").slice(1);
        const parsed: Product[] = rows
          .map((line, i) => {
            const cols = line
              .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
              .map((x) => x.replace(/^"|"$/g, "").trim());
            const name = cols[0] || "";
            const pNum = parseFloat((cols[1] || "19.99").replace(/[^0-9.]/g, ""));
            const price = Number((Number.isFinite(pNum) && pNum > 0 ? pNum : 19.99).toFixed(2));
            const mainImg = cols[2]?.startsWith("http") ? cols[2] : fallback;
            const extra = (cols[4] || "")
              .split(",")
              .map((u) => u.trim())
              .filter((u) => u.startsWith("http"));
            const gallery = Array.from(new Set([mainImg, ...extra])).slice(0, 6);
            const cleanDesc = (cols[5] || "")
              .replace(/<[^>]*>?/gm, " ")
              .replace(/\s+/g, " ")
              .trim();

            return {
              id: i,
              name,
              price,
              oldPrice: Number((price * 2).toFixed(2)),
              image: mainImg,
              gallery,
              description:
                cleanDesc ||
                "Precision-engineered smart gadget for everyday convenience. Insured 7-12 business day tracked shipping to USA, Canada, UK & Europe.",
            };
          })
          .filter((x) => x.name && x.name.toLowerCase() !== "name");
        setItems(parsed);
      })
      .catch(() => {});
  }, []);

  const filtered = items.filter((it) =>
    it.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (p: Product, open = false) => {
    setCart((prev) =>
      prev.find((x) => x.p.id === p.id)
        ? prev.map((x) => (x.p.id === p.id ? { ...x, q: x.q + 1 } : x))
        : [...prev, { p, q: 1 }]
    );
    if (open) {
      setDetail(null);
      setModal("cart");
    }
  };

  const changeQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((x) => (x.p.id === id ? { ...x, q: x.q + delta } : x))
        .filter((x) => x.q > 0)
    );
  };

  const subtotal = Number(
    cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2)
  );
  const shipCost =
    subtotal >= 50 || subtotal === 0 ? 0 : SHIPPING[form.country] || 4.99;
  const total = Number((subtotal + shipCost).toFixed(2));
  const totalItems = cart.reduce((s, x) => s + x.q, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (total <= 0) return;
    try {
      const next = [
        form,
        ...savedAddrs.filter((a) => a.addr !== form.addr),
      ].slice(0, 5);
      setSavedAddrs(next);
      localStorage.setItem("nx_addrs", JSON.stringify(next));
    } catch {}
    window.open(
      `https://gumroad.com{total.toFixed(
        2
      )}&wanted=true&email=${encodeURIComponent(form.email)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <div className="bg-[#0F172A] text-white text-center text-xs font-semibold py-2.5 px-4">
        🇺🇸 🇨🇦 🇬🇧 🇪🇺 INSURED DELIVERY (7–12 BUSINESS DAYS): USA $4.99 • UK &amp; EU
        $5.99 • CANADA $6.99 —{" "}
        <span className="text-amber-400 font-bold">FREE ON ORDERS $50+</span>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setDetail(null);
              setModal("");
              setSearch("");
            }}
            className="flex items-center gap-2 text-left shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0F172A] text-amber-400 font-black flex items-center justify-center text-lg">
              N
            </span>
            <span className="font-black text-lg sm:text-xl tracking-tight">
              NEXORA{" "}
              <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full">
                VIP GLOBAL
              </span>
            </span>
          </button>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trending smart gadgets..."
            className="hidden md:block flex-1 max-w-md px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setModal("auth")}
              className="px-3.5 py-2 rounded-full hover:bg-slate-100 text-xs font-bold text-slate-700"
            >
              {user ? `Hi, ${user}` : "Sign In"}
            </button>
            <button
              type="button"
              onClick={() => setModal("cart")}
              className="px-4 py-2 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <span>🛒 Cart</span>
              <span className="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-full text-[11px]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <section className="bg-white border-b border-slate-200 px-4 py-10 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-slate-900 text-amber-400 text-[11px] font-bold mb-3">
            ★ 4.9/5 RATED BY 14,000+ US, UK &amp; EU CUSTOMERS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mb-3">
            Smart Gadgets Up To <span className="text-indigo-600">50% Off</span>
          </h1>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-5">
            Curated viral tech shipped exclusively to the USA, Canada, UK &amp;
            Europe in 7–12 business days with 30-day buyer protection.
          </p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {PAY_BADGES.map((b) => (
              <span
                key={b}
                className="px-2.5 py-1 rounded border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
          <h2 className="text-lg sm:text-xl font-black">
            Featured Gadgets ({filtered.length})
          </h2>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search gadgets..."
            className="md:hidden w-full px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center py-12 text-indigo-600 font-bold text-sm">
