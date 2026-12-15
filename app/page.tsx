"use client";
import React, { useEffect, useState } from "react";

const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";

const SHIP: Record<string, number> = {
  "United States (USA)": 4.99,
  Canada: 6.99,
  "United Kingdom (UK)": 5.99,
  "Germany (Europe)": 5.99,
  "France (Europe)": 5.99,
  "Italy (Europe)": 5.99,
  "Spain (Europe)": 5.99,
  "Netherlands (Europe)": 5.99,
};

const POL: Record<string, string> = {
  Privacy:
    "Your personal & shipping information is 256-bit SSL encrypted and used strictly for order fulfillment and tracking updates.",
  Shipping:
    "Insured Tracked Delivery: USA $4.99 (7-12 business days), UK & Europe $5.99 (7-12 business days), Canada $6.99 (8-14 business days). FREE Express Shipping on orders $50+.",
  Refund:
    "30-Day Hassle-Free Money-Back Guarantee. Submit a photo within 30 days of delivery for an instant return label or replacement.",
  Terms:
    "Available exclusively for USA, Canada, UK & Europe customers (100% Prepaid Card & Klarna Buyer Protection).",
};

const FAQS = [
  {
    q: "Which countries do you deliver to & how long does it take?",
    a: "We ship exclusively to the USA, Canada, UK, and Europe. Tracked delivery takes 7-12 business days ($4.99 USA, $5.99 UK/Europe, $6.99 Canada). Orders $50+ get FREE shipping.",
  },
  {
    q: "How do I track my order after payment?",
    a: "Tracking numbers are emailed within 24-48 hours of dispatch. You can also click 'Track Order' in the footer below anytime.",
  },
  {
    q: "What if I want to return an item?",
    a: "We offer a 30-day satisfaction guarantee. Click 'Easy Return' in the footer below, upload a quick photo, and receive your return instructions.",
  },
];

export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");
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
    const s =
      typeof window !== "undefined" ? localStorage.getItem("nx_addrs") : null;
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
            const gallery = Array.from(
              new Set([mainImg, ...rawGallery])
            ).slice(0, 6);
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
              rating: (4.8 + (i % 2) * 0.1).toFixed(1),
              reviews: 142 + i * 29,
              desc:
                rawDesc ||
                "Precision-engineered smart gadget designed for everyday convenience. Includes insured 7-12 business day tracked shipping to USA, Canada, UK & Europe.",
            };
          })
          .filter((x) => x.name && x.name.toLowerCase() !== "name");

        setItems(parsed);
      })
      .catch(() => {});
  }, []);

  const filteredItems = items.filter((it) =>
    it.name.toLowerCase().includes(search.toLowerCase())
  );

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
          className={`px-2 py-0.5 rounded text-[9px] font-extrabold tracking-wider text-white shadow-xs ${b.c}`}
        >
          {b.n}
        </span>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white text-center text-[11px] sm:text-xs font-semibold py-2.5 px-4 tracking-wide">
        🇺🇸 🇨🇦 🇬🇧 🇪🇺 INSURED TRACKED DELIVERY (7–12 DAYS): USA $4.99 • UK &amp; EU
        $5.99 • CANADA $6.99 —{" "}
        <span className="text-amber-400 font-extrabold">FREE ON ORDERS $50+</span>
      </div>

      {/* Clean Minimalist Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setViewItem(null);
              setM("");
              setSearch("");
            }}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950 text-amber-400 font-black flex items-center justify-center text-lg shadow-sm border border-amber-400/30">
              N
            </span>
            <div>
              <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 block leading-none">
                NEXORA{" "}
                <span className="text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full align-middle">
                  VIP GLOBAL
                </span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold hidden sm:block">
                USA • Canada • UK &amp; Europe Store
              </span>
            </div>
          </button>

          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search trending smart gadgets..."
              className="w-full px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setM("auth")}
              className="px-3.5 py-2 rounded-full text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
            >
              {usr ? `Hi, ${usr}` : "Sign In"}
            </button>
            <button
              type="button"
              onClick={() => setM("cart")}
              className="px-4 py-2 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white font-bold text-xs shadow-sm transition flex items-center gap-2"
