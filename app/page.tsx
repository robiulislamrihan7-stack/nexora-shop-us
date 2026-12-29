"use client";

import React, { useState, useEffect, useMemo } from "react";

const SCRIPT_HOST = "https://" + "script" + "." + "google" + "." + "com/macros/s/";
const PRODUCTS_API_URL = SCRIPT_HOST + "AKfycbx4l1gK9pE2r8Q7wV3nM6zJ5tY1cR9bN4mK8vL2xP7qW3sF6hD9jG2kL5n/exec";
const ORDERS_API_URL = SCRIPT_HOST + "AKfycbz8mN3pQ7rT2vW9xY4cB6nM1kL5jH8gF3dS7aP2oI9uY4tR6eW1qA8zX5c/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbwME33-8N1O7SJISBe9_lFFkfmVVIV_aI3qhCYOJMKP5KNXNSFnRk9oKrRDLCGz_zPI/exec";
const GUMROAD_FALLBACK_URL = "https://" + "nexora325" + "." + "gumroad" + "." + "com/l/hgact";

interface Product {
  title: string;
  price: string;
  Image: string;
  buy_link: string;
  Images: string;
  description: string;
  Video: string;
}

const SUPPORTED_COUNTRIES = [
  "United States", "United Kingdom", "Germany", "France", "Italy", "Spain",
  "Netherlands", "Belgium", "Austria", "Switzerland", "Sweden", "Norway",
  "Denmark", "Finland", "Ireland", "Poland", "Portugal", "Greece",
  "Czech Republic", "Hungary", "Romania", "Bulgaria", "Croatia", "Slovakia",
  "Slovenia", "Lithuania", "Latvia", "Estonia", "Luxembourg", "Malta", "Cyprus"
];

const FALLBACK_PRODUCTS: Product[] = [
  {
    title: "3-In-1 Magnetic Folding Wireless Charger Station for iPhone & Watch",
    price: "44.99",
    Image: "https://" + "cf" + "." + "cjdropshipping" + "." + "com/17096256/1940258195944.jpg",
    buy_link: GUMROAD_FALLBACK_URL,
    Images: "https://" + "cf" + "." + "cjdropshipping" + "." + "com/17096256/1940258195944.jpg",
    description: "Charge your iPhone, Apple Watch, and AirPods simultaneously with aerospace-grade magnetic alignment and fast Qi2 wireless power.",
    Video: ""
  }
];

function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function SmartVideoPlayer({ videoUrl, poster, className = "" }: { videoUrl: string; poster: string; className?: string }) {
  const cleanUrl = String(videoUrl || "").trim();
  const ytId = getYouTubeId(cleanUrl);
  const ytEmbedBase = "https://" + "www" + "." + "youtube" + "." + "com/embed/";

  if (ytId) {
    return (
      <iframe
        src={ytEmbedBase + ytId + "?autoplay=1&mute=1&loop=1&playlist=" + ytId + "&controls=1&rel=0&modestbranding=1"}
        className={"w-full h-full border-0 " + className}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        title="Product Demo Video"
      />
    );
  }

  if (cleanUrl && /^https?:\/\//i.test(cleanUrl)) {
    return (
      <video
        src={cleanUrl}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        controls
        className={"w-full h-full object-cover " + className}
      />
    );
  }

  return <img src={poster} alt="Product Preview" className={"w-full h-full object-cover " + className} />;
}

