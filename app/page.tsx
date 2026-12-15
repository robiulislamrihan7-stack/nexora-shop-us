"use client";
import React, { useEffect, useState } from "react";

const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";

const SHIP: Record<string, number> = {
  "United States (USA)": 4.99,
  Canada: 6.99,
  "United Kingdom (Europe)": 5.99,
  "Germany (Europe)": 5.99,
  "France (Europe)": 5.99,
};

const POL: Record<string, string> = {
  Privacy: "Your personal & shipping data is 256-bit SSL encrypted and used strictly for order fulfillment.",
  Shipping: "USA $4.99 (4-8 business days), Europe $5.99 (5-9 business days), Canada $6.99 (6-10 business days). FREE Express Shipping on orders $50+.",
  Refund: "30-Day Hassle-Free Money-Back Guarantee with photo verification.",
  Terms: "Available for USA, Canada & Europe customers (100% Prepaid Card & Klarna Protection).",
};

const FAQS = [
  {
    q: "How much does shipping cost & how fast is delivery?",
    a: "USA $4.99 (4-8 days), Europe $5.99 (5-9 days), Canada $6.99 (6-10 days). Orders over $50 qualify for FREE Express Shipping.",
  },
  {
    q: "How can I track my order?",
    a: "Click 'Track Order' in the footer menu below and enter your tracking number for real-time updates.",
  },
  {
    q: "What is your return & refund policy?",
    a: "We offer a 30-day satisfaction guarantee. Click 'Easy Return' in the footer to submit a quick photo and receive a return label.",
  },
];

