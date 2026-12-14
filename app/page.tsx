"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;
const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";
const SHIP: any = { "United States (USA)": 4.99, "Canada": 6.99, "United Kingdom (Europe)": 5.99, "Germany (Europe)": 5.99, "France (Europe)": 5.99 };
const POL: any = { Privacy: "Data encrypted & used only for delivery.", Shipping: "USA $4.99 (4-8d), Europe $5.99 (5-9d), Canada $6.99 (6-10d). FREE $50+.", Refund: "30-Day Guarantee with photo proof.", Terms: "USA, Canada & Europe only (100% Prepaid)." };
const FAQS = [{ q: "Delivery cost & time?", a: "USA $4.99 (4-8d), Europe $5.99 (5-9d), Canada $6.99 (6-10d). FREE $50+." }, { q: "How to track?", a: "Click 'Track' at top & enter tracking ID." }, { q: "How to return?", a: "Click 'Return', upload photo & get instant label." }];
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
    if (s) { try { const a = JSON.parse(s); setAddrs(a); const first = a.at(0); if (first) { setSelId(first.id); setF(first); } } catch {} }
    fetch(atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SID + "/gviz/tq?tqx=out:csv").then(r => r.text()).then(t => {
      const img = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
      setItems(t.trim().split("\n").slice(1).map((l, i) => { const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(x => x.replace(/^"|"$/g, "").trim()); const p = Number((parseFloat((c.at(1) || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2)); return { id: i, name: c.at(0) || "", price: p, old: Number((p * 2).toFixed(2)), img: c.at(2)?.startsWith("http") ? c.at(2) : img, desc: c.at(4) || "Fast US, Canada & Europe delivery • 30-day return." }; }).filter(x => x.name && x.name.toLowerCase() !== "name"));
    }).catch(() => {});
  }, []);
  const add = (p: any, o = false) => { setCart(v => v.find(x => x.p.id === p.id) ? v.map(x => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]); if (o) setM("cart"); };
  const sub = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const del = sub >= 50 || sub === 0 ? 0 : (SHIP[f.country] || 4.99);
  const tot = Number((sub + del).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);
  const saveAddr = () => { if (!f.name || !f.addr) return; const it = { ...f, id: Date.now() }; const nx = [it, ...addrs.filter(a => a.addr !== f.addr)].slice(0, 5); setAddrs(nx); setSelId(it.id); localStorage.setItem("nx_addrs", JSON.stringify(nx)); };
  const pay = (e: any) => { e.preventDefault(); saveAddr(); window.open(`${atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==")}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank"); };
  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1 mt-3" }, [{ n: "VISA", c: "bg-[#1a1f71]" }, { n: "Mastercard", c: "bg-[#eb001b]" }, { n: "Maestro", c: "bg-[#0066a1]" }, { n: "JCB", c: "bg-[#00843d]" }, { n: "AMEX", c: "bg-[#006fcf]" }, { n: "Diners", c: "bg-[#004c97]" }, { n: "DISCOVER", c: "bg-[#ff6000]" }, { n: "Klarna.", c: "bg-[#ffb3c7] !text-slate-950" }].map(b => h("span", { key: b.n, className: `px-2 py-0.5 rounded text-[9px] font-black text-white ${b.c}` }, b.n)));
  return h("div", { className: "min-h-screen bg-[#050816] text-white" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 EXPRESS: USA $4.99 • EUROPE $5.99 • CANADA $6.99 (FREE $50+)"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 border-b border-white/10 px-4 py-3 flex flex-wrap justify-between items-center gap-2" }, h("span", { className: "font-black text-xl" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")), h("div", { className: "flex flex-wrap gap-2" }, h("button", { onClick: () => setM("trk"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "📦 Track"), h("button", { onClick: () => { setROk(false); setRImg(""); setM("ret"); }, className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "↩ Return"), h("button", { onClick: () => setM("auth"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, usr || "Sign In"), h("button", { onClick: () => setM("cart"), className: "px-4 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${cnt})`))),
    h("section", { className: "max-w-4xl mx-auto px-4 pt-10 pb-6 text-center" }, h("h1", { className: "text-4xl sm:text-6xl font-black mb-3" }, "Smart Gadgets Up To 50% Off"), h("p", { className: "text-slate-300 text-sm mb-3" }, "USA, Canada & Europe Only • 100% Prepaid Card Protection"), bdg),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" }, items.length === 0 ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Syncing live trending gadgets tonight...") : h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" }, items.map(it => h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col justify-between" }, h("div", null, h("img", { src: it.img, alt: it.name, className: "w-full h-48 object-cover rounded-2xl mb-3" }), h("h3", { className: "font-extrabold text-sm mb-1" }, it.name), h("p", { className: "text-xs text-slate-400 mb-3" }, it.desc)), h("div", null, h("div", { className: "mb-2" }, h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`), h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)), h("div", { className: "grid grid-cols-2 gap-2" }, h("button", { onClick: () => add(it), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Cart"), h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")), bdg))))),
    h("section", { className: "max-w-3xl mx-auto px-4 py-8" }, h("h2", { className: "text-xl font-black text-center mb-4" }, "FAQ"), h("div", { className: "space-y-2" }, FAQS.map((q, i) => h("div", { key: i, className: "bg-white/5 border border-white/10 rounded-2xl p-4" }, h("p", { className: "font-bold text-xs text-cyan-300 mb-1" }, q.q), h("p", { className: "text-xs text-slate-300" }, q.a))))),
    h("footer", { className: "border-t border-white/10 mt-8 py-8 text-center text-xs text-slate-400 space-y-2" }, h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — USA, Canada & Europe"), h("div", { className: "flex flex-wrap justify-center gap-4 text-cyan-300 font-bold" }, ["Privacy", "Shipping", "Refund", "Terms"].map(k => h("button", { key: k, onClick: () => setPol(k), className: "underline" }, `${k} Policy`))), h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${MAIL}`, className: "text-cyan-400 underline" }, MAIL)), bdg),
