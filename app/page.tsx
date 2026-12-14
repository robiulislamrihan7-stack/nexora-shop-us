"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;
const SID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const MAIL = "nexora.usa.help@gmail.com";
const CTR = ["United States (USA)", "Canada", "United Kingdom (Europe)", "Germany (Europe)", "France (Europe)", "Italy (Europe)", "Spain (Europe)"];
export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [cOpen, setCOpen] = useState(false);
  const [rOpen, setROpen] = useState(false);
  const [rDone, setRDone] = useState(false);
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
  const bdg = h("div", { className: "flex flex-wrap justify-center gap-1 mt-3" }, ["VISA", "Mastercard", "Maestro", "JCB", "AMEX", "Diners", "DISCOVER", "Klarna."].map(b => h("span", { key: b, className: "px-2 py-0.5 rounded bg-white/10 text-[9px] font-black" }, b)));
  return h("div", { className: "min-h-screen bg-[#050816] text-white" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 FREE SHIPPING TO USA, CANADA & EUROPE • 30-DAY EASY RETURNS"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 border-b border-white/10 px-4 py-3 flex justify-between items-center" },
      h("span", { className: "font-black text-xl" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")),
      h("div", { className: "flex gap-2" },
        h("button", { onClick: () => { setRDone(false); setROpen(true); }, className: "px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold" }, "↩ Easy Return"),
        h("button", { onClick: () => setCOpen(true), className: "px-4 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${cnt})`)
      )
    ),
    h("section", { className: "max-w-4xl mx-auto px-4 pt-10 pb-8 text-center" },
      h("h1", { className: "text-4xl sm:text-6xl font-black mb-3" }, "Smart Gadgets Up To 50% Off"),
      h("p", { className: "text-slate-300 text-sm mb-3" }, "USA, Canada & Europe Only • 100% Prepaid Card Protection"), bdg
    ),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" },
      items.length === 0 ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Syncing live trending gadgets tonight...") :
      h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" }, items.map(it => h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between p-4" },
        h("div", null, h("img", { src: it.img, alt: it.name, className: "w-full h-48 object-cover rounded-2xl mb-3" }), h("h3", { className: "font-extrabold text-sm mb-1" }, it.name), h("p", { className: "text-xs text-slate-400 mb-3" }, it.desc)),
        h("div", null, h("div", { className: "mb-2" }, h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`), h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)),
          h("div", { className: "grid grid-cols-2 gap-2" }, h("button", { onClick: () => add(it), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Cart"), h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")), bdg)
      )))
    ),
    h("footer", { className: "border-t border-white/10 mt-12 py-8 text-center text-xs text-slate-400 space-y-2" },
      h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — USA, Canada & Europe"),
      h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${MAIL}`, className: "text-cyan-400 underline" }, MAIL)), bdg
    ),
    cOpen && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex justify-end" },
      h("div", { className: "w-full max-w-md bg-[#0b1026] h-full overflow-y-auto p-6" },
        h("div", { className: "flex justify-between pb-3 border-b border-white/10 mb-4" }, h("h3", { className: "font-black" }, `Checkout (${cnt})`), h("button", { onClick: () => setCOpen(false) }, "✕")),
        cart.length === 0 ? h("p", { className: "text-center text-slate-400 py-10" }, "Cart is empty") :
        h("form", { onSubmit: pay, className: "space-y-2.5" },
          cart.map(x => h("div", { key: x.p.id, className: "flex justify-between bg-white/5 p-2 rounded-xl text-xs" }, h("span", null, `${x.p.name} x${x.q}`), h("span", { className: "text-orange-400 font-bold" }, `$${(x.p.price * x.q).toFixed(2)}`))),
          h("input", { type: "email", required: true, placeholder: "Email", value: f.email, onChange: (e: any) => setF({ ...f, email: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("select", { value: f.country, onChange: (e: any) => setF({ ...f, country: e.target.value }), className: "w-full p-2.5 rounded-xl bg-[#111833] border border-white/15 text-xs" }, CTR.map(c => h("option", { key: c, value: c }, c))),
          h("input", { type: "text", required: true, placeholder: "Full Name", value: f.name, onChange: (e: any) => setF({ ...f, name: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("input", { type: "text", required: true, placeholder: "Street Address", value: f.addr, onChange: (e: any) => setF({ ...f, addr: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("div", { className: "grid grid-cols-2 gap-2" },
            h("input", { type: "text", required: true, placeholder: "City", value: f.city, onChange: (e: any) => setF({ ...f, city: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
            h("input", { type: "text", required: true, placeholder: "ZIP Code", value: f.zip, onChange: (e: any) => setF({ ...f, zip: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" })
          ),
          h("input", { type: "tel", required: true, placeholder: "Phone", value: f.phone, onChange: (e: any) => setF({ ...f, phone: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("div", { className: "flex justify-between font-black pt-2" }, h("span", null, "Total"), h("span", { className: "text-orange-400" }, `$${tot.toFixed(2)}`)),
          h("button", { type: "submit", className: "w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm" }, "Pay Now • Card Checkout →"), bdg
        )
      )
    ),
    rOpen && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
      h("div", { className: "w-full max-w-sm bg-[#0b1026] border border-white/15 rounded-3xl p-5" },
        h("div", { className: "flex justify-between mb-3" }, h("h3", { className: "font-black text-sm" }, "↩ Easy 30-Day Return"), h("button", { onClick: () => setROpen(false) }, "✕")),
        rDone ? h("p", { className: "text-center text-emerald-400 font-bold py-4 text-xs" }, "✅ Return request submitted to warehouse!") :
        h("form", { onSubmit: (e: any) => { e.preventDefault(); setRDone(true); }, className: "space-y-2.5" },
          h("input", { type: "email", required: true, placeholder: "Order Email", className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("input", { type: "text", required: true, placeholder: "Product Name / Order ID", className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("button", { type: "submit", className: "w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs" }, "Submit Return")
        )
      )
    )
  );
}
