"use client";
import React, { useEffect, useState } from "react";

const h = React.createElement;
const SHEET_ID = "19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k";
const HELP_EMAIL = "nexora.usa.help@gmail.com";
const COUNTRIES = [
  "United States (USA)",
  "Canada",
  "United Kingdom (Europe)",
  "Germany (Europe)",
  "France (Europe)",
  "Italy (Europe)",
  "Spain (Europe)",
  "Netherlands (Europe)",
];

export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<any[]>([]);
  const [openCart, setOpenCart] = useState(false);
  const [openRet, setOpenRet] = useState(false);
  const [retDone, setRetDone] = useState(false);
  const [form, setForm] = useState({ email: "", name: "", country: COUNTRIES[0], addr: "", city: "", zip: "", phone: "" });

  useEffect(() => {
    const url = atob("aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2Qv") + SHEET_ID + "/gviz/tq?tqx=out:csv";
    const defImg = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE1NTA3NDUxNjUtOWJjMGIyNTI3MjZmP2F1dG89Zm9ybWF0JmZpdD1jcm9wJnc9OTAwJnE9ODA=");
    fetch(url).then(r => r.text()).then(txt => {
      const rows = txt.trim().split("\n").slice(1).map((line, i) => {
        const c = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(x => x.replace(/^"|"$/g, "").trim());
        const price = Number((parseFloat((c[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2));
        return { id: i, name: c[0] || "", price, old: Number((price * 2).toFixed(2)), img: c[2] && c[2].startsWith("http") ? c[2] : defImg, desc: c[4] || "Fast US, Canada & Europe delivery with 30-day easy return warranty." };
      }).filter(p => p.name && p.name.toLowerCase() !== "name");
      setItems(rows);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const add = (p: any, open = false) => {
    setCart(prev => {
      const ex = prev.find(x => x.p.id === p.id);
      return ex ? prev.map(x => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...prev, { p, q: 1 }];
    });
    if (open) setOpenCart(true);
  };

  const total = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const count = cart.reduce((s, x) => s + x.q, 0);

  const pay = (e: any) => {
    e.preventDefault();
    const buy = atob("aHR0cHM6Ly9uZXhvcmEzMjUuZ3Vtcm9hZC5jb20vbC9oZ2FjdA==");
    window.open(`${buy}?price=${total}&wanted=true&email=${encodeURIComponent(form.email)}`, "_blank");
  };

  const badges = h("div", { className: "flex flex-wrap justify-center gap-1.5 mt-3" },
    ["VISA", "Mastercard", "Maestro", "JCB", "AMEX", "Diners", "DISCOVER", "Klarna."].map(b =>
      h("span", { key: b, className: "px-2 py-0.5 rounded bg-white/10 border border-white/15 text-[9px] font-black" }, b)
    )
  );

  return h("div", { className: "min-h-screen bg-[#050816] text-white font-sans" },
    h("div", { className: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-center text-xs font-bold py-2 px-4" }, "🇺🇸 🇨🇦 🇪🇺 FREE EXPRESS SHIPPING TO USA, CANADA & EUROPE • 30-DAY EASY RETURNS"),
    h("header", { className: "sticky top-0 z-40 bg-[#050816]/90 backdrop-blur border-b border-white/10 px-4 py-3.5" },
      h("div", { className: "max-w-7xl mx-auto flex justify-between items-center" },
        h("div", { className: "font-black text-xl tracking-wider" }, "NEXORA ", h("span", { className: "text-[10px] bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded" }, "GLOBAL")),
        h("div", { className: "flex gap-2" },
          h("button", { onClick: () => { setRetDone(false); setOpenRet(true); }, className: "px-3.5 py-2 rounded-full bg-white/10 text-xs font-bold" }, "↩ Easy Return"),
          h("button", { onClick: () => setOpenCart(true), className: "px-4 py-2 rounded-full bg-cyan-400 text-slate-950 font-black text-xs" }, `🛒 Cart (${count})`)
        )
      )
    ),
    h("section", { className: "max-w-5xl mx-auto px-4 pt-12 pb-10 text-center" },
      h("h1", { className: "text-4xl sm:text-6xl font-black mb-4" }, "Next-Gen Smart Gadgets Up To 50% Off"),
      h("p", { className: "text-slate-300 text-sm sm:text-lg mb-4" }, "Exclusively shipping to USA, Canada & Europe • 100% Prepaid Card Protection"),
      badges
    ),
    h("main", { className: "max-w-7xl mx-auto px-4 py-6" },
      loading ? h("p", { className: "text-center py-12 text-cyan-300 font-bold" }, "Loading live deals...") :
      items.length === 0 ? h("p", { className: "text-center py-12 text-slate-400" }, "New viral gadgets syncing tonight...") :
      h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" },
        items.map(it => h("div", { key: it.id, className: "bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between" },
          h("div", null,
            h("div", { className: "relative h-52 bg-slate-900" },
              h("img", { src: it.img, alt: it.name, className: "w-full h-full object-cover" }),
              h("span", { className: "absolute top-3 right-3 bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full" }, "-50%")
            ),
            h("div", { className: "p-4" },
              h("h3", { className: "font-extrabold text-sm mb-1" }, it.name),
              h("p", { className: "text-xs text-slate-400 line-clamp-2" }, it.desc)
            )
          ),
          h("div", { className: "p-4 pt-0" },
            h("div", { className: "mb-3" },
              h("span", { className: "text-2xl font-black text-orange-400 mr-2" }, `$${it.price.toFixed(2)}`),
              h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)
            ),
            h("div", { className: "grid grid-cols-2 gap-2" },
              h("button", { onClick: () => add(it, false), className: "py-2 rounded-xl bg-white/10 text-xs font-bold" }, "+ Add to Cart"),
              h("button", { onClick: () => add(it, true), className: "py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black" }, "Buy Now →")
            ),
            badges
          )
        ))
      )
    ),
    h("footer", { className: "border-t border-white/10 mt-14 py-8 px-4 text-center text-xs text-slate-400 space-y-2" },
      h("p", { className: "font-bold text-white" }, "NEXORA GLOBAL — Official Store for USA, Canada & Europe"),
      h("p", null, "24/7 Helpline: ", h("a", { href: `mailto:${HELP_EMAIL}`, className: "text-cyan-400 underline" }, HELP_EMAIL)),
      badges
    ),
    openCart && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex justify-end" },
      h("div", { className: "w-full max-w-md bg-[#0b1026] h-full overflow-y-auto p-6" },
        h("div", { className: "flex justify-between items-center pb-3 border-b border-white/10 mb-4" },
          h("h3", { className: "font-black text-lg" }, `Checkout (${count})`),
          h("button", { onClick: () => setOpenCart(false), className: "px-2.5 py-1 bg-white/10 rounded-full" }, "✕")
        ),
        cart.length === 0 ? h("p", { className: "text-center text-slate-400 py-10" }, "Cart is empty") :
        h("form", { onSubmit: pay, className: "space-y-2.5" },
          cart.map(x => h("div", { key: x.p.id, className: "flex justify-between items-center bg-white/5 p-2.5 rounded-xl text-xs" },
            h("span", { className: "font-bold truncate pr-2" }, `${x.p.name} (x${x.q})`),
            h("span", { className: "text-orange-400 font-black" }, `$${(x.p.price * x.q).toFixed(2)}`)
          )),
          h("input", { type: "email", required: true, placeholder: "Email address", value: form.email, onChange: (e: any) => setForm({ ...form, email: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("select", { value: form.country, onChange: (e: any) => setForm({ ...form, country: e.target.value }), className: "w-full p-2.5 rounded-xl bg-[#111833] border border-white/15 text-xs" },
            COUNTRIES.map(c => h("option", { key: c, value: c }, c))
          ),
          h("input", { type: "text", required: true, placeholder: "Full Name", value: form.name, onChange: (e: any) => setForm({ ...form, name: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("input", { type: "text", required: true, placeholder: "Street Address", value: form.addr, onChange: (e: any) => setForm({ ...form, addr: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("div", { className: "grid grid-cols-2 gap-2" },
            h("input", { type: "text", required: true, placeholder: "City", value: form.city, onChange: (e: any) => setForm({ ...form, city: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
            h("input", { type: "text", required: true, placeholder: "ZIP / Postal Code", value: form.zip, onChange: (e: any) => setForm({ ...form, zip: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" })
          ),
          h("input", { type: "tel", required: true, placeholder: "Phone Number", value: form.phone, onChange: (e: any) => setForm({ ...form, phone: e.target.value }), className: "w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs" }),
          h("div", { className: "flex justify-between font-black text-base pt-2" }, h("span", null, "Total"), h("span", { className: "text-orange-400" }, `$${total.toFixed(2)}`)),
          h("button", { type: "submit", className: "w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm" }, "Pay Now • Encrypted Card Checkout →"),
          badges
        )
      )
    ),
    openRet && h("div", { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
      h("div", { className: "w-full max-w-sm bg-[#0b1026] border border-white/15 rounded-3xl p-5" },
