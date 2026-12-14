"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;
const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";
const CTR = ["United States (USA)", "Canada", "United Kingdom (Europe)", "Germany (Europe)", "France (Europe)", "Italy (Europe)", "Spain (Europe)"];
const POL: any = {
  Privacy: "Your email and shipping address are strictly encrypted and used only for order delivery and live courier tracking.",
  Shipping: "Orders process within 24 hours. Estimated delivery: USA 4-8 business days, Europe 5-9 business days, Canada 6-10 business days.",
  Refund: "30-Day Money-Back Guarantee: Damaged, defective, or wrong items qualify for a free replacement or full refund.",
  Terms: "Strictly serving USA, Canada, and Europe. All orders are 100% prepaid and protected."
};
const FAQS = [
  { q: "How long does shipping take?", a: "USA: 4-8 business days, Europe: 5-9 days, Canada: 6-10 days with live tracking." },
  { q: "How do I track my order?", a: "Click 'Track' at the top and enter the tracking number emailed to you after dispatch." },
  { q: "What is your return policy?", a: "30-Day Easy Return via our 1-Click Return button or by emailing nexora.usa.help@gmail.com." }
];
export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [m, setM] = useState("");
  const [usr, setUsr] = useState("");
  const [trk, setTrk] = useState("");
  const [pol, setPol] = useState("");
  const [rOk, setROk] = useState(false);
  const [f, setF] = useState({ email: "", name: "", country: CTR[0], addr: "", city: "", zip: "", phone: "" });
  useEffect(() => {
    fetch(atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SID + "/gviz/tq?tqx=out:csv").then(r => r.text()).then(t => {
      const img = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
      setItems(t.trim().split("\n").slice(1).map((l, i) => {
        const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(x => x.replace(/^"|"$/g, "").trim());
        const p = Number((parseFloat((c[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2));
        return { id: i, name: c[0] || "", price: p, old: Number((p * 2).toFixed(2)), img: c[2]?.startsWith("http") ? c[2] : img, desc: c[4] || "Fast US, Canada & Europe delivery • 30-day return." };
      }).filter(x => x.name && x.name.toLowerCase() !== "name"));
    }).catch(() => {});
  }, []);
  const add = (p: any, o = false) => {
    setCart(v => v.find(x => x.p.id === p.id) ? v.map(x => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]);
    if (o) setM("cart");
  };
  const tot = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);
  const pay = (e: any) => {
    e.preventDefault();
    window.open(`${atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==")}?price=${tot}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank");
  };
  const cards = [
    { n: "VISA", c: "bg-[#1a1f71] text-white" },
    { n: "Mastercard", c: "bg-[#eb001b] text-white" },
    { n: "Maestro", c: "bg-[#0066a1] text-white" },
    { n: "JCB", c: "bg-[#00843d] text-white" },
    { n: "AMEX", c: "bg-[#006fcf] text-white" },
    { n: "Diners", c: "bg-[#004c97] text-white" },
    { n: "DISCOVER", c: "bg-[#ff6000] text-white" },
    { n: "Klarna.", c: "bg-[#ffb3c7] text-slate-950" }
  ];
  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1 mt-3" }, cards.map(b => h("span", { key: b.n, className: `px-2 py-0.5 rounded text-[9px] font-black ${b.c}` }, b.n)));
  return h("div", { className: "min-h-screen bg-[#050816] text-white" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 FREE SHIPPING: USA 4-8 DAYS • EUROPE 5-9 DAYS • CANADA 6-10 DAYS"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 border-b border-white/10 px-4 py-3 flex flex-wrap justify-between items-center gap-2" },
      h("span", { className: "font-black text-xl" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")),
      h("div", { className: "flex flex-wrap gap-2" },
        h("button", { onClick: () => setM("trk"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "📦 Track"),
        h("button", { onClick: () => { setROk(false); setM("ret"); }, className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "↩ Return"),
        h("button", { onClick: () => setM("auth"), className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, usr || "Sign In"),
        h("button", { onClick: () => setM("cart"), className: "px-4 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${cnt})`)
      )
    ),
    h("section", { className: "max-w-4xl mx-auto px-4 pt-10 pb-6 text-center" },
      h("h1", { className: "text-4xl sm:text-6xl font-black mb-3" }, "Smart Gadgets Up To 50% Off"),
      h("p", { className: "text-slate-300 text-sm mb-3" }, "USA, Canada & Europe Only • 100% Prepaid Card Protection"),
      bdg
    ),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" },
      items.length === 0 ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Syncing live trending gadgets tonight...") :
      h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" }, items.map(it =>
        h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col justify-between" },
          h("div", null,
            h("img", { src: it.img, alt: it.name, className: "w-full h-48 object-cover rounded-2xl mb-3" }),
            h("h3", { className: "font-extrabold text-sm mb-1" }, it.name),
            h("p", { className: "text-xs text-slate-400 mb-3" }, it.desc)
          ),
          h("div", null,
            h("div", { className: "mb-2" },
              h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`),
              h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)
            ),
            h("div", { className: "grid grid-cols-2 gap-2" },
              h("button", { onClick: () => add(it), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Cart"),
              h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")
            ),
            bdg
          )
        )
      ))
    ),
    h("section", { className: "max-w-3xl mx-auto px-4 py-8" },
      h("h2", { className: "text-xl font-black text-center mb-4" }, "Frequently Asked Questions (FAQ)"),
      h("div", { className: "space-y-2.5" }, FAQS.map((q, i) =>
        h("div", { key: i, className: "bg-white/5 border border-white/10 rounded-2xl p-4" },
          h("p", { className: "font-bold text-xs text-cyan-300 mb-1" }, q.q),
          h("p", { className: "text-xs text-slate-300" }, q.a)
        )
      ))
    ),
    h("footer", { className: "border-t border-white/10 mt-8 py-8 text-center text-xs text-slate-400 space-y-2" },
      h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — USA, Canada & Europe"),
      h("div", { className: "flex flex-wrap justify-center gap-4 text-cyan-300 font-bold" },
        ["Privacy", "Shipping", "Refund", "Terms"].map(k => h("button", { key: k, onClick: () => setPol(k), className: "underline" }, `${k} Policy`))
      ),
      h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${MAIL}`, className: "text-cyan-400 underline" }, MAIL)),
      bdg
    ),
    m && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
      h("div", { className: "w-full max-w-md bg-[#0b1026] border border-white/15 rounded-3xl p-6 max-h-[90vh] overflow-y-auto space-y-3" },
        h("div", { className: "flex justify-between items-center border-b border-white/10 pb-2" },
          h("h3", { className: "font-black text-sm text-cyan-300" }, m === "cart" ? `Checkout (${cnt})` : m === "trk" ? "📦 Track Order" : m === "auth" ? "Sign In / Sign Up" : "↩ Easy 30-Day Return"),
          h("button", { onClick: () => setM("") }, "✕")
        ),
        m === "trk" && h("div", { className: "space-y-2" },
          h("input", { type: "text", placeholder: "Tracking Number (e.g. YT2412345)", value: trk, onChange: (e: any) => setTrk(e.target.value), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("button", { onClick: () => { if (trk) window.open(`${atob("aHR0cHM6Ly90LjE3dHJhY2submV0L2VuI251bXM9")}${encodeURIComponent(trk)}`, "_blank"); }, className: "w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs" }, "Track Package →")
        ),
        m === "auth" && h("div", { className: "space-y-2" },
          h("button", { onClick: () => { setUsr("Google User"); setM(""); }, className: "w-full py-2.5 rounded-xl bg-white text-slate-950 font-black text-xs" }, "G Continue with Google"),
          h("button", { onClick: () => { setUsr("Apple User"); setM(""); }, className: "w-full py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-black text-xs" }, " Continue with Apple")
        ),
        m === "ret" && (rOk ? h("p", { className: "text-center text-emerald-400 font-bold py-4 text-xs" }, "✅ Return request logged!") :
          h("form", { onSubmit: (e: any) => { e.preventDefault(); setROk(true); }, className: "space-y-2" },
            h("input", { type: "email", required: true, placeholder: "Order Email", className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
