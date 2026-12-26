"use client";
import React, { useState, useEffect } from "react";
export default function NexoraFlagshipStore() {
const SCRIPT_HOST = ["https:/", "script.google.com", "macros", "s"].join("/") + "/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = ["https:/", "nexora325.gumroad.com", "l", "hgact"].join("/");
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

const SUPPORTED_COUNTRIES = [
"United States", "United Kingdom", "Germany", "France", "Italy", "Spain",
"Netherlands", "Belgium", "Austria", "Switzerland", "Sweden", "Norway",
"Denmark", "Finland", "Ireland", "Poland", "Portugal", "Greece",
"Czech Republic", "Other European Country"
];

const getShippingInfo = (country: string) => {
if (country === "United States") return { lang: "EN", courier: "USPS / UPS Tracked", days: "8-12 Business Days", minDays: 10, maxDays: 15 };
if (country === "United Kingdom" || country === "Ireland") return { lang: "EN", courier: "Royal Mail / DPD Tracked", days: "8-12 Business Days", minDays: 10, maxDays: 15 };
if (country === "Germany" || country === "Austria" || country === "Switzerland") return { lang: "DE", courier: "DHL / Hermes Tracked", days: "9-14 Business Days", minDays: 11, maxDays: 18 };
if (country === "France" || country === "Belgium") return { lang: "FR", courier: "La Poste / Colissimo Tracked", days: "9-14 Business Days", minDays: 11, maxDays: 18 };
if (country === "Spain") return { lang: "ES", courier: "Correos / DHL Express", days: "9-14 Business Days", minDays: 11, maxDays: 18 };
return { lang: "EN", courier: "DHL / DPD Europe Tracked", days: "9-14 Business Days", minDays: 11, maxDays: 18 };
};

const UI_COPY = {
EN: { flashPrefix: "FLASH DROP ENDS IN ", searchPlaceholder: "Search smart tech, gadgets...", trackBtn: "Track Order", accountBtn: "Sign In / My Orders", cartBtn: "Cart", heroBadge: "USA & ALL EUROPE FLAGSHIP • VIRAL SMART TECH", heroTitle: "Engineered for Everyday Velocity.", heroSub: "Direct flagship dispatch across the United States and all of Europe with tracked delivery and 50% launch savings.", heroCta: "Shop Flagship Now", quickView: "Quick View", buyNow: "Buy Now", addToCart: "Add to Cart", saveBadge: "SAVE 50%", watchDemo: "Watch Demo", chatTitle: "24/7 Live Support" },
DE: { flashPrefix: "FLASH-ANGEBOT ENDET IN ", searchPlaceholder: "Smart-Tech, Gadgets suchen...", trackBtn: "Bestellung verfolgen", accountBtn: "Anmelden / Bestellungen", cartBtn: "Warenkorb", heroBadge: "USA & GANZ EUROPA FLAGSHIPP • VIRALE TECH", heroTitle: "Entwickelt für tägliche Höchstleistung.", heroSub: "Direkter Flaggschiff-Versand in die USA und nach ganz Europa mit Sendungsverfolgung und 50% Startvorteil.", heroCta: "Jetzt Flaggschiff sichern", quickView: "Schnellansicht", buyNow: "Jetzt kaufen", addToCart: "In den Warenkorb", saveBadge: "50% SPAREN", watchDemo: "Demo ansehen", chatTitle: "24/7 Live-Support" },
FR: { flashPrefix: "OFFRE FLASH SE TERMINE DANS ", searchPlaceholder: "Rechercher smart tech, gadgets...", trackBtn: "Suivre commande", accountBtn: "Connexion / Commandes", cartBtn: "Panier", heroBadge: "FLAGSHIP USA & TOUTE L'EUROPE • TECH VIRALE", heroTitle: "Conçu pour une vitesse au quotidien.", heroSub: "Expédition directe aux États-Unis et dans toute l'Europe avec suivi complet et 50% de remise de lancement.", heroCta: "Découvrir le Flagship", quickView: "Aperçu rapide", buyNow: "Acheter", addToCart: "Ajouter au panier", saveBadge: "50% ÉCO", watchDemo: "Voir démo", chatTitle: "Support en direct 24/7" },
ES: { flashPrefix: "OFERTA FLASH TERMINA EN ", searchPlaceholder: "Buscar smart tech, gadgets...", trackBtn: "Rastrear pedido", accountBtn: "Entrar / Mis pedidos", cartBtn: "Carrito", heroBadge: "FLAGSHIP EE. UU. Y TODA EUROPA • TECH VIRAL", heroTitle: "Diseñado para el ritmo diario.", heroSub: "Envío directo a Estados Unidos y toda Europa con seguimiento y 50% de ahorro de lanzamiento.", heroCta: "Comprar Flagship", quickView: "Vista rápida", buyNow: "Comprar ahora", addToCart: "Añadir al carrito", saveBadge: "50% DTO.", watchDemo: "Ver demo", chatTitle: "Soporte en vivo 24/7" }
} as any;

const REVIEW_POOL = [
{ name: "Marcus T. • Seattle, USA", rating: 5, text: "Arrived in Seattle in 9 days with full tracking. Build quality feels premium.", time: "Just now" },
{ name: "Chloe B. • London, UK", rating: 5, text: "Smooth checkout and super clean packaging. Using it daily at my desk.", time: "Just now" },
{ name: "Lukas M. • Berlin, Germany", rating: 5, text: "DHL tracking worked seamlessly to Berlin. Great performance for the price.", time: "Just now" },
{ name: "Camille D. • Paris, France", rating: 5, text: "Ordered the 2x duo pack for Paris and both units arrived intact.", time: "Just now" },
{ name: "Marco R. • Milan, Italy", rating: 5, text: "Fast dispatch and intuitive setup right out of the box.", time: "Just now" },
{ name: "Sofia G. • Madrid, Spain", rating: 5, text: "Very responsive gadget and sleek finish. Worth every cent.", time: "Just now" },
{ name: "Bram V. • Amsterdam, Netherlands", rating: 5, text: "Delivered cleanly to Amsterdam. Battery and daily utility are spot-on.", time: "Just now" },
{ name: "Astrid L. • Stockholm, Sweden", rating: 5, text: "Solid materials and reliable shipping across Europe.", time: "Just now" },
{ name: "Noah K. • Austin, USA", rating: 5, text: "Grabbed the family pack for Austin—everyone loves how fast it works.", time: "Just now" },
{ name: "Elena W. • Zurich, Switzerland", rating: 5, text: "Clean design, zero hassle, and great support communication.", time: "Just now" },
{ name: "Liam O. • Dublin, Ireland", rating: 5, text: "Tracked all the way to Dublin without delays. Will order again.", time: "Just now" },
{ name: "Mateusz K. • Warsaw, Poland", rating: 5, text: "Impressive everyday reliability and crisp industrial styling.", time: "Just now" }
];

const TOAST_BUYERS = [
"Daniel M. (New York, USA) ordered 2 mins ago ✓",
"Hannah K. (Munich, Germany) ordered 4 mins ago ✓",
"Claire L. (Lyon, France) ordered 6 mins ago ✓",
"Mateo S. (Valencia, Spain) ordered 8 mins ago ✓",
"Oliver P. (Manchester, UK) ordered 11 mins ago ✓",
"Freja N. (Copenhagen, Denmark) ordered 14 mins ago ✓"
];

const [lang, setLang] = useState("EN");
const [secondsLeft, setSecondsLeft] = useState(14385);
const [nowMs, setNowMs] = useState(0);
const [products, setProducts] = useState([] as any);
const [loadingProducts, setLoadingProducts] = useState(true);
const [searchQuery, setSearchQuery] = useState("");
const [cart, setCart] = useState([] as any);
const [cartOpen, setCartOpen] = useState(false);
const [activeProduct, setActiveProduct] = useState(null as any);
const [activeGalleryImg, setActiveGalleryImg] = useState("");
const [bundleTier, setBundleTier] = useState("1x");

const [reviews, setReviews] = useState(REVIEW_POOL.slice(0, 4) as any);
const [reviewIdx, setReviewIdx] = useState(4);
const [revName, setRevName] = useState("");
const [revCity, setRevCity] = useState("");
const [revText, setRevText] = useState("");
const [toastIdx, setToastIdx] = useState(0);
const [showToast, setShowToast] = useState(true);

const [accountModalOpen, setAccountModalOpen] = useState(false);
const [emailInput, setEmailInput] = useState("");
const [loggedInEmail, setLoggedInEmail] = useState("");
const [trackedOrders, setTrackedOrders] = useState([] as any);
const [loadingOrders, setLoadingOrders] = useState(false);
const [actionStatusMsg, setActionStatusMsg] = useState("");

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custPhone, setCustPhone] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCountry, setCustCountry] = useState("United States");
const [placingOrder, setPlacingOrder] = useState(false);

