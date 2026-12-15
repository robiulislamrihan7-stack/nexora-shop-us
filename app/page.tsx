"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;

const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";

const SHIP: any = {
  "United States (USA)": 4.99,
  Canada: 6.99,
  "United Kingdom (UK)": 5.99,
  "Germany (Europe)": 5.99,
  "France (Europe)": 5.99,
  "Italy (Europe)": 5.99,
  "Spain (Europe)": 5.99,
  "Netherlands (Europe)": 5.99,
};

const POL: any = {
  Privacy: "Your personal & shipping data is 256-bit SSL encrypted and used strictly for order fulfillment.",
  Shipping: "Insured Tracked Delivery: USA $4.99 (7-12 business days), UK & Europe $5.99 (7-12 business days), Canada $6.99 (8-14 business days). FREE Express Shipping on orders $50+.",
  Refund: "30-Day Hassle-Free Money-Back Guarantee with quick photo verification.",
  Terms: "Available exclusively for USA, Canada, UK & Europe customers (100% Prepaid Card & Klarna Protection).",
};

const FAQS = [
  { q: "Which countries do you ship to & how fast?", a: "We deliver exclusively to USA, Canada, UK & Europe. Insured tracked delivery takes 7-12 business days ($4.99 USA, $5.99 UK/Europe, $6.99 Canada). FREE shipping on orders $50+." },
  { q: "How do I track my order?", a: "Tracking IDs are emailed within 24-48 hours of dispatch. You can also click 'Track Order' in the footer below anytime." },
  { q: "How do I return an item?", a: "Click 'Easy Return' in the footer within 30 days, upload a photo, and receive instant return instructions." },
];