export default function NexoraStorePage() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [showCheckout, setShowCheckout] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCountry, setCustomerCountry] = useState("United States");
  const [shippingAddress, setShippingAddress] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");
  const [thankYouLang, setThankYouLang] = useState<"EN" | "DE" | "FR" | "ES">("EN");

  const [showTrackModal, setShowTrackModal] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Welcome to NEXORA GLOBAL 24/7 Concierge! How can we assist you with your order or express US & Europe delivery today?" }
  ]);
  const [chatSending, setChatSending] = useState(false);

  useEffect(() => {
    fetch(PRODUCTS_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.reverse());
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      String(p.title || "").toLowerCase().includes(q) ||
      String(p.description || "").toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const openProductModal = (p: Product, directCheckout = false) => {
    setSelectedProduct(p);
    const imgs = String(p.Images || p.Image || "").split(",").map((s) => s.trim()).filter(Boolean);
    setActiveImage(imgs[0] || p.Image);
    setQuantity(1);
    setPlacedOrderId("");
    setShowCheckout(directCheckout);
  };

  const MAX_DARAZ_QTY = 10;

  const updateDarazQuantity = (nextVal: number) => {
    if (nextVal < 1) setQuantity(1);
    else if (nextVal > MAX_DARAZ_QTY) setQuantity(MAX_DARAZ_QTY);
    else setQuantity(nextVal);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setSubmittingOrder(true);

    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const unitPrice = parseFloat(String(selectedProduct.price || "29.99")) || 29.99;
    const totalSellingPrice = (unitPrice * quantity).toFixed(2);
    const productTitleWithQty = quantity > 1 ? selectedProduct.title + " (Qty: " + quantity + ")" : selectedProduct.title;

    try {
      await fetch(ORDERS_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          customerName,
          customerEmail,
          phone: customerPhone,
          country: customerCountry,
          address: shippingAddress,
          productName: productTitleWithQty,
          sellingPrice: totalSellingPrice,
          quantity
        })
      });
    } catch (err) {}

    setPlacedOrderId(orderId);
    setSubmittingOrder(false);
    const payUrl = selectedProduct.buy_link && selectedProduct.buy_link.startsWith("http")
      ? selectedProduct.buy_link
      : GUMROAD_FALLBACK_URL;
    window.open(payUrl, "_blank", "noopener,noreferrer");
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackOrderId.trim()) return;
    setTrackingLoading(true);
    setTrackResult(null);
    try {
      const res = await fetch(ORDERS_API_URL + "?orderId=" + encodeURIComponent(trackOrderId.trim()));
      const data = await res.json();
      setTrackResult(data);
    } catch (err) {
      setTrackResult({ status: "error", message: "Unable to fetch order right now." });
    }
    setTrackingLoading(false);
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const msg = chatInput.trim();
    if (!msg || chatSending) return;
    setChatMessages((prev) => [...prev, { sender: "user", text: msg }]);
    setChatInput("");
    setChatSending(true);

    try {
      const res = await fetch(WEB_SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: "Website 24/7 Live Support", message: msg })
      });
      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply || "Thank you! Our team is assisting you right away." }
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: "We offer FREE Insured Express Shipping across the USA & All Europe with 7-Day Easy Returns!" }
      ]);
    }
    setChatSending(false);
  };
  return (
    <div className="min-h-screen bg-[#07090E] text-white font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Promo Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 text-black text-center py-2 px-4 text-xs sm:text-sm font-bold tracking-wide">
        ⚡ FLASH SALE: 50% OFF + FREE INSURED EXPRESS SHIPPING TO USA & ALL EUROPE (8–12 DAYS) ⚡
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#07090E]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center font-black text-black text-lg shadow-lg shadow-emerald-500/20">
              N
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wider text-white">NEXORA</span>
              <span className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                GLOBAL
              </span>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search smart tech gadgets, projectors, massagers..."
              className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowTrackModal(true)}
              className="px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-semibold text-gray-200 transition"
            >
              📦 Track Order
            </button>
            <button
              onClick={() => setShowChat(true)}
              className="px-3.5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs sm:text-sm font-bold transition shadow-lg shadow-emerald-500/20"
            >
              💬 24/7 Support
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-4">
          <span>🇺🇸 USA & 🇪🇺 Europe Official Flagship Store</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Next-Gen Smart Gadgets, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Delivered Express.</span>
        </h1>
        <p className="mt-3 text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
          Curated viral electronics tested for quality. Backed by 7-Day Easy Returns & Live Parcel Tracking.
        </p>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading flagship smart gadgets...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p, idx) => {
              const unitPrice = parseFloat(String(p.price || "29.99")) || 29.99;
              const originalPrice = (unitPrice * 2).toFixed(2);
              const soldCount = 1240 + ((idx * 173) % 850);

              return (
                <div
                  key={idx}
                  className="group bg-[#0E121B] border border-white/10 hover:border-emerald-500/50 rounded-3xl overflow-hidden flex flex-col transition-all duration-300 shadow-xl"
                >
                  <div
                    onClick={() => openProductModal(p, false)}
                    className="relative aspect-square bg-black cursor-pointer overflow-hidden"
                  >
                    <SmartVideoPlayer videoUrl={p.Video} poster={p.Image} />
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow">
                      50% OFF
                    </span>
                    <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
                      🔥 {soldCount.toLocaleString()}+ Sold
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2
                        onClick={() => openProductModal(p, false)}
                        className="font-bold text-base sm:text-lg text-white line-clamp-2 cursor-pointer hover:text-emerald-400 transition"
                      >
                        {p.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-gray-400 line-clamp-2">{p.description}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-2xl font-black text-emerald-400">${unitPrice.toFixed(2)}</span>
                        <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
                        <span className="ml-auto text-[11px] text-emerald-300 font-semibold">✓ Free Shipping</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => openProductModal(p, false)}
                          className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-bold text-white transition"
                        >
                          Quick View
                        </button>
                        <button
                          onClick={() => openProductModal(p, true)}
                          className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs sm:text-sm font-black transition shadow-lg shadow-emerald-500/20"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      {/* Quick View & Daraz-Style Checkout Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0E121B] border border-white/15 rounded-3xl max-w-3xl w-full p-5 sm:p-7 relative my-8 shadow-2xl">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-black border border-white/10">
                  {activeImage === "__VIDEO__" ? (
                    <SmartVideoPlayer videoUrl={selectedProduct.Video} poster={selectedProduct.Image} />
                  ) : (
                    <img src={activeImage || selectedProduct.Image} alt={selectedProduct.title} className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {selectedProduct.Video && (
                    <button
                      onClick={() => setActiveImage("__VIDEO__")}
                      className={
                        "w-14 h-14 rounded-xl border-2 flex-shrink-0 bg-emerald-500/20 text-emerald-400 text-[10px] font-black flex items-center justify-center " +
                        (activeImage === "__VIDEO__" ? "border-emerald-400" : "border-white/10")
                      }
                    >
                      ▶ VIDEO
                    </button>
                  )}
                  {String(selectedProduct.Images || selectedProduct.Image || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((imgUrl, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(imgUrl)}
                        className={
                          "w-14 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 " +
                          (activeImage === imgUrl ? "border-emerald-400" : "border-white/10")
                        }
                      >
                        <img src={imgUrl} alt="Thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    50% OFF Flash Deal • In Stock
                  </span>
                  <h3 className="mt-1 text-xl font-black text-white">{selectedProduct.title}</h3>
                  <p className="mt-2 text-xs text-gray-300 leading-relaxed">{selectedProduct.description}</p>

                  <div className="mt-4 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-gray-300 block">Quantity (Max 10)</span>
                      <span className="text-lg font-black text-emerald-400">
                        ${((parseFloat(String(selectedProduct.price || "29.99")) || 29.99) * quantity).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateDarazQuantity(quantity - 1)}
                        disabled={quantity <= 1}
                        className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 font-black text-lg"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-black text-base">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateDarazQuantity(quantity + 1)}
                        disabled={quantity >= MAX_DARAZ_QTY}
                        className="w-8 h-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-30 text-black font-black text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                {!showCheckout ? (
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="mt-5 w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-base transition shadow-lg shadow-emerald-500/25"
                  >
                    Proceed to Express Checkout ({quantity} {quantity > 1 ? "Items" : "Item"}) →
                  </button>
                ) : placedOrderId ? (
                  <div className="mt-4 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40">
                    <div className="flex gap-1.5 mb-2">
                      {(["EN", "DE", "FR", "ES"] as const).map((lng) => (
                        <button
                          key={lng}
                          onClick={() => setThankYouLang(lng)}
                          className={
                            "px-2 py-0.5 rounded text-[10px] font-bold " +
                            (thankYouLang === lng ? "bg-emerald-500 text-black" : "bg-white/10 text-gray-300")
                          }
                        >
                          {lng}
                        </button>
                      ))}
                    </div>
                    <p className="text-sm font-black text-emerald-400">
                      {thankYouLang === "DE"
                        ? "Vielen Dank für Ihre Bestellung!"
                        : thankYouLang === "FR"
                        ? "Merci pour votre commande !"
                        : thankYouLang === "ES"
                        ? "¡Gracias por tu pedido!"
                        : "Thank You! Order Reserved"}
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      Order ID: <span className="font-mono font-bold text-white">{placedOrderId}</span>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleOrderSubmit} className="mt-4 space-y-2.5">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                    <select
                      value={customerCountry}
                      onChange={(e) => setCustomerCountry(e.target.value)}
                      className="w-full bg-[#141926] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
                    >
                      {SUPPORTED_COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c} (FREE Express Shipping)
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      type="text"
                      placeholder="Street Address, City, Postal Code"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                    <button
                      type="submit"
                      disabled={submittingOrder}
                      className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm transition"
                    >
                      {submittingOrder
                        ? "Securing Order..."
                        : "Complete Payment ($" +
                          ((parseFloat(String(selectedProduct.price || "29.99")) || 29.99) * quantity).toFixed(2) +
                          ")"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Track Order Modal */}
      {showTrackModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0E121B] border border-white/15 rounded-3xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowTrackModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-lg font-black text-white">📦 Track Order & 7-Day Returns</h3>
            <form onSubmit={handleTrackOrder} className="mt-4 flex gap-2">
              <input
                required
                type="text"
                placeholder="Enter Order ID (e.g. NX-123456)"
                value={trackOrderId}
                onChange={(e) => setTrackOrderId(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
              >
                {trackingLoading ? "..." : "Track"}
              </button>
            </form>
            {trackResult && (
              <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1">
                <p>
                  <strong>Status:</strong> {trackResult.orderStatus || trackResult.status || "Processing"}
                </p>
                {trackResult.trackingNumber && (
                  <p>
                    <strong>Tracking #:</strong> {trackResult.trackingNumber}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 24/7 Live Support Chat Widget */}
      {showChat && (
        <div className="fixed bottom-5 right-5 z-50 w-80 sm:w-96 bg-[#0E121B] border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-emerald-500 text-black px-4 py-3 flex items-center justify-between font-black text-sm">
            <span>💬 NEXORA 24/7 Concierge</span>
            <button onClick={() => setShowChat(false)}>✕</button>
          </div>
          <div className="p-4 h-64 overflow-y-auto space-y-2.5 text-xs">
            {chatMessages.map((m, idx) => (
              <div
                key={idx}
                className={
                  "p-2.5 rounded-2xl max-w-[85%] " +
                  (m.sender === "user" ? "ml-auto bg-emerald-500 text-black font-semibold" : "bg-white/10 text-gray-200")
                }
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSendChat} className="p-3 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask in English, DE, FR, ES..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              disabled={chatSending}
              className="px-3.5 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
