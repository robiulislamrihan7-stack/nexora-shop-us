"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;
const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";
const CTR = ["United States (USA)", "Canada", "United Kingdom (Europe)", "Germany (Europe)", "France (Europe)", "Italy (Europe)", "Spain (Europe)"];
const POL: any = {
  Privacy: "NEXORA GLOBAL strictly protects your data. Your email and shipping address are encrypted and used solely for order fulfillment and live courier tracking.",
  Shipping: "Orders ship within 24 hours. Estimated transit: USA 4-8 business days, Europe 5-9 business days, Canada 6-10 business days with live tracking.",
  Refund: "30-Day Hassle-Free Return: Damaged or wrong items qualify for an instant free replacement or full refund via our 1-Click Return Portal.",
  Terms: "By ordering from NEXORA GLOBAL, you confirm delivery within USA, Canada, or Europe. All orders are 100% prepaid and buyer-protected."
};
const FAQS = [
  { q: "How long does shipping take to USA, Canada & Europe?", a: "Orders process in 24 hours. Delivery takes 4-8 business days in the USA, 5-9 days in Europe, and 6-10 days in Canada." },
  { q: "How can I track my order?", a: "Click 'Track Order' at the top of our website anytime and enter your tracking number (emailed to you right after dispatch) for real-time updates." },
  { q: "What if my gadget arrives damaged or I want a return?", a: "You are covered by our 30-Day Money-Back Guarantee. Click 'Easy Return' to submit your request for a free replacement or full refund." },
  { q: "Is my card payment 100% secure?", a: "Yes! All checkouts use 256-bit SSL encryption supporting Visa, Mastercard, Amex, Discover, Klarna, and Apple Pay." }
];
export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [cOpen, setCOpen] = useState(false);
  const [rOpen, setROpen] = useState(false);
  const [tOpen, setTOpen] = useState(false);
  const [trk, setTrk] = useState("");
  const [rDone, setRDone] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState("");
  const [polKey, setPolKey] = useState("");
  const [f, setF] = useState({ email: "", name: "", country: CTR[0], addr: "", city: "", zip: "", phone: "" });
  useEffect(() => {
    const u = atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SID + "/gviz/tq?tqx=out:csv";
    const img = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
    fetch(u).then(r => r.text()).then(t => {
      setItems(t.trim().split("\n").slice(1).map((l, i) => {
        const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(x => x.replace(/^"|"$/g, "").trim());
        const p = Number((parseFloat((c[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2));
        return { id: i, name: c[0] || "", price: p, old: Number((p * 2).toFixed(2)), img: c[2]?.startsWith("http") ? c[2] : img, desc: c[4] || "Fast US, Canada & Europe delivery • 30-day easy return." };
      }).filter(x => x.name && x.name.toLowerCase() !== "name"));
    }).catch(() => {});
  }, []);
  const add = (p: any, o = false) => { setCart(v => v.find(x => x.p.id === p.id) ? v.map(x => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]); if (o) setCOpen(true); };
  const tot = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);
  const pay = (e: any) => { e.preventDefault(); window.open(`${atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==")}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank"); };
  const cards = [
    { n: "VISA", c: "bg-[#1a1f71] text-white border-blue-400/50" },
    { n: "Mastercard", c: "bg-gradient-to-r from-[#eb001b] to-[#f79e1b] text-white border-orange-300/50" },
    { n: "Maestro", c: "bg-gradient-to-r from-[#0066a1] to-[#eb001b] text-white border-sky-300/50" },
    { n: "JCB", c: "bg-gradient-to-r from-[#0f4c81] via-[#c8102e] to-[#00843d] text-white border-emerald-300/50" },
    { n: "AMEX", c: "bg-[#006fcf] text-white border-cyan-300/50" },
    { n: "Diners", c: "bg-[#004c97] text-white border-slate-300/50" },
    { n: "DISCOVER", c: "bg-[#ff6000] text-white border-amber-300/50" },
    { n: "Klarna.", c: "bg-[#ffb3c7] text-slate-950 border-pink-300" }
  ];
  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1.5 mt-3" }, cards.map(b => h("span", { key: b.n, className: `px-2 py-0.5 rounded border text-[9px] font-black tracking-wide shadow-sm ${b.c}` }, b.n)));
  return h("div", { className: "min-h-screen bg-[#050816] text-white" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 FREE SHIPPING: USA 4–8 DAYS • EUROPE 5–9 DAYS • CANADA 6–10 DAYS"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 border-b border-white/10 px-4 py-3 flex flex-wrap justify-between items-center gap-2" },
      h("span", { className: "font-black text-xl" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")),
      h("div", { className: "flex flex-wrap gap-2 items-center" },
        h("button", { onClick: () => setTOpen(true), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "📦 Track Order"),
        h("button", { onClick: () => { setRDone(false); setROpen(true); }, className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "↩ Return"),
        h("button", { onClick: () => setAuthOpen(true), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, user ? `👤 ${user}` : "Sign In"),
        h("button", { onClick: () => setCOpen(true), className: "px-4 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${cnt})`)
      )
    ),
    h("section", { className: "max-w-4xl mx-auto px-4 pt-10 pb-6 text-center" },
      h("h1", { className: "text-4xl sm:text-6xl font-black mb-3" }, "Smart Gadgets Up To 50% Off"),
      h("p", { className: "text-slate-300 text-sm mb-3" }, "USA, Canada & Europe Only • 100% Prepaid Buyer Protection"), bdg
    ),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" },
      items.length === 0 ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Syncing live trending gadgets tonight...") :
      h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" }, items.map(it => h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between p-4" },
        h("div", null, h("img", { src: it.img, alt: it.name, className: "w-full h-48 object-cover rounded-2xl mb-3" }), h("h3", { className: "font-extrabold text-sm mb-1" }, it.name), h("p", { className: "text-xs text-slate-400 mb-3" }, it.desc)),
        h("div", null, h("div", { className: "mb-2" }, h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`), h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)),
          h("div", { className: "grid grid-cols-2 gap-2" }, h("button", { onClick: () => add(it), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Cart"), h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")), bdg)
      )))
    ),
    h("section", { className: "max-w-3xl mx-auto px-4 py-10" },
      h("h2", { className: "text-2xl font-black text-center mb-6" }, "Frequently Asked Questions (FAQ)"),
      h("div", { className: "space-y-3" }, FAQS.map((fq, idx) => h("div", { key: idx, className: "bg-white/5 border border-white/10 rounded-2xl p-4" },
        h("p", { className: "font-extrabold text-sm text-cyan-300 mb-1" }, fq.q),
        h("p", { className: "text-xs text-slate-300 leading-relaxed" }, fq.a)
      )))
    ),
    h("footer", { className: "border-t border-white/10 mt-8 py-8 px-4 text-center text-xs text-slate-400 space-y-3" },
      h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — Official Store for USA, Canada & Europe"),
      h("div", { className: "flex flex-wrap justify-center gap-4 text-cyan-300 font-bold" },
        ["Privacy", "Shipping", "Refund", "Terms"].map(k => h("button", { key: k, onClick: () => setPolKey(k), className: "underline" }, `${k} Policy`))
      ),
      h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${MAIL}`, className: "text-cyan-400 underline" }, MAIL)), bdg
    ),
    tOpen && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
      h("div", { className: "w-full max-w-sm bg-[#0b1026] border border-white/15 rounded-3xl p-6 space-y-3" },
        h("div", { className: "flex justify-between items-center" }, h("h3", { className: "font-black text-base" }, "📦 Live Order Tracking"), h("button", { onClick: () => setTOpen(false) }, "✕")),
        h("p", { className: "text-xs text-slate-300" }, "Enter your tracking number emailed after dispatch:"),
        h("input", { type: "text", placeholder: "e.g. YT241234567890", value: trk, onChange: (e: any) => setTrk(e.target.value), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
        h("button", { onClick: () => { if (trk) window.open(`${atob("aHR0cHM6Ly90LjE3dHJhY2submV0L2VuI251bXM9")}${encodeURIComponent(trk)}`, "_blank"); }, className: "w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs" }, "Track Package Now →")
      )
    ),
    authOpen && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
      h("div", { className: "w-full max-w-sm bg-[#0b1026] border border-white/15 rounded-3xl p-6 space-y-3 text-center" },