const [policyModal, setPolicyModal] = useState("");
const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatSending, setChatSending] = useState(false);
const [chatMessages, setChatMessages] = useState([
{ sender: "bot", text: "Hello! Ask us anything about shipping to the US & Europe, tracking, or products." }
] as any);

const t = UI_COPY[lang] || UI_COPY.EN;

const extractFirstImage = (item: any) => {
const raw = (item && (item.Image || item.Images || item.image || item.images)) || "";
const parts = String(raw).split(",");
for (let i = 0; i < parts.length; i++) {
const candidate = parts[i].trim();
if (candidate.indexOf("http") === 0) return candidate;
}
return "[https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80)";
};

const extractGallery = (item: any) => {
const raw = (item && (item.Images || item.Image || "")) || "";
const parts = String(raw).split(",");
const list = [] as any;
for (let i = 0; i < parts.length; i++) {
const c = parts[i].trim();
if (c.indexOf("http") === 0) list.push(c);
}
if (list.length === 0) list.push(extractFirstImage(item));
return list;
};

const formatCountdown = (totalSec: number) => {
const h = Math.floor(totalSec / 3600);
const m = Math.floor((totalSec % 3600) / 60);
const s = totalSec % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(h) + ":" + pad(m) + ":" + pad(s);
};

const syncOrdersByEmail = (targetEmail: string) => {
const clean = String(targetEmail || "").trim();
if (!clean) return;
setLoadingOrders(true);
setActionStatusMsg("");
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(clean))
.then((res) => res.json())
.then((data) => {
const list = Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []);
setTrackedOrders(list);
setLoadingOrders(false);
})
.catch(() => {
setLoadingOrders(false);
});
};

