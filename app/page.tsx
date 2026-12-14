"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;
const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";
const SHIP: any = { "United States (USA)": 4.99, "Canada": 6.99, "United Kingdom (Europe)": 5.99, "Germany (Europe)": 5.99, "France (Europe)": 5.99, "Italy (Europe)": 5.99, "Spain (Europe)": 5.99 };
const POL: any = { Privacy: "Encrypted & used solely for order delivery and live tracking.", Shipping: "USA $4.99 (4-8d), Europe $5.99 (5-9d), Canada $6.99 (6-10d). FREE on $50+.", Refund: "30-Day Guarantee: Upload photo proof in Return portal for replacement/refund.", Terms: "Strictly serving USA, Canada & Europe (100% Prepaid)." };
const FAQS = [{ q: "How much is delivery & how long does it take?", a: "USA $4.99 (4-8d), Europe $5.99 (5-9d), Canada $6.99 (6-10d). FREE on orders $50+!" }, { q: "How do I track my parcel?", a: "Click 'Track' at the top and enter your tracking number." }, { q: "How does Easy Return work?", a: "Click 'Return', upload a product photo, and get an instant return label." }];
export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [m, setM] = useState("");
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
    if (s) { try { const arr = JSON.parse(s); setAddrs(arr); if (arr[0]) { setSelId(arr[0].id); setF(arr[0]); } } catch {} }
    fetch(atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SID + "/gviz/tq?tqx=out:csv").then(r => r.text()).then(t => {
      const img = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
      setItems(t.trim().split("\n").slice(1).map((l, i) => { const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(x => x.replace(/^"|"$/g, "").trim()); const p = Number((parseFloat((c[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2)); return { id: i, name: c[0] || "", price: p, old: Number((p * 2).toFixed(2)), img: c[2]?.startsWith("http") ? c[2] : img, desc: c[4] || "Fast US, Canada & Europe delivery • 30-day return." }; }).filter(x => x.name && x.name.toLowerCase() !== "name"));
    }).catch(() => {});
  }, []);
  const add = (p: any, o = false) => { setCart(v => v.find(x => x.p.id === p.id) ? v.map(x => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]); if (o) setM("cart"); };
  const sub = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const delFee = sub >= 50 || sub === 0 ? 0 : (SHIP[f.country] || 4.99);
  const tot = Number((sub + delFee).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);
  const saveAddr = () => {
    if (!f.name || !f.addr) return;
    const item = { ...f, id: Date.now() };
    const next = [item, ...addrs.filter(a => a.addr !== f.addr)].slice(0, 5);
    setAddrs(next); setSelId(item.id);
    if (typeof window !== "undefined") localStorage.setItem("nx_addrs", JSON.stringify(next));
  };
  const delAddr = (id: number) => {
    const next = addrs.filter(a => a.id !== id);
    setAddrs(next);
    if (typeof window !== "undefined") localStorage.setItem("nx_addrs", JSON.stringify(next));
  };
  const pay = (e: any) => { e.preventDefault(); saveAddr(); window.open(`${atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==")}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank"); };
  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1 mt-3" }, ["VISA", "Mastercard", "Maestro", "JCB", "AMEX", "Diners", "DISCOVER", "Klarna."].map(b => h("span", { key: b, className: "px-2 py-0.5 rounded bg-blue-950 border border-cyan-400/30 text-[9px] font-black text-cyan-200" }, b)));
  return h("div", { className: "min-h-screen bg-[#050816] text-white" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 EXPRESS DELIVERY: USA $4.99 • EUROPE $5.99 • CANADA $6.99 (FREE $50+)"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 border-b border-white/10 px-4 py-3 flex flex-wrap justify-between items-center gap-2" }, h("span", { className: "font-black text-xl" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")), h("div", { className: "flex flex-wrap gap-2" }, h("button", { onClick: () => setM("trk"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "📦 Track"), h("button", { onClick: () => { setROk(false); setRImg(""); setM("ret"); }, className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "↩ Return"), h("button", { onClick: () => setM("auth"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, usr || "Sign In"), h("button", { onClick: () => setM("cart"), className: "px-4 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${cnt})`))),
    h("section", { className: "max-w-4xl mx-auto px-4 pt-10 pb-6 text-center" }, h("h1", { className: "text-4xl sm:text-6xl font-black mb-3" }, "Smart Gadgets Up To 50% Off"), h("p", { className: "text-slate-300 text-sm mb-3" }, "USA, Canada & Europe Only • 100% Prepaid Card Protection"), bdg),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" }, items.length === 0 ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Syncing live trending gadgets tonight...") : h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" }, items.map(it => h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col justify-between" }, h("div", null, h("img", { src: it.img, alt: it.name, className: "w-full h-48 object-cover rounded-2xl mb-3" }), h("h3", { className: "font-extrabold text-sm mb-1" }, it.name), h("p", { className: "text-xs text-slate-400 mb-3" }, it.desc)), h("div", null, h("div", { className: "mb-2" }, h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`), h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)), h("div", { className: "grid grid-cols-2 gap-2" }, h("button", { onClick: () => add(it), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Cart"), h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")), bdg))))),
    h("section", { className: "max-w-3xl mx-auto px-4 py-8" }, h("h2", { className: "text-xl font-black text-center mb-4" }, "Frequently Asked Questions (FAQ)"), h("div", { className: "space-y-2.5" }, FAQS.map((q, i) => h("div", { key: i, className: "bg-white/5 border border-white/10 rounded-2xl p-4" }, h("p", { className: "font-bold text-xs text-cyan-300 mb-1" }, q.q), h("p", { className: "text-xs text-slate-300" }, q.a))))),
    h("footer", { className: "border-t border-white/10 mt-8 py-8 text-center text-xs text-slate-400 space-y-2" }, h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — USA, Canada & Europe"), h("div", { className: "flex flex-wrap justify-center gap-4 text-cyan-300 font-bold" }, ["Privacy", "Shipping", "Refund", "Terms"].map(k => h("button", { key: k, onClick: () => setPol(k), className: "underline" }, `${k} Policy`))), h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${MAIL}`, className: "text-cyan-400 underline" }, MAIL)), bdg),
    m && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" }, h("div", { className: "w-full max-w-md bg-[#0b1026] border border-white/15 rounded-3xl p-6 max-h-[90vh] overflow-y-auto space-y-3" },
      h("div", { className: "flex justify-between items-center border-b border-white/10 pb-2" }, h("h3", { className: "font-black text-sm text-cyan-300" }, m === "cart" ? `Checkout (${cnt})` : m === "trk" ? "📦 Track Order" : m === "auth" ? "Sign In / Sign Up" : "↩ Daraz-Style Easy Return"), h("button", { onClick: () => setM("") }, "✕")),
      m === "trk" && h("div", { className: "space-y-2" }, h("input", { type: "text", placeholder: "Tracking Number (e.g. YT2412345)", value: trk, onChange: (e: any) => setTrk(e.target.value), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }), h("button", { onClick: () => { if (trk) window.open(`${atob("aHR0cHM6Ly90LjE3dHJhY2submV0L2VuI251bXM9")}${encodeURIComponent(trk)}`, "_blank"); }, className: "w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs" }, "Track Package →")),
      m === "auth" && h("div", { className: "space-y-2" }, h("button", { onClick: () => { setUsr("Google User"); setM(""); }, className: "w-full py-2.5 rounded-xl bg-white text-slate-950 font-black text-xs" }, "G Continue with Google"), h("button", { onClick: () => { setUsr("Apple User"); setM(""); }, className: "w-full py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-black text-xs" }, " Continue with Apple")),