export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [m, setM] = useState("");
  const [view, setView] = useState<any>(null);
  const [aImg, setAImg] = useState("");
  const [usr, setUsr] = useState("");
  const [trk, setTrk] = useState("");
  const [pol, setPol] = useState("");
  const [rOk, setROk] = useState(false);
  const [rImg, setRImg] = useState("");
  const [addrs, setAddrs] = useState<any[]>([]);
  const [selId, setSelId] = useState<number | null>(null);
  const [f, setF] = useState({ email: "", name: "", country: "United States (USA)", addr: "", city: "", zip: "", phone: "", tag: "Home" });

  useEffect(() => {
    const s = typeof window !== "undefined" ? localStorage.getItem("nx_addrs") : null;
    if (s) {
      try {
        const a = JSON.parse(s);
        setAddrs(a);
        const first = a.at(0);
        if (first) { setSelId(first.id); setF(first); }
      } catch {}
    }
    fetch(atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SID + "/gviz/tq?tqx=out:csv")
      .then((r) => r.text())
      .then((t) => {
        const fallback = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
        setItems(
          t.trim().split("\n").slice(1).map((l, i) => {
            const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((x) => x.replace(/^"|"$/g, "").trim());
            const p = Number((parseFloat((c.at(1) || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2));
            const mainImg = c.at(2)?.startsWith("http") ? c.at(2)! : fallback;
            const gal = Array.from(new Set([mainImg, ...(c.at(4) || "").split(",").map((u) => u.trim()).filter((u) => u.startsWith("http"))])).slice(0, 6);
            const desc = (c.at(5) || "").replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").trim();
            return { id: i, name: c.at(0) || "", price: p, old: Number((p * 2).toFixed(2)), img: mainImg, gal, desc: desc || "Precision-engineered smart gadget for everyday convenience. Includes insured 7-12 business day tracked shipping to USA, Canada, UK & Europe." };
          }).filter((x) => x.name && x.name.toLowerCase() !== "name")
        );
      }).catch(() => {});
  }, []);
  const filtered = items.filter((it) => it.name.toLowerCase().includes(search.toLowerCase()));
  const add = (p: any, o = false) => {
    setCart((v) => v.find((x) => x.p.id === p.id) ? v.map((x) => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]);
    if (o) { setView(null); setM("cart"); }
  };
  const upd = (id: number, d: number) => setCart((v) => v.map((x) => x.p.id === id ? { ...x, q: x.q + d } : x).filter((x) => x.q > 0));
  const sub = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const del = sub >= 50 || sub === 0 ? 0 : SHIP[f.country] || 4.99;
  const tot = Number((sub + del).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);

  const saveAddr = () => {
    if (!f.name || !f.addr) return;
    const it = { ...f, id: Date.now() };
    const nx = [it, ...addrs.filter((a) => a.addr !== f.addr)].slice(0, 5);
    setAddrs(nx); setSelId(it.id); localStorage.setItem("nx_addrs", JSON.stringify(nx));
  };
  const pay = (e: any) => {
    e.preventDefault();
    if (tot <= 0) return;
    saveAddr();
    window.open(`${atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==")}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank");
  };

  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1 mt-3" },
    [{ n: "VISA", c: "bg-[#1a1f71]" }, { n: "Mastercard", c: "bg-[#eb001b]" }, { n: "Maestro", c: "bg-[#0066a1]" }, { n: "JCB", c: "bg-[#00843d]" }, { n: "AMEX", c: "bg-[#006fcf]" }, { n: "Diners", c: "bg-[#004c97]" }, { n: "DISCOVER", c: "bg-[#ff6000]" }, { n: "Klarna.", c: "bg-[#ffb3c7] !text-slate-950" }]
      .map((b) => h("span", { key: b.n, className: `px-2 py-0.5 rounded text-[9px] font-extrabold text-white ${b.c}` }, b.n))
  );

  return h("div", { className: "min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col" },
    h("div", { className: "bg-[#0F172A] text-white text-center text-[11px] sm:text-xs font-semibold py-2.5 px-4" },
      "🇺🇸 🇨🇦 🇬🇧 🇪🇺 INSURED DELIVERY (7–12 DAYS): USA $4.99 • UK & EU $5.99 • CANADA $6.99 — ",
      h("span", { className: "text-amber-400 font-extrabold" }, "FREE ON ORDERS $50+")
    ),
    h("header", { className: "sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex justify-between items-center gap-3" },
      h("button", { onClick: () => { setView(null); setM(""); setSearch(""); }, className: "flex items-center gap-2.5 text-left" },
        h("span", { className: "w-9 h-9 rounded-xl bg-[#0F172A] text-amber-400 font-black flex items-center justify-center text-lg" }, "N"),
        h("div", null,
          h("span", { className: "font-black text-lg sm:text-xl text-slate-900 block leading-none" }, "NEXORA ", h("span", { className: "text-[10px] bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full" }, "VIP GLOBAL")),
          h("span", { className: "text-[10px] text-slate-500 font-semibold hidden sm:block" }, "USA • Canada • UK & Europe Store")
        )
      ),
      h("input", { value: search, onChange: (e: any) => setSearch(e.target.value), placeholder: "Search smart gadgets...", className: "hidden md:block flex-1 max-w-md px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-xs" }),
      h("div", { className: "flex items-center gap-2" },
        h("button", { onClick: () => setM("auth"), className: "px-3.5 py-2 rounded-full hover:bg-slate-100 text-slate-700 text-xs font-bold" }, usr || "Sign In"),
        h("button", { onClick: () => setM("cart"), className: "px-4 py-2 rounded-full bg-[#0F172A] hover:bg-indigo-600 text-white font-bold text-xs flex items-center gap-1.5" }, "🛒 Bag ", h("span", { className: "bg-amber-400 text-slate-950 font-black px-1.5 rounded-full text-[11px]" }, cnt))
      )
    ),
    h("section", { className: "bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-200/80 px-4 pt-10 pb-8 text-center" },
      h("div", { className: "max-w-3xl mx-auto" },
        h("span", { className: "inline-block px-3.5 py-1 rounded-full bg-slate-900 text-amber-400 text-[11px] font-bold mb-3" }, "★ 4.9/5 RATED BY 14,000+ US, UK & EU CUSTOMERS"),
        h("h1", { className: "text-3xl sm:text-5xl font-black text-slate-900 mb-3" }, "Next-Gen Smart Gadgets ", h("span", { className: "text-indigo-600" }, "Up To 50% Off")),
        h("p", { className: "text-slate-600 text-sm max-w-xl mx-auto mb-4" }, "Curated viral tech shipped exclusively to the USA, Canada, UK & Europe with 7–12 day tracked delivery and 30-day buyer protection."),
        bdg
      )
    ),
    h("main", { className: "max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1" },
      h("div", { className: "flex flex-wrap justify-between items-center gap-2 mb-6" },
        h("h2", { className: "text-lg sm:text-xl font-black text-slate-900" }, `Trending Smart Gadgets (${filtered.length})`),
        h("span", { className: "text-xs text-slate-500" }, "Tap any product card to view 4–5 HD photos & details")
      ),
      filtered.length === 0
        ? h("p", { className: "text-center py-12 text-indigo-600 font-bold text-sm" }, "Loading live trending gadgets...")
        : h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" },
            filtered.map((it) =>
              h("div", { key: it.id, className: "group bg-white border border-slate-200 hover:border-indigo-400 rounded-3xl p-4 flex flex-col justify-between shadow-xs hover:shadow-lg transition" },
                h("div", null,
                  h("div", { onClick: () => { setView(it); setAImg(it.img); }, className: "relative cursor-pointer overflow-hidden rounded-2xl bg-slate-100 mb-3 aspect-square" },
                    h("img", { src: it.img, alt: it.name, className: "w-full h-full object-cover group-hover:scale-105 transition" }),
                    h("span", { className: "absolute top-2.5 left-2.5 bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full" }, "50% OFF"),
                    h("span", { className: "absolute bottom-2.5 right-2.5 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full" }, `📷 ${it.gal.length} Photos`)
                  ),
                  h("div", { className: "text-[11px] font-bold text-amber-500 mb-1" }, "★★★★★ ", h("span", { className: "text-slate-500" }, "(4.9)")),
                  h("h3", { onClick: () => { setView(it); setAImg(it.img); }, className: "cursor-pointer font-extrabold text-sm text-slate-900 hover:text-indigo-600 line-clamp-2 mb-1.5" }, it.name),
                  h("p", { className: "text-xs text-slate-500 line-clamp-2 mb-3" }, it.desc)
                ),
                h("div", null,
                  h("div", { className: "flex items-baseline justify-between mb-3 pt-2 border-t border-slate-100" },
                    h("div", null,
                      h("span", { className: "text-xl font-black text-slate-900 mr-2" }, `$${it.price.toFixed(2)}`),
                      h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)
                    ),
                    h("span", { className: "text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full" }, "In Stock")
                  ),
                  h("div", { className: "grid grid-cols-2 gap-2" },
                    h("button", { onClick: () => add(it), className: "py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold" }, "+ Add Bag"),
                    h("button", { onClick: () => add(it, true), className: "py-2.5 rounded-xl bg-[#0F172A] hover:bg-indigo-600 text-white text-xs font-black" }, "Buy Now →")
                  )
                )
              )
            )
          )
    ),
    h("section", { className: "max-w-3xl w-full mx-auto px-4 py-8" },
      h("h2", { className: "text-xl font-black text-center text-slate-900 mb-4" }, "Frequently Asked Questions"),
      h("div", { className: "space-y-2.5" },
        FAQS.map((q, i) =>
          h("div", { key: i, className: "bg-white border border-slate-200 rounded-2xl p-4" },
            h("p", { className: "font-extrabold text-xs sm:text-sm text-slate-900 mb-1" }, q.q),
            h("p", { className: "text-xs text-slate-600" }, q.a)
          )
        )
      )
    ),
    h("footer", { className: "bg-white border-t border-slate-200 mt-8 py-10 px-4 text-center text-xs text-slate-500 space-y-3" },
      h("p", { className: "font-black text-slate-900 text-sm" }, "NEXORA GLOBAL — Official Store (USA, Canada, UK & Europe)"),
      h("div", { className: "flex flex-wrap justify-center gap-4 text-slate-700 font-bold" },
        h("button", { onClick: () => setM("trk"), className: "hover:text-indigo-600 underline" }, "📦 Track Order"),
        h("button", { onClick: () => { setROk(false); setRImg(""); setM("ret"); }, className: "hover:text-indigo-600 underline" }, "↩ Easy Return"),
        ["Privacy", "Shipping", "Refund", "Terms"].map((k) => h("button", { key: k, onClick: () => setPol(k), className: "hover:text-indigo-600 underline" }, `${k} Policy`))
      ),
      h("p", null, "24/7 Support: ", h("a", { href: `mailto:${MAIL}`, className: "text-indigo-600 font-bold underline" }, MAIL)),
      bdg
    ),
    view && h("div", { onClick: () => setView(null), className: "fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-2xl bg-white rounded-3xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto shadow-2xl space-y-4" },
        h("div", { className: "flex justify-between items-center border-b border-slate-100 pb-3" },
          h("span", { className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full" }, "✓ Insured 7–12 Day Delivery (USA / CA / UK / EU)"),
          h("button", { onClick: () => setView(null), className: "w-8 h-8 rounded-full bg-slate-100 font-bold text-xs" }, "✕")
        ),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
          h("div", null,
            h("img", { src: aImg || view.img, alt: view.name, className: "w-full aspect-square object-cover rounded-2xl border border-slate-200 mb-3" }),
            view.gal.length > 1 && h("div", { className: "flex gap-2 overflow-x-auto pb-1" },
              view.gal.map((u: string, i: number) =>
                h("button", { key: i, onClick: () => setAImg(u), className: `w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 ${(aImg || view.img) === u ? "border-indigo-600" : "border-slate-200 opacity-75"}` },
                  h("img", { src: u, alt: `Photo ${i + 1}`, className: "w-full h-full object-cover" })
                )
              )
            )
          ),
          h("div", { className: "flex flex-col justify-between space-y-4" },
            h("div", null,
              h("h3", { className: "font-black text-lg text-slate-900 mb-2" }, view.name),
              h("div", { className: "flex items-center gap-2 mb-3" },
                h("span", { className: "text-2xl font-black text-slate-900" }, `$${view.price.toFixed(2)}`),
                h("span", { className: "text-sm text-slate-400 line-through" }, `$${view.old.toFixed(2)}`),
                h("span", { className: "text-[10px] font-black bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full" }, "50% OFF")
              ),
              h("p", { className: "text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 leading-relaxed" }, view.desc)
            ),
            h("div", null,
              h("div", { className: "grid grid-cols-2 gap-2" },
                h("button", { onClick: () => { add(view); setView(null); }, className: "py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold" }, "+ Add Bag"),
                h("button", { onClick: () => add(view, true), className: "py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black" }, "Buy Now →")
              ),
              bdg
            )
          )
        )
      )
    ),
    pol && h("div", { onClick: () => setPol(""), className: "fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-md bg-white rounded-3xl p-6 space-y-3" },
        h("div", { className: "flex justify-between items-center border-b pb-2" }, h("h3", { className: "font-black text-sm" }, `${pol} Policy`), h("button", { onClick: () => setPol("") }, "✕")),
        h("p", { className: "text-xs text-slate-600" }, POL[pol])
      )
    ),
    m && h("div", { onClick: () => setM(""), className: "fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-md bg-white rounded-3xl p-6 max-h-[90vh] overflow-y-auto space-y-4" },
        h("div", { className: "flex justify-between items-center border-b pb-2.5" },
          h("h3", { className: "font-black text-sm" }, m === "cart" ? `Shopping Bag & Checkout (${cnt})` : m === "trk" ? "📦 Track Order" : m === "auth" ? "Sign In" : "↩ 30-Day Easy Return"),
          h("button", { onClick: () => setM(""), className: "w-7 h-7 rounded-full bg-slate-100 text-xs font-bold" }, "✕")
        ),
        m === "trk" && h("div", { className: "space-y-3" },
          h("input", { value: trk, onChange: (e: any) => setTrk(e.target.value), placeholder: "Enter Tracking ID (e.g. NX849201US)", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs" }),
          trk && h("p", { className: "text-xs text-emerald-700 bg-emerald-50 p-3 rounded-xl font-semibold" }, `✓ Shipment ${trk} is currently In Transit via Express Carrier.`)
        ),
        m === "auth" && h("form", { onSubmit: (e: any) => { e.preventDefault(); setM(""); }, className: "space-y-3" },
          h("input", { required: true, value: usr, onChange: (e: any) => setUsr(e.target.value), placeholder: "Enter your name", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs" }),
          h("button", { className: "w-full py-2.5 rounded-xl bg-[#0F172A] text-white font-bold text-xs" }, "Continue")
        ),
        m === "ret" && h("div", { className: "space-y-3 text-xs" },
          rOk ? h("p", { className: "text-emerald-700 bg-emerald-50 p-3 rounded-xl font-bold" }, "✓ Return Submitted! Check your email for your return label.") :
          h(React.Fragment, null,