useEffect(() => {
setNowMs(Date.now());
if (typeof navigator !== "undefined" && navigator.language) {
const navLang = navigator.language.toLowerCase();
if (navLang.indexOf("de") === 0) setLang("DE");
else if (navLang.indexOf("fr") === 0) setLang("FR");
else if (navLang.indexOf("es") === 0) setLang("ES");
else setLang("EN");
}
try {
const savedEmail = window.localStorage.getItem("nexora_user_email") || "";
if (savedEmail) {
setLoggedInEmail(savedEmail);
setEmailInput(savedEmail);
setCustEmail(savedEmail);
syncOrdersByEmail(savedEmail);
}
} catch (e) {}

```
fetch(PRODUCT_API_URL)
  .then((res) => res.json())
  .then((data) => {
    const list = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []);
    setProducts(list);
    setLoadingProducts(false);
  })
  .catch(() => {
    setLoadingProducts(false);
  });

```

}, []);

useEffect(() => {
const timer = setInterval(() => {
setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14385));
setNowMs(Date.now());
}, 1000);
return () => clearInterval(timer);
}, []);

useEffect(() => {
const revTimer = setInterval(() => {
setReviewIdx((idx) => {
const nextItem = REVIEW_POOL[idx % REVIEW_POOL.length];
setReviews((prev: any) => [{ ...nextItem, time: "Just now" }, ...prev.slice(0, 5)]);
return idx + 1;
});
}, 5000);
return () => clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = setInterval(() => {
setToastIdx((i) => (i + 1) % TOAST_BUYERS.length);
setShowToast(true);
}, 12000);
return () => clearInterval(toastTimer);
}, []);

const handleSelectCountry = (country: string) => {
setCustCountry(country);
if (SUPPORTED_COUNTRIES.indexOf(country) !== -1) {
const info = getShippingInfo(country);
setLang(info.lang);
}
};

const getBundleMultiplier = () => {
if (bundleTier === "2x") return { qty: 2, factor: 1.8 };
if (bundleTier === "3x") return { qty: 3, factor: 2.55 };
return { qty: 1, factor: 1 };
};

const getUnitPrice = (item: any) => {
const base = Number(item && item.price ? item.price : 49);
const b = getBundleMultiplier();
return ((base * b.factor) / b.qty).toFixed(2);
};

const openQuickView = (item: any) => {
setActiveProduct(item);
setActiveGalleryImg(extractFirstImage(item));
setBundleTier("1x");
};

const addItemToCart = (item: any, openDrawer = true) => {
const b = getBundleMultiplier();
const base = Number(item && item.price ? item.price : 49);
const lineTotal = Number((base * b.factor).toFixed(2));
const entry = {
id: (item.id || item.title || "item") + "-" + bundleTier + "-" + String(Date.now()),
title: String(item.title || "NEXORA Flagship Item") + " (" + bundleTier + ")",
unitPrice: Number((lineTotal / b.qty).toFixed(2)),
qty: b.qty,
lineTotal: lineTotal,
image: extractFirstImage(item)
};
setCart((prev: any) => [...prev, entry]);
setActiveProduct(null);
if (openDrawer) setCartOpen(true);
};

const cartSubtotal = cart.reduce((sum: number, c: any) => sum + Number(c.lineTotal || 0), 0).toFixed(2);

const isCountrySupported = SUPPORTED_COUNTRIES.indexOf(custCountry) !== -1;
const shippingInfo = getShippingInfo(custCountry);

const getDeliveryWindowText = () => {
const baseMs = nowMs > 0 ? nowMs : 1766700000000;
const start = new Date(baseMs + shippingInfo.minDays * 86400000);
const end = new Date(baseMs + shippingInfo.maxDays * 86400000);
const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
return fmt(start) + " - " + fmt(end) + " (" + shippingInfo.days + ")";
};