export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [m, setM] = useState("");
  const [viewItem, setViewItem] = useState<any | null>(null);
  const [activeImg, setActiveImg] = useState("");
  const [usr, setUsr] = useState("");
  const [trk, setTrk] = useState("");
  const [pol, setPol] = useState("");
  const [rOk, setROk] = useState(false);
  const [rImg, setRImg] = useState("");
  const [addrs, setAddrs] = useState<any[]>([]);
  const [selId, setSelId] = useState<number | null>(null);
  const [f, setF] = useState({
    email: "",
    name: "",
    country: "United States (USA)",
    addr: "",
    city: "",
    zip: "",
    phone: "",
    tag: "Home",
  });

  useEffect(() => {
    const s = typeof window !== "undefined" ? localStorage.getItem("nx_addrs") : null;
    if (s) {
      try {
        const a = JSON.parse(s);
        setAddrs(a);
        const first = a.at(0);
        if (first) {
          setSelId(first.id);
          setF(first);
        }
      } catch {}
    }

    fetch(
      atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") +
        SID +
        "/gviz/tq?tqx=out:csv"
    )
      .then((r) => r.text())
      .then((t) => {
        const fallbackImg = atob(
          "aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA="
        );
        const parsed = t
          .trim()
          .split("\n")
          .slice(1)
          .map((l, i) => {
            const c = l
              .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
              .map((x) => x.replace(/^"|"$/g, "").trim());
            const p = Number(
              (
                parseFloat((c.at(1) || "19.99").replace(/[^0-9.]/g, "")) || 19.99
              ).toFixed(2)
            );
            const mainImg = c.at(2)?.startsWith("http") ? c.at(2)! : fallbackImg;
            const rawGallery = (c.at(4) || "")
              .split(",")
              .map((u) => u.trim())
              .filter((u) => u.startsWith("http"));
            const gallery = Array.from(new Set([mainImg, ...rawGallery])).slice(0, 6);
            const rawDesc = (c.at(5) || "")
              .replace(/<[^>]*>?/gm, " ")
              .replace(/\s+/g, " ")
              .trim();

            return {
              id: i,
              name: c.at(0) || "",
              price: p,
              old: Number((p * 2).toFixed(2)),
              img: mainImg,
              gallery,
              desc:
                rawDesc ||
                "Engineered for everyday convenience with premium build quality. Includes fast tracked US, Canada & Europe delivery and 30-day return protection.",
            };
          })
          .filter((x) => x.name && x.name.toLowerCase() !== "name");

        setItems(parsed);
      })
      .catch(() => {});
  }, []);

  const openProduct = (p: any) => {
    setViewItem(p);
    setActiveImg(p.img);
  };

  const add = (p: any, openCart = false) => {
    setCart((v) =>
      v.find((x) => x.p.id === p.id)
        ? v.map((x) => (x.p.id === p.id ? { ...x, q: x.q + 1 } : x))
        : [...v, { p, q: 1 }]
    );
    if (openCart) {
      setViewItem(null);
      setM("cart");
    }
  };

  const updateQty = (id: number, delta: number) => {
    setCart((v) =>
      v
        .map((x) => (x.p.id === id ? { ...x, q: x.q + delta } : x))
        .filter((x) => x.q > 0)
    );
  };

  const sub = Number(
    cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2)
  );
  const del = sub >= 50 || sub === 0 ? 0 : SHIP[f.country] || 4.99;
  const tot = Number((sub + del).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);

  const saveAddr = () => {
    if (!f.name || !f.addr) return;
    const it = { ...f, id: Date.now() };
    const nx = [it, ...addrs.filter((a) => a.addr !== f.addr)].slice(0, 5);
    setAddrs(nx);
    setSelId(it.id);
    localStorage.setItem("nx_addrs", JSON.stringify(nx));
  };

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    if (tot <= 0) return;
    saveAddr();
    window.open(
      `${atob(
        "aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA=="
      )}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`,
      "_blank"
    );
  };

  const PaymentBadges = () => (
    <div className="flex flex-wrap justify-center gap-1.5 mt-3">
      {[
        { n: "VISA", c: "bg-[#1a1f71]" },
        { n: "Mastercard", c: "bg-[#eb001b]" },
        { n: "Maestro", c: "bg-[#0066a1]" },
        { n: "JCB", c: "bg-[#00843d]" },
        { n: "AMEX", c: "bg-[#006fcf]" },
        { n: "Diners", c: "bg-[#004c97]" },
        { n: "DISCOVER", c: "bg-[#ff6000]" },
        { n: "Klarna.", c: "bg-[#ffb3c7] !text-slate-950" },
      ].map((b) => (
        <span
          key={b.n}
          className={`px-2 py-0.5 rounded text-[9px] font-extrabold tracking-wide text-white shadow-xs ${b.c}`}
        >
          {b.n}
        </span>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Announcement Bar */}
      <div className="bg-[#0F172A] text-white text-center text-[11px] sm:text-xs font-semibold py-2 px-4 tracking-wide">
        🇺🇸 🇨🇦 🇪🇺 EXPRESS DELIVERY: USA $4.99 • EUROPE $5.99 • CANADA $6.99 —{" "}
        <span className="text-emerald-400 font-bold">FREE ON ORDERS $50+</span>
      </div>

      {/* Clean Minimalist Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex justify-between items-center">
        <button
          onClick={() => {
            setViewItem(null);
            setM("");
          }}
          className="flex items-center gap-2 text-left"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0F172A] text-sky-400 font-black flex items-center justify-center text-base shadow-xs">
            N
          </span>
          <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900">
            NEXORA{" "}
            <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full align-middle">
              GLOBAL
            </span>
          </span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setM("auth")}
            className="px-3.5 py-2 rounded-full text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
          >
            {usr ? `Hi, ${usr}` : "Sign In"}
          </button>
          <button
            onClick={() => setM("cart")}
            className="px-4 py-2 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white font-bold text-xs shadow-sm transition flex items-center gap-1.5"
          >
            <span>🛒 Cart</span>
            <span className="bg-emerald-400 text-slate-950 font-black px-1.5 py-0.2 rounded-full text-[11px]">
              {cnt}
            </span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-200/70 px-4 pt-10 pb-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold mb-3">
            ✓ Verified Quality • 30-Day Money-Back Guarantee
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Smart Gadgets Up To{" "}
            <span className="text-indigo-600">50% Off</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-4">
            Trending everyday tech & problem-solving gadgets shipped fast across
            the USA, Canada & Europe.
          </p>
          <PaymentBadges />
        </div>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 flex-1">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg sm:text-xl font-black text-slate-900">
            Trending Gadgets ({items.length})
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Click any product to view gallery & details
          </span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-xs">
