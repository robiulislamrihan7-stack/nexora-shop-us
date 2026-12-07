"use client";
import React, { useState } from "react";

const P = [
  { id: "CJ-101", name: "Neck & Shoulder Relaxer Pro", price: 34.99, old: 59.99, tag: "Best Seller", bg: "from-indigo-600 to-purple-700", icon: "💆‍♂️" },
  { id: "CJ-102", name: "Smart Portable Blender USB-C", price: 39.99, old: 69.99, tag: "Trending", bg: "from-emerald-600 to-teal-700", icon: "🥤" },
  { id: "CJ-103", name: "Sunset Projection Lamp", price: 29.99, old: 49.99, tag: "Viral", bg: "from-amber-500 to-orange-600", icon: "🌅" },
  { id: "CJ-104", name: "Pet Hair Self-Cleaning Brush", price: 24.99, old: 44.99, tag: "USA Pick", bg: "from-sky-500 to-blue-700", icon: "🐾" }
];

export default function App() {
  const [c, sC] = useState<any[]>([]);
  const [o, sO] = useState(false);
  const [d, sD] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="bg-slate-900 text-white text-center text-xs py-2 font-medium">
        FREE EXPRESS USA SHIPPING OVER $50 | 30-DAY GUARANTEE
      </div>
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
          <span className="text-2xl font-extrabold text-indigo-600">NEXORA</span>
          <button onClick={() => sO(true)} className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-semibold">
            Cart ({c.length})
          </button>
        </div>
      </header>
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-24 text-center px-4">
        <span className="bg-indigo-600 text-xs font-bold px-3 py-1 rounded-full uppercase">USA Official Store</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold mt-4 mb-4">Upgrade Your Life with Nexora</h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto mb-8">Viral Smart Gadgets & Lifestyle Essentials • Fast 3-5 Day US Delivery</p>
        <a href="#s" className="bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-xl font-bold text-base shadow-lg">Shop Best Sellers</a>
      </section>
      <section id="s" className="max-w-6xl mx-auto p-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Trending in the USA</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {P.map((p) => (
            <div key={p.id} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className={`h-48 bg-gradient-to-br ${p.bg} flex flex-col items-center justify-center text-white relative`}>
                <span className="absolute top-3 left-3 bg-black/40 text-xs px-2.5 py-1 rounded-md font-semibold">{p.tag}</span>
                <span className="text-6xl">{p.icon}</span>
              </div>
              <div className="p-4">
                <div className="text-xs text-amber-500 font-bold mb-1">★★★★★ 4.9 (420+)</div>
                <h3 className="font-bold text-base">{p.name}</h3>
                <p className="text-xs text-emerald-600 my-1 font-medium">✓ Fast US Shipping (3-5 Days)</p>
                <div className="flex gap-2 items-center my-3">
                  <span className="font-extrabold text-xl">${p.price}</span>
                  <span className="text-sm line-through text-slate-400">${p.old}</span>
                </div>
                <button onClick={() => { sC([...c, p]); sO(true); sD(false); }} className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-semibold transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="bg-slate-950 text-slate-400 text-center py-10 text-sm">
        <p className="text-white font-bold text-base">NEXORA USA STORE</p>
        <p className="mt-1">24/7 Support: nexora.usa.help@gmail.com</p>
      </footer>
      {o && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-80 sm:w-96 h-full p-6 overflow-y-auto">
            <div className="flex justify-between border-b pb-4 font-bold text-lg">
              <span>Your Cart ({c.length})</span>
              <button onClick={() => sO(false)}>✕</button>
            </div>
            {d ? (
              <div className="my-10 p-5 bg-emerald-50 rounded-xl text-center">
                <h4 className="font-bold text-emerald-800 text-lg">Order Placed! 🎉</h4>
                <p className="text-sm text-emerald-700 mt-2">Our AI system is routing your order to our US warehouse.</p>
              </div>
            ) : c.length === 0 ? (
              <p className="my-12 text-center text-slate-400">Your cart is empty</p>
            ) : (
              <div className="mt-4 space-y-3">
                {c.map((x, i) => (
                  <div key={i} className="flex justify-between border-b pb-2 text-sm">
                    <span>{x.name}</span>
                    <b>${x.price}</b>
                  </div>
                ))}
                <form onSubmit={(e) => { e.preventDefault(); sD(true); sC([]); }} className="space-y-3 pt-4">
                  <input required type="email" placeholder="Email for tracking" className="w-full border p-2.5 rounded-lg text-sm" />
                  <input required placeholder="Full US Street Address, City, State, ZIP" className="w-full border p-2.5 rounded-lg text-sm" />
                  <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm">Complete Order →</button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