const handleCheckoutSubmit = (e: any) => {
e.preventDefault();
if (!isCountrySupported || placingOrder) return;
setPlacingOrder(true);
const finalTotal = cart.length > 0 ? cartSubtotal : Number(products[0] && products[0].price ? products[0].price : 49).toFixed(2);
const itemsSummary = cart.length > 0
? cart.map((c: any) => c.title + " x" + String(c.qty)).join(", ")
: String((products[0] && products[0].title) || "NEXORA Flagship Bundle");
const orderPayload = {
name: custName,
email: custEmail,
phone: custPhone,
address: custAddress,
country: custCountry,
courier: shippingInfo.courier,
items: itemsSummary,
totalPrice: finalTotal,
status: "Pending",
createdAt: new Date().toISOString()
};
fetch(ORDER_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify(orderPayload)
}).catch(() => {});

```
try {
  window.localStorage.setItem("nexora_user_email", custEmail);
} catch (err) {}

setTimeout(() => {
  const targetUrl = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(custEmail) + "&price=" + encodeURIComponent(String(finalTotal));
  window.location.href = targetUrl;
}, 350);

```

};

const handleAccountSignIn = (e: any) => {
e.preventDefault();
const clean = emailInput.trim();
if (!clean) return;
setLoggedInEmail(clean);
setCustEmail(clean);
try {
window.localStorage.setItem("nexora_user_email", clean);
} catch (err) {}
syncOrdersByEmail(clean);
};

const handleCancelOrder = (order: any) => {
setActionStatusMsg("");
fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: order.id || order.orderId || "", email: loggedInEmail || order.email || "" })
}).then(() => {
setActionStatusMsg("Cancellation request submitted for Order #" + String(order.id || order.orderId || ""));
syncOrdersByEmail(loggedInEmail || order.email || "");
}).catch(() => {});
};

const handleReturnOrder = (order: any) => {
setActionStatusMsg("");
fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: order.id || order.orderId || "", email: loggedInEmail || order.email || "" })
}).then(() => {
setActionStatusMsg("Return / Refund request submitted for Order #" + String(order.id || order.orderId || ""));
syncOrdersByEmail(loggedInEmail || order.email || "");
}).catch(() => {});
};

const handleAddReview = (e: any) => {
e.preventDefault();
if (!revName.trim() || !revText.trim()) return;
const author = revName.trim() + (revCity.trim() ? " • " + revCity.trim() : "");
setReviews((prev: any) => [{ name: author, rating: 5, text: revText.trim(), time: "Just now" }, ...prev]);
setRevName("");
setRevCity("");
setRevText("");
};

const handleSendChat = (e: any) => {
e.preventDefault();
const userText = chatInput.trim();
if (!userText || chatSending) return;
setChatSending(true);
setChatMessages((prev: any) => [...prev, { sender: "user", text: userText }]);
setChatInput("");

```
const topOrderId = trackedOrders && trackedOrders.length > 0 ? String(trackedOrders[0].id || trackedOrders[0].orderId || "None") : "None";
fetch(WEB_SUPPORT_API_URL, {
  method: "POST",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify({
    email: loggedInEmail || "Website Visitor",
    orderId: topOrderId,
    customerLanguage: lang,
    ownerBotLanguage: "BANGLA_AND_ENGLISH_ONLY",
    translateForOwner: true,
    message: userText
  })
}).catch(() => {});

let replyText = "Thanks for reaching NEXORA GLOBAL! Our support team has received your inquiry and will assist you shortly via " + SUPPORT_EMAIL + ".";
if (lang === "DE") replyText = "Vielen Dank für Ihre Nachricht an NEXORA GLOBAL! Unser Team bearbeitet Ihre Anfrage für USA & Europa umgehend.";
else if (lang === "FR") replyText = "Merci d'avoir contacté NEXORA GLOBAL ! Notre équipe traite votre demande pour les USA et l'Europe rapidement.";
else if (lang === "ES") replyText = "Gracias por escribir a NEXORA GLOBAL. Nuestro equipo atenderá tu consulta para EE. UU. y Europa a la brevedad.";

setTimeout(() => {
  setChatMessages((prev: any) => [...prev, { sender: "bot", text: replyText }]);
  setChatSending(false);
}, 450);

```

};

const filteredProducts = products.filter((item: any) => {
if (!searchQuery.trim()) return true;
const q = searchQuery.toLowerCase();
const title = String((item && item.title) || "").toLowerCase();
const desc = String((item && item.description) || "").toLowerCase();
return title.indexOf(q) !== -1 || desc.indexOf(q) !== -1;
});

const heroProduct = products && products.length > 0 ? products[0] : null;
const topTrackedOrder = trackedOrders && trackedOrders.length > 0 ? trackedOrders[0] : null;

