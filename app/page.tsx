"use client";
import React, { useEffect, useState } from "react";
const h = React.createElement;

const SHEET_URL = "https://google.com";
const EMAIL = "nexora.usa.help@gmail.com";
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
  Privacy: "Your data is 256-bit SSL encrypted and used strictly for order delivery.",
  Shipping: "Tracked Delivery (7-12 business days): USA $4.99, UK & EU $5.99, Canada $6.99. FREE $50+.",
  Refund: "30-Day Money-Back Guarantee with photo proof.",
  Terms: "USA, Canada, UK & Europe only (100% Prepaid Card & Klarna Protection).",
};

export default function Page() {
  const [items, setItems] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [modal, setModal] = useState("");
  const [view, setView] = useState<any>(null);
  const [aImg, setAImg] = useState("");
  const [pol, setPol] = useState("");
  const [usr, setUsr] = useState("");
  const [trk, setTrk] = useState("");
  const [rFile, setRFile] = useState("");
  const [rOk, setROk] = useState(false);
  const [addrs, setAddrs] = useState<any[]>([]);
  const [f, setF] = useState({ email: "", name: "", country: "United States (USA)", addr: "", city: "", zip: "" });

  useEffect(() => {
    try {
      const s = localStorage.getItem("nx_addrs");
      if (s) { const a = JSON.parse(s); if (a[0]) { setAddrs(a); setF(a[0]); } }
    } catch {}
    fetch(SHEET_URL).then((r) => r.text()).then((t) => {
      const fb = "https://unsplash.com";
      setItems(t.trim().split("\n").slice(1).map((l, i) => {
        const c = l.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((x) => x.replace(/^"|"$/g, "").trim());
        const p = Number((parseFloat((c[1] || "19.99").replace(/[^0-9.]/g, "")) || 19.99).toFixed(2));
        const img = c[2]?.startsWith("http") ? c[2] : fb;
        const gal = Array.from(new Set([img, ...(c[4] || "").split(",").map((u) => u.trim()).filter((u) => u.startsWith("http"))])).slice(0, 6);
        const desc = (c[5] || "").replace(/<[^>]*>?/gm, " ").replace(/\s+/g, " ").trim();
        return { id: i, name: c[0] || "", price: p, old: Number((p * 2).toFixed(2)), img, gal, desc: desc || "Smart everyday gadget with 7-12 business days tracked delivery." };
      }).filter((x) => x.name && x.name.toLowerCase() !== "name"));
    }).catch(() => {});
  }, []);
  const list = items.filter((it) => it.name.toLowerCase().includes(q.toLowerCase()));
  const add = (p: any, open = false) => {
    setCart((v) => v.find((x) => x.p.id === p.id) ? v.map((x) => x.p.id === p.id ? { ...x, q: x.q + 1 } : x) : [...v, { p, q: 1 }]);
    if (open) { setView(null); setModal("cart"); }
  };
  const upd = (id: number, d: number) => setCart((v) => v.map((x) => x.p.id === id ? { ...x, q: x.q + d } : x).filter((x) => x.q > 0));
  const sub = Number(cart.reduce((s, x) => s + x.p.price * x.q, 0).toFixed(2));
  const del = sub >= 50 || sub === 0 ? 0 : SHIP[f.country] || 4.99;
  const tot = Number((sub + del).toFixed(2));
  const cnt = cart.reduce((s, x) => s + x.q, 0);

  const pay = (e: any) => {
    e.preventDefault();
    if (tot <= 0) return;
    try {
      const nx = [f, ...addrs.filter((a) => a.addr !== f.addr)].slice(0, 5);
      setAddrs(nx);
      localStorage.setItem("nx_addrs", JSON.stringify(nx));
    } catch {}
    window.open(`https://gumroad.com{tot.toFixed(2)}&wanted=true&email=${encodeURIComponent(f.email)}`, "_blank");
  };

  return h("div", { className: "min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col" },
    h("div", { className: "bg-[#0F172A] text-white text-center text-xs font-semibold py-2.5 px-4" },
      "🇺🇸 🇨🇦 🇬🇧 🇪🇺 INSURED DELIVERY (7–12 DAYS): USA $4.99 • UK & EU $5.99 • CANADA $6.99 — FREE $50+"
    ),
    h("header", { className: "sticky top-0 z-40 bg-white/95 border-b border-slate-200 px-4 sm:px-8 py-3.5 flex justify-between items-center gap-3" },
      h("button", { onClick: () => { setView(null); setModal(""); setQ(""); }, className: "flex items-center gap-2 font-black text-lg" },
        h("span", { className: "w-8 h-8 rounded-lg bg-[#0F172A] text-amber-400 flex items-center justify-center" }, "N"),
        "NEXORA ",
        h("span", { className: "text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full" }, "VIP GLOBAL")
      ),
      h("input", { value: q, onChange: (e: any) => setQ(e.target.value), placeholder: "Search gadgets...", className: "hidden md:block flex-1 max-w-md px-4 py-2 rounded-full bg-slate-100 border text-xs" }),
      h("div", { className: "flex items-center gap-2" },
        h("button", { onClick: () => setModal("auth"), className: "px-3 py-2 rounded-full hover:bg-slate-100 text-xs font-bold" }, usr || "Sign In"),
        h("button", { onClick: () => setModal("cart"), className: "px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-bold" }, `🛒 Cart (${cnt})`)
      )
    ),
    h("section", { className: "bg-white border-b border-slate-200 px-4 py-10 text-center" },
      h("span", { className: "inline-block px-3 py-1 rounded-full bg-slate-900 text-amber-400 text-[11px] font-bold mb-3" }, "★ 4.9/5 RATED BY 14,000+ US, UK & EU CUSTOMERS"),
      h("h1", { className: "text-3xl sm:text-5xl font-black mb-3" }, "Smart Gadgets Up To ", h("span", { className: "text-indigo-600" }, "50% Off")),
      h("p", { className: "text-slate-600 text-sm max-w-xl mx-auto mb-4" }, "Delivered in 7–12 business days to USA, Canada, UK & Europe with 30-day protection."),
      h("div", { className: "flex flex-wrap justify-center gap-1.5" },
        ["VISA", "Mastercard", "Maestro", "JCB", "AMEX", "Diners", "DISCOVER", "Klarna"].map((b) =>
          h("span", { key: b, className: "px-2.5 py-1 rounded border bg-slate-50 text-[11px] font-bold" }, b)
        )
      )
    ),
    h("main", { className: "max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1" },
      list.length === 0
        ? h("p", { className: "text-center py-12 text-indigo-600 font-bold text-sm" }, "Loading live trending gadgets...")
        : h("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" },
            list.map((it) =>
              h("div", { key: it.id, className: "bg-white border border-slate-200 rounded-3xl p-4 flex flex-col justify-between shadow-xs" },
                h("div", null,
                  h("div", { onClick: () => { setView(it); setAImg(it.img); }, className="relative cursor-pointer overflow-hidden rounded-2xl bg-slate-100 mb-3 aspect-square" },
                    h("img", { src: it.img, alt: it.name, className: "w-full h-full object-cover" }),
                    h("span", { className: "absolute bottom-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full" }, `📷 ${it.gal.length} Photos`)
                  ),
                  h("h3", { onClick: () => { setView(it); setAImg(it.img); }, className: "cursor-pointer font-extrabold text-sm line-clamp-2 mb-1" }, it.name),
                  h("p", { className: "text-xs text-slate-500 line-clamp-2 mb-3" }, it.desc)
                ),
                h("div", null,
                  h("div", { className: "mb-3" },
                    h("span", { className: "text-xl font-black mr-2" }, `$${it.price.toFixed(2)}`),
                    h("span", { className: "text-xs text-slate-400 line-through" }, `$${it.old.toFixed(2)}`)
                  ),
                  h("div", { className: "grid grid-cols-2 gap-2" },
                    h("button", { onClick: () => add(it), className: "py-2.5 rounded-xl bg-slate-100 text-xs font-bold" }, "+ Add Cart"),
                    h("button", { onClick: () => add(it, true), className: "py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-black" }, "Buy Now →")
                  )
                )
              )
            )
          )
    ),
    h("footer", { className: "bg-white border-t border-slate-200 mt-8 py-8 px-4 text-center text-xs text-slate-500 space-y-3" },
      h("p", { className: "font-black text-slate-900" }, "NEXORA GLOBAL — USA, Canada, UK & Europe"),
      h("div", { className: "flex flex-wrap justify-center gap-4 font-bold text-slate-700" },
        h("button", { onClick: () => setModal("trk"), className: "underline" }, "📦 Track Order"),
        h("button", { onClick: () => { setROk(false); setRFile(""); setModal("ret"); }, className: "underline" }, "↩ Easy Return"),
        Object.keys(POL).map((k) => h("button", { key: k, onClick: () => setPol(k), className: "underline" }, `${k} Policy`))
      ),
      h("p", null, "Support: ", h("a", { href: `mailto:${EMAIL}`, className: "text-indigo-600 underline" }, EMAIL)),
      h("p", null, "© 2026 NEXORA GLOBAL. All rights reserved.")
    ),
    view && h("div", { onClick: () => setView(null), className: "fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-2xl bg-white rounded-3xl p-6 max-h-[90vh] overflow-y-auto space-y-4" },
        h("div", { className: "flex justify-between items-center border-b pb-2" },
          h("span", { className: "text-xs font-bold text-emerald-700" }, "✓ 7–12 Business Days Tracked Delivery"),
          h("button", { onClick: () => setView(null), className: "font-bold" }, "✕")
        ),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5" },
          h("div", null,
            h("img", { src: aImg || view.img, alt: view.name, className: "w-full aspect-square object-cover rounded-2xl border mb-2" }),
            view.gal.length > 1 && h("div", { className: "flex gap-2 overflow-x-auto" },
              view.gal.map((u: string, i: number) =>
                h("button", { key: i, onClick: () => setAImg(u), className: `w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 ${(aImg || view.img) === u ? "border-indigo-600" : "border-slate-200"}` },
                  h("img", { src: u, alt: "", className: "w-full h-full object-cover" })
                )
              )
            )
          ),
          h("div", { className: "flex flex-col justify-between space-y-3" },
            h("div", null,
              h("h3", { className: "font-black text-lg mb-2" }, view.name),
              h("p", { className: "text-2xl font-black text-indigo-600 mb-2" }, `$${view.price.toFixed(2)}`),
              h("p", { className: "text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border" }, view.desc)
            ),
            h("div", { className: "grid grid-cols-2 gap-2" },
              h("button", { onClick: () => { add(view); setView(null); }, className: "py-3 rounded-xl bg-slate-100 text-xs font-bold" }, "+ Add Cart"),
              h("button", { onClick: () => add(view, true), className: "py-3 rounded-xl bg-indigo-600 text-white text-xs font-black" }, "Buy Now →")
            )
          )
        )
      )
    ),
    pol && h("div", { onClick: () => setPol(""), className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-md bg-white rounded-3xl p-6 space-y-2" },
        h("div", { className: "flex justify-between font-bold border-b pb-2" }, h("span", null, `${pol} Policy`), h("button", { onClick: () => setPol("") }, "✕")),
        h("p", { className: "text-xs text-slate-600" }, POL[pol])
      )
    ),
    modal && h("div", { onClick: () => setModal(""), className: "fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4" },
      h("div", { onClick: (e: any) => e.stopPropagation(), className: "w-full max-w-md bg-white rounded-3xl p-6 max-h-[90vh] overflow-y-auto space-y-3" },
        h("div", { className: "flex justify-between font-bold border-b pb-2" },
          h("span", null, modal === "cart" ? `Cart (${cnt})` : modal === "trk" ? "Track Order" : modal === "auth" ? "Sign In" : "Easy Return"),
          h("button", { onClick: () => setModal("") }, "✕")
        ),
        modal === "trk" && h("div", { className: "space-y-2" },
          h("input", { value: trk, onChange: (e: any) => setTrk(e.target.value), placeholder: "Tracking ID...", className: "w-full px-3 py-2 border rounded-xl text-xs" }),