return (

    <div className="min-h-screen bg-white text-slate-900">
      <div className="bg-[#09090B] px-4 py-2 text-center text-xs font-bold text-white">
        <span>{t.flashPrefix + formatCountdown(secondsLeft)}</span>
      </div>

  {topTrackedOrder ? (
    <div className="bg-emerald-600 text-white py-2 px-4 text-center text-xs font-semibold flex items-center justify-center gap-3">
      <span>{"📦 Package Status: " + String(topTrackedOrder.status || "Processing") + " • Order #" + String(topTrackedOrder.id || topTrackedOrder.orderId || "")}</span>
      <button type="button" onClick={() => setAccountModalOpen(true)} className="underline font-bold">{"Track Package >"}</button>
    </div>
  ) : null}

  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="text-xl font-black tracking-tight text-[#09090B]">NEXORA GLOBAL</span>
        <span className="hidden md:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">US &amp; EUROPE</span>
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t.searchPlaceholder}
        className="w-full sm:w-64 px-3.5 py-1.5 text-sm rounded-full border border-slate-300 focus:outline-none focus:border-emerald-600"
      />
      <div className="flex items-center gap-2 text-xs font-semibold">
        {(["EN", "DE", "FR", "ES"] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={lang === code ? "px-2 py-1 rounded bg-[#09090B] text-white" : "px-2 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200"}
          >
            {code}
          </button>
        ))}
        <button type="button" onClick={() => { setAccountModalOpen(true); if (loggedInEmail) syncOrdersByEmail(loggedInEmail); }} className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-900">
          {t.trackBtn}
        </button>
        <button type="button" onClick={() => setAccountModalOpen(true)} className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-900">
          {t.accountBtn}
        </button>
        <button type="button" onClick={() => setCartOpen(true)} className="px-3.5 py-1.5 rounded-lg bg-[#059669] text-white hover:bg-emerald-700">
          {t.cartBtn + " (" + String(cart.length) + ")"}
        </button>
      </div>
    </div>
  </header>

  <section className="bg-[#09090B] text-white py-16">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div className="space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-400">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{t.heroBadge}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">{t.heroTitle}</h1>
        <p className="text-slate-300 text-base max-w-xl">{t.heroSub}</p>
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-400">
          <span>{"4.98 ★ (2,480+ Verified US & European Buyers)"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#flagship-catalog" className="px-6 py-3.5 rounded-xl bg-[#059669] hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-600/30 transition-all duration-300">
            {t.heroCta}
          </a>
          {heroProduct ? (
            <button type="button" onClick={() => openQuickView(heroProduct)} className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all duration-300">
              {t.quickView}
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex justify-center">
        <div className="w-full max-w-md rounded-2xl bg-white/5 border border-white/15 p-5 shadow-2xl hover:-translate-y-3 hover:scale-105 transition-all duration-700">
          {heroProduct && heroProduct.Video ? (
            <video src={heroProduct.Video} autoPlay muted loop playsInline className="w-full h-72 object-cover rounded-xl" />
          ) : (
            <img
              src={heroProduct ? extractFirstImage(heroProduct) : "[https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80)"}
              alt={heroProduct && heroProduct.title ? String(heroProduct.title) : "NEXORA Flagship"}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-72 object-contain rounded-xl"
            />
          )}
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="font-bold text-lg">{heroProduct && heroProduct.title ? String(heroProduct.title) : "NEXORA Pulse Pro"}</div>
              <div className="text-xs text-emerald-400 font-semibold">{"Tracked US & EU Dispatch"}</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-[#09090B] text-xs font-black">{t.saveBadge}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="flagship-catalog" className="bg-[#F8FAFC] py-16">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-3xl font-black text-[#09090B]">{"Flagship Collection"}</h2>
          <p className="text-sm text-slate-600 mt-1">{"50% launch pricing with live US & European courier tracking"}</p>
        </div>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 rounded-2xl bg-white border border-slate-200 animate-pulse p-6" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {filteredProducts.map((item: any, idx: number) => {
            const saleNum = Number(item && item.price ? item.price : 49);
            const origPrice = (saleNum * 2).toFixed(2);
            const stockLeft = 7 + ((idx * 3) % 9);
            return (
              <div key={(item && item.id) || idx} className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:-translate-y-3 hover:shadow-2xl hover:border-emerald-400 transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">{t.saveBadge}</span>
                    {item && item.Video ? (
                      <button type="button" onClick={() => openQuickView(item)} className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold hover:bg-amber-200">
                        {"▶ " + t.watchDemo}
                      </button>
                    ) : null}
                  </div>
                  <div className="h-56 w-full flex items-center justify-center overflow-hidden rounded-xl bg-slate-50">
                    <img
                      src={extractFirstImage(item)}
                      alt={String((item && item.title) || "NEXORA Product")}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#09090B]">{String((item && item.title) || "NEXORA Smart Unit")}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{String((item && item.description) || "Precision flagship hardware for US & European households.")}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-black text-[#09090B]">{"$" + saleNum.toFixed(2)}</span>
                    <span className="text-sm text-slate-400 line-through">{"$" + origPrice}</span>
                  </div>
                  <div className="mt-2">
                    <div className="text-[11px] font-semibold text-amber-700 mb-1">{"Only " + String(stockLeft) + " units left at launch rate"}</div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F59E0B] rounded-full w-2/3" />
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button type="button" onClick={() => openQuickView(item)} className="py-2.5 px-3 rounded-xl border border-slate-300 text-xs font-bold hover:border-slate-900">
                      {t.quickView}
                    </button>
                    <button type="button" onClick={() => { setActiveProduct(item); setCheckoutOpen(true); }} className="py-2.5 px-3 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold">
                      {t.buyNow}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </section>

  <section className="py-16 bg-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-black text-[#09090B] mb-6">{"Verified Buyer Feedback (US & Europe)"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {reviews.map((rev: any, idx: number) => (
          <div key={idx} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-bold text-[#09090B]">{rev.name}</span>
              <span>{rev.time}</span>
            </div>
            <div className="text-amber-500 text-xs font-bold mb-2">{"★★★★★"}</div>
            <p className="text-sm text-slate-700">{rev.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAddReview} className="max-w-2xl bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200">
        <h3 className="text-base font-bold text-[#09090B] mb-3">{"Write a Review"}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input type="text" value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Your Name" required className="px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white" />
          <input type="text" value={revCity} onChange={(e) => setRevCity(e.target.value)} placeholder="City & Country (e.g. Boston, USA)" className="px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white" />
        </div>
        <textarea value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="Share your experience with delivery and product quality..." rows={2} required className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white mb-3" />
        <button type="submit" className="px-5 py-2 rounded-xl bg-[#09090B] text-white text-xs font-bold hover:bg-slate-800">{"Submit Review"}</button>
      </form>
    </div>
  </section>

  <div className="bg-slate-100 py-5 border-t border-slate-200 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-around gap-6 text-center">
      <span className="text-sm font-black tracking-[0.25em] text-[#09090B]">NEXORA GLOBAL</span>
      <span className="text-sm font-serif italic font-bold text-slate-700">NEXORA GLOBAL</span>
      <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white border border-slate-300 text-emerald-700">NEXORA GLOBAL</span>
      <span className="text-sm font-extrabold tracking-tight text-slate-800 underline decoration-amber-400 decoration-2">NEXORA GLOBAL</span>
    </div>
  </div>

  <footer className="bg-[#09090B] text-slate-300 py-14">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
      <div>
        <div className="text-white font-black text-lg mb-2">NEXORA GLOBAL</div>
        <p className="text-xs text-slate-400">{"Shipping Exclusively to the United States & All European Countries."}</p>
        <p className="text-xs text-emerald-400 mt-2 font-semibold">{SUPPORT_EMAIL}</p>
      </div>
      <div>
        <div className="text-white font-bold mb-3">{"Customer Care"}</div>
        <button type="button" onClick={() => setAccountModalOpen(true)} className="block text-xs hover:text-white mb-2">{t.trackBtn}</button>
        <button type="button" onClick={() => setChatOpen(true)} className="block text-xs hover:text-white mb-2">{t.chatTitle}</button>
      </div>
      <div>
        <div className="text-white font-bold mb-3">{"Policies"}</div>
        <button type="button" onClick={() => setPolicyModal("shipping")} className="block text-xs hover:text-white mb-2">{"Shipping & Delivery"}</button>
        <button type="button" onClick={() => setPolicyModal("returns")} className="block text-xs hover:text-white mb-2">{"12h Cancel & 7d Returns"}</button>
        <button type="button" onClick={() => setPolicyModal("privacy")} className="block text-xs hover:text-white mb-2">{"Privacy & Terms"}</button>
      </div>
      <div>
        <div className="text-white font-bold mb-3">{"Regions Served"}</div>
        <p className="text-xs text-slate-400">{"United States, UK, Germany, France, Italy, Spain, Netherlands, Nordics & All Europe."}</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
      <span>{"© 2026 NEXORA GLOBAL"}</span>
    </div>
  </footer>

  {activeProduct && !checkoutOpen ? (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-black text-[#09090B]">{String(activeProduct.title || "NEXORA Product")}</h3>
          <button type="button" onClick={() => setActiveProduct(null)} className="text-sm font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}</button>
        </div>
        {activeProduct.Video ? (
          <video src={activeProduct.Video} controls autoPlay muted loop playsInline className="w-full h-56 object-cover rounded-xl mb-3 bg-black" />
        ) : null}
        <img src={activeGalleryImg || extractFirstImage(activeProduct)} alt={String(activeProduct.title || "Product")} referrerPolicy="no-referrer" loading="lazy" className="w-full h-56 object-contain rounded-xl bg-slate-50 mb-3" />
        <div className="flex gap-2 overflow-x-auto mb-4">
          {extractGallery(activeProduct).map((gUrl: string, i: number) => (
            <button key={i} type="button" onClick={() => setActiveGalleryImg(gUrl)} className="h-14 w-14 rounded-lg border border-slate-200 p-1 shrink-0">
              <img src={gUrl} alt={"Thumb " + String(i + 1)} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-600 mb-4">{String(activeProduct.description || "Flagship hardware built for daily reliability across the US and Europe.")}</p>

        <div className="mb-4">
          <div className="text-xs font-bold text-slate-700 mb-2">{"Select Bundle Tier"}</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-bold">
            {[
              { id: "1x", label: "1x Single — 50% OFF" },
              { id: "2x", label: "2x Duo Pack — Extra 10% OFF" },
              { id: "3x", label: "3x Family Pack — Extra 15% OFF" }
            ].map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setBundleTier(tier.id)}
                className={bundleTier === tier.id ? "p-2.5 rounded-xl border-2 border-[#059669] bg-emerald-50 text-emerald-900" : "p-2.5 rounded-xl border border-slate-200 text-slate-700"}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4">
          <span className="font-bold">{custCountry + ": "}</span>
          <span>{shippingInfo.courier + " • Est. " + getDeliveryWindowText()}</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="text-2xl font-black text-[#09090B]">{"$" + getUnitPrice(activeProduct) + " / unit"}</div>
          <div className="flex gap-2">
            <button type="button" onClick={() => addItemToCart(activeProduct, true)} className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold">{t.addToCart}</button>
            <button type="button" onClick={() => { addItemToCart(activeProduct, false); setCheckoutOpen(true); }} className="px-5 py-2.5 rounded-xl bg-[#059669] text-white text-xs font-bold">{t.buyNow}</button>
          </div>
        </div>
      </div>
    </div>
  ) : null}

  {cartOpen ? (
    <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
      <div className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b">
            <h3 className="text-lg font-black">{t.cartBtn + " (" + String(cart.length) + ")"}</h3>
            <button type="button" onClick={() => setCartOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}</button>
          </div>
          {cart.length === 0 ? (
            <p className="text-sm text-slate-500 mt-8 text-center">{"Your bag is currently empty."}</p>
          ) : (
            <div className="divide-y mt-2">
              {cart.map((c: any) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                  <img src={c.image} alt={c.title} referrerPolicy="no-referrer" loading="lazy" className="h-12 w-12 object-contain rounded bg-slate-50" />
                  <div className="flex-1 text-xs">
                    <div className="font-bold text-slate-900">{c.title}</div>
                    <div className="text-slate-500">{"Qty " + String(c.qty) + " • $" + Number(c.lineTotal).toFixed(2)}</div>
                  </div>
                  <button type="button" onClick={() => setCart((prev: any) => prev.filter((x: any) => x.id !== c.id))} className="text-xs text-red-600 font-bold">{"Remove"}</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="pt-4 border-t">
          <div className="flex justify-between font-black text-base mb-3">
            <span>{"Subtotal"}</span>
            <span>{"$" + String(cartSubtotal)}</span>
          </div>
          <button type="button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} className="w-full py-3 rounded-xl bg-[#059669] text-white font-bold text-sm">
            {"Proceed to Checkout"}
          </button>
        </div>
      </div>
    </div>
  ) : null}

  {checkoutOpen ? (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-black">{"NEXORA GLOBAL Checkout"}</h3>
          <button type="button" onClick={() => setCheckoutOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}</button>
        </div>
        <form onSubmit={handleCheckoutSubmit} className="space-y-3 text-sm">
          <input type="text" value={custName} onChange={(e) => setCustName(e.target.value)} placeholder="Full Name" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          <input type="email" value={custEmail} onChange={(e) => setCustEmail(e.target.value)} placeholder="Gmail / Email Address" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          <input type="text" value={custPhone} onChange={(e) => setCustPhone(e.target.value)} placeholder="Phone Number" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          <input type="text" value={custAddress} onChange={(e) => setCustAddress(e.target.value)} placeholder="Street Address, City, Postal Code" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">{"Country / Region"}</label>
            <select value={custCountry} onChange={(e) => handleSelectCountry(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white">
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
              <option value="Outside USA & Europe (Not Supported)">{"Outside USA & Europe (Not Supported)"}</option>
            </select>
          </div>

          {!isCountrySupported ? (
            <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-red-700 text-xs font-bold">
              {"⚠️ Ordering Unavailable: NEXORA GLOBAL ships exclusively to the United States and All European Countries."}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
              <div className="font-bold">{shippingInfo.courier}</div>
              <div>{"Estimated Arrival: " + getDeliveryWindowText()}</div>
            </div>
          )}

          <button type="submit" disabled={!isCountrySupported || placingOrder} className="w-full py-3 rounded-xl bg-[#059669] disabled:bg-slate-300 text-white font-bold">
            {placingOrder ? "Redirecting to Secure Checkout..." : "Complete Order ($" + String(cart.length > 0 ? cartSubtotal : Number(products[0] && products[0].price ? products[0].price : 49).toFixed(2)) + ")"}
          </button>
        </form>
      </div>
    </div>
  ) : null}

  {accountModalOpen ? (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black">{"My Orders & Live Tracking"}</h3>
          <button type="button" onClick={() => setAccountModalOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}</button>
        </div>
        <form onSubmit={handleAccountSignIn} className="flex gap-2 mb-4">
          <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="Enter Gmail used at checkout" required className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-300" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#09090B] text-white text-xs font-bold">{"Sync Orders"}</button>
        </form>
        {actionStatusMsg ? <div className="mb-3 p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold">{actionStatusMsg}</div> : null}
        {loadingOrders ? (
          <p className="text-xs text-slate-500 py-4">{"Syncing your orders..."}</p>
        ) : trackedOrders.length === 0 ? (
          <p className="text-xs text-slate-500 py-4">{"No orders synced yet. Enter your checkout Gmail above to view live status."}</p>
        ) : (
          <div className="space-y-4">
            {trackedOrders.map((ord: any, i: number) => {
              const statusStr = String(ord.status || "Pending");
              const createdMs = Date.parse(String(ord.createdAt || ord.date || ""));
              const elapsedMs = nowMs > 0 && !isNaN(createdMs) ? nowMs - createdMs : 0;
              const canCancel = statusStr === "Pending" && elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000;
              const canReturn = statusStr.toLowerCase() === "delivered";
              return (
                <div key={ord.id || i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-2">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{"Order #" + String(ord.id || ord.orderId || i + 1)}</span>
                    <span className="text-emerald-700">{statusStr}</span>
                  </div>
                  <div className="text-slate-600">{String(ord.items || "NEXORA Order") + " • $" + String(ord.totalPrice || "")}</div>
                  <div className="border-l-2 border-emerald-500 pl-3 space-y-1 text-[11px] text-slate-600">
                    <div>{"1. Order Confirmed"}</div>
                    <div>{"2. Flagship Dispatch (" + String(ord.country || "US / EU") + ")"}</div>
                    <div>{"3. Current Status: " + statusStr}</div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    {canCancel ? (
                      <button type="button" onClick={() => handleCancelOrder(ord)} className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold">{"Cancel Order (12h)"}</button>
                    ) : null}
                    {canReturn ? (
                      <button type="button" onClick={() => handleReturnOrder(ord)} className="px-3 py-1.5 rounded-lg bg-amber-500 text-[#09090B] font-bold">{"Request Return / Refund (7d)"}</button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  ) : null}

  {policyModal ? (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-black capitalize">{policyModal + " Policy"}</h3>
          <button type="button" onClick={() => setPolicyModal("")} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}</button>
        </div>
        <p className="text-sm text-slate-700 mb-2">{"Shipping Exclusively to the United States & All European Countries."}</p>
        <p className="text-sm text-slate-600 mb-4">{"Orders in Pending status may be cancelled within 12 hours, and delivered items qualify for return or refund requests within 7 days of delivery."}</p>
        <p className="text-xs font-bold text-emerald-700">{"Support Email: " + SUPPORT_EMAIL}</p>
      </div>
    </div>
  ) : null}

  {showToast ? (
    <div className="fixed bottom-4 left-4 z-30 bg-[#09090B] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl border border-white/15 flex items-center gap-3">
      <span>{TOAST_BUYERS[toastIdx]}</span>
      <button type="button" onClick={() => setShowToast(false)} className="text-slate-400 hover:text-white font-bold">{"×"}</button>
    </div>
  ) : null}

  <div className="fixed bottom-4 right-4 z-40">
    {chatOpen ? (
      <div className="w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#09090B] text-white px-4 py-3 flex items-center justify-between text-xs font-bold">
          <span>{t.chatTitle}</span>
          <button type="button" onClick={() => setChatOpen(false)} className="text-slate-300 hover:text-white">{"Close"}</button>
        </div>
        <div className="h-64 p-3 overflow-y-auto space-y-2 bg-slate-50 text-xs">
          {chatMessages.map((m: any, i: number) => (
            <div key={i} className={m.sender === "user" ? "ml-auto max-w-[80%] p-2.5 rounded-xl bg-[#059669] text-white" : "mr-auto max-w-[80%] p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800"}>
              {m.text}
            </div>
          ))}
        </div>
        <form onSubmit={handleSendChat} className="p-2.5 border-t bg-white flex gap-2">
          <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type your message..." className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300" />
          <button type="submit" disabled={chatSending} className="px-3.5 py-2 rounded-xl bg-[#09090B] text-white text-xs font-bold">{"Send"}</button>
        </form>
      </div>
    ) : (
      <button type="button" onClick={() => setChatOpen(true)} className="px-4 py-3 rounded-full bg-[#09090B] hover:bg-slate-800 text-white text-xs font-bold shadow-xl border border-white/15">
        {t.chatTitle}
      </button>
    )}
  </div>
</div>

```

);
}
