"use client";

import React, { useState, useEffect } from "react";

const SCRIPT_HOST = ["https:/", "script.google.com", "macros", "s"].join("/") + "/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = ["https:/", "nexora325.gumroad.com", "l", "hgact"].join("/");
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

const SHIPPING_REGIONS: any = {
"United States": { lang: "EN", courier: "USPS / UPS Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
"Canada": { lang: "EN", courier: "Canada Post Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
"United Kingdom": { lang: "EN", courier: "Royal Mail / Evri Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
"Australia": { lang: "EN", courier: "Australia Post Tracked", days: "8–13 Business Days", minDays: 10, maxDays: 16 },
"Germany": { lang: "DE", courier: "DHL / Hermes Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
"France": { lang: "FR", courier: "La Poste / Colissimo Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 }
};

const SUPPORTED_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France"];

const I18N: any = {
EN: {
flashPrefix: "50% OFF EXCLUSIVE FLASH DROP • FREE TRACKED SHIPPING • ENDS IN ",
searchPlaceholder: "Search flagship drops...",
trackOrder: "Track Order",
signInOrders: "Sign In / My Orders",
cart: "Cart",
liveBannerPrefix: "Package Status: ",
heroBadge: "AS SEEN ON VIRAL SHORTS • OFFICIAL FLAGSHIP STORE",
heroTitle: "Precision Engineering Meets Viral Everyday Luxury.",
heroSub: "Curated high-demand essentials shipped directly with live tracking across 6 core global markets.",
trustText: "4.98 ★ (2,480+ Verified Buyers)",
heroCta: "Shop Viral Flagship",
viralBadge: "#1 VIRAL DROP",
buyNow50: "Buy Now — 50% OFF",
buyNow: "Buy Now",
quickView: "Quick View",
save50: "SAVE 50%",
watchVideo: "Video",
addToCart: "Add to Cart",
chatTitle: "24/7 Live Support",
chatPlaceholder: "Ask about shipping, orders, or returns..."
},
DE: {
flashPrefix: "50 % EXKLUSIVER FLASH-DROP • KOSTENLOSER VERSAND • ENDET IN ",
searchPlaceholder: "Flagship-Produkte suchen...",
trackOrder: "Bestellung verfolgen",
signInOrders: "Anmelden / Bestellungen",
cart: "Warenkorb",
liveBannerPrefix: "Paketstatus: ",
heroBadge: "BEKANNT AUS VIRALEN SHORTS • OFFIZIELLER FLAGSHIP-STORE",
heroTitle: "Präzision trifft auf viralen Alltagsluxus.",
heroSub: "Ausgewählte Bestseller mit Live-Sendungsverfolgung in 6 ausgewählte Länder.",
trustText: "4,98 ★ (2.480+ Verifizierte Käufer)",
heroCta: "Bestseller entdecken",
viralBadge: "#1 VIRALER DROP",
buyNow50: "Jetzt kaufen — 50 % RABATT",
buyNow: "Jetzt kaufen",
quickView: "Schnellansicht",
save50: "50 % SPAREN",
watchVideo: "Video",
addToCart: "In den Warenkorb",
chatTitle: "24/7 Live-Support",
chatPlaceholder: "Fragen zu Versand, Bestellung oder Rückgabe..."
},
FR: {
flashPrefix: "OFFRE FLASH -50 % • LIVRAISON SUIVIE OFFERTE • FIN DANS ",
searchPlaceholder: "Rechercher un produit...",
trackOrder: "Suivre la commande",
signInOrders: "Connexion / Commandes",
cart: "Panier",
liveBannerPrefix: "Statut du colis : ",
heroBadge: "VU SUR LES VIDÉOS VIRALES • BOUTIQUE OFFICIELLE",
heroTitle: "L'ingénierie de précision au service du quotidien.",
heroSub: "Essentiels très demandés avec suivi en direct vers 6 pays desservis.",
trustText: "4,98 ★ (2 480+ Acheteurs vérifiés)",
heroCta: "Découvrir la sélection",
viralBadge: "#1 TENDANCE",
buyNow50: "Acheter maintenant — -50 %",
buyNow: "Acheter maintenant",
quickView: "Aperçu rapide",
save50: "ÉCONOMISEZ 50 %",
watchVideo: "Video",
addToCart: "Ajouter au panier",
chatTitle: "Support en direct 24/7",
chatPlaceholder: "Question sur la livraison, commande ou retour..."
}
};

const FALLBACK_PRODUCTS = [
{ id: "nx-1", title: "AeroPulse Pro Magnetic Gimbal", price: "39.99", Image: "[https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80)", Images: "[https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80,https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80](https://www.google.com/search?q=https://images.unsplash.com/photo-1583394838336-acd977736f90%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80,https://images.unsplash.com/photo-1505740420928-5e560c06d30e%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80)", description: "Smooth 3-axis stabilization with magnetic lock and long battery life.", Video: "", buy_link: GUMROAD_CHECKOUT_URL },
{ id: "nx-2", title: "ChronoCore Ceramic Timepiece", price: "54.00", Image: "[https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80)", Images: "[https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80,https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80](https://www.google.com/search?q=https://images.unsplash.com/photo-1523275335684-37898b6baf30%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80,https://images.unsplash.com/photo-1524592094714-0f0654e20314%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80)", description: "Matte ceramic finish with precision quartz movement.", Video: "", buy_link: GUMROAD_CHECKOUT_URL },
{ id: "nx-3", title: "LuminaBrew Thermal Carafe", price: "34.50", Image: "[https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80)", Images: "[https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80)", description: "Double-wall vacuum insulation with leak-proof travel lid.", Video: "", buy_link: GUMROAD_CHECKOUT_URL }
];

const INITIAL_REVIEWS = [
{ id: "r1", author: "Hannah W.", text: "Well-packed and easy to use daily.", time: "2h ago" },
{ id: "r2", author: "Lukas M.", text: "Solid build quality and clear tracking updates.", time: "5h ago" }
];

const REVIEW_NAMES = ["Oliver T.", "Sophia R.", "Mateo G.", "Amelie L.", "Noah B.", "Freya H.", "Julian K.", "Isabella C.", "Theo P.", "Maya S.", "Ethan V.", "Zoe N."];

const TOAST_BUYERS = [
"Daniel M. (Austin, TX) ordered 2 mins ago ✓",
"Charlotte B. (London, UK) ordered 4 mins ago ✓",
"Max K. (Munich, DE) ordered 1 min ago ✓",
"Chloe R. (Toronto, CA) ordered 3 mins ago ✓",
"Lucas D. (Lyon, FR) ordered 5 mins ago ✓",
"Grace W. (Sydney, AU) ordered 2 mins ago ✓"
];

function extractImageList(item: any): string[] {
const raw = String((item && (item.Images || item.Image || item.image)) || "");
const parts = raw.split(",").map((s) => s.trim()).filter((s) => s.indexOf("http") === 0);
if (parts.length > 0) return parts;
return ["[https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80)"];
}

function formatCountdown(totalSec: number): string {
const safe = totalSec > 0 ? totalSec : 0;
const hrs = Math.floor(safe / 3600);
const mins = Math.floor((safe % 3600) / 60);
const secs = safe % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
}

function formatEtaDate(ms: number): string {
if (!ms || ms <= 0) return "Scheduled";
const d = new Date(ms);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
return months[d.getMonth()] + " " + String(d.getDate());
}

export default function NexoraFlagshipStore() {
const [lang, setLang] = useState("EN");
const [nowMs, setNowMs] = useState(0);
const [secondsLeft, setSecondsLeft] = useState(14320);
const [products, setProducts] = useState(FALLBACK_PRODUCTS as any[]);
const [searchQuery, setSearchQuery] = useState("");
const [cart, setCart] = useState([] as any[]);
const [isCartOpen, setIsCartOpen] = useState(false);
const [activeProduct, setActiveProduct] = useState(null as any);
const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
const [bundleTier, setBundleTier] = useState(1);
const [selectedCountry, setSelectedCountry] = useState("United States");
const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
const [checkoutItem, setCheckoutItem] = useState(null as any);
const [checkoutQty, setCheckoutQty] = useState(1);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCity, setCustCity] = useState("");
const [custPostal, setCustPostal] = useState("");
const [isAccountOpen, setIsAccountOpen] = useState(false);
const [accountEmailInput, setAccountEmailInput] = useState("");
const [savedEmail, setSavedEmail] = useState("");
const [trackedOrders, setTrackedOrders] = useState([] as any[]);
const [actionFeedback, setActionFeedback] = useState("");
const [reviews, setReviews] = useState(INITIAL_REVIEWS as any[]);
const [reviewAuthor, setReviewAuthor] = useState("");
const [reviewText, setReviewText] = useState("");
const [toastIndex, setToastIndex] = useState(0);
const [showToast, setShowToast] = useState(true);
const [policyModal, setPolicyModal] = useState("");
const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatMessages, setChatMessages] = useState([{ sender: "bot", text: "Welcome to NEXORA GLOBAL Support." }] as any[]);

const t = I18N[lang] || I18N.EN;
const regionInfo = SHIPPING_REGIONS[selectedCountry] || null;
const isSupportedCountry = SUPPORTED_COUNTRIES.indexOf(selectedCountry) !== -1;

function applyCountryAndLanguage(countryName: string) {
setSelectedCountry(countryName);
const info = SHIPPING_REGIONS[countryName];
if (info && info.lang) setLang(info.lang);
}

function fetchOrdersByEmail(emailToLoad: string) {
const clean = String(emailToLoad || "").trim();
if (!clean) return;
setActionFeedback("");
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(clean))
.then((res) => res.json())
.then((data) => {
const list = Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []);
setTrackedOrders(list);
})
.catch(() => {});
}

useEffect(() => {
setNowMs(Date.now());
try {
const navLang = String((typeof navigator !== "undefined" && navigator.language) || "en").toLowerCase();
if (navLang.indexOf("de") === 0) {
setLang("DE");
setSelectedCountry("Germany");
} else if (navLang.indexOf("fr") === 0) {
setLang("FR");
setSelectedCountry("France");
}
const storedEmail = String(window.localStorage.getItem("nexora_buyer_email") || "").trim();
if (storedEmail) {
setSavedEmail(storedEmail);
setAccountEmailInput(storedEmail);
setCustEmail(storedEmail);
fetchOrdersByEmail(storedEmail);
}
} catch (e) {}

```
fetch(PRODUCT_API_URL)
  .then((res) => res.json())
  .then((data) => {
    const items = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []);
    if (items.length > 0) setProducts(items);
  })
  .catch(() => {});

```

}, []);

useEffect(() => {
const timer = window.setInterval(() => {
setNowMs(Date.now());
setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14320));
}, 1000);
return () => window.clearInterval(timer);
}, []);

useEffect(() => {
let idx = 0;
const revTimer = window.setInterval(() => {
const name = REVIEW_NAMES[idx % REVIEW_NAMES.length];
idx += 1;
setReviews((prev) => [{ id: "auto-" + String(Date.now()) + "-" + String(idx), author: name, text: "Smooth ordering and clean build quality.", time: "Just now" }].concat(prev.slice(0, 6)));
}, 5000);
return () => window.clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = window.setInterval(() => {
setShowToast(false);
window.setTimeout(() => {
setToastIndex((prev) => (prev + 1) % TOAST_BUYERS.length);
setShowToast(true);
}, 300);
}, 12000);
return () => window.clearInterval(toastTimer);
}, []);

function computeBundlePrice(basePriceStr: any, tier: number): string {
const base = Number(basePriceStr) || 39.99;
const mult = tier === 2 ? 0.9 : (tier === 3 ? 0.85 : 1);
return (base * tier * mult).toFixed(2);
}

function openQuickView(prod: any) {
setActiveProduct(prod);
setActiveGalleryIdx(0);
setBundleTier(1);
}

function addItemToCart(prod: any, qty: number, overrideTotalStr?: string) {
const unitPrice = overrideTotalStr ? (Number(overrideTotalStr) / Math.max(1, qty)).toFixed(2) : (Number(prod && prod.price) || 39.99).toFixed(2);
setCart((prev) => prev.concat([{ id: String((prod && prod.id) || "p") + "-" + String(qty), title: String((prod && prod.title) || "Flagship Drop"), price: unitPrice, qty: qty, image: extractImageList(prod)[0] }]));
setActiveProduct(null);
setIsCartOpen(true);
}

function startCheckout(prod: any, qty: number, customTotalStr?: string) {
const base = Number((prod && prod.price) || 39.99);
setCheckoutItem({ title: String((prod && prod.title) || "Flagship Drop"), totalPrice: customTotalStr || (base * qty).toFixed(2), image: extractImageList(prod)[0] });
setCheckoutQty(qty);
setActiveProduct(null);
setIsCartOpen(false);
setIsCheckoutOpen(true);
}

function handleCheckoutSubmit(e: any) {
if (e && e.preventDefault) e.preventDefault();
if (!isSupportedCountry) return;
const cleanEmail = String(custEmail || "").trim() || "buyer@nexora-global.com";
const totalVal = String((checkoutItem && checkoutItem.totalPrice) || cartTotal || "39.99");
const orderId = "NX-" + String(Date.now()).slice(-6);
const payload = {
orderId: orderId,
createdAt: new Date().toISOString(),
productTitle: checkoutItem ? checkoutItem.title : "Cart Bundle",
quantity: checkoutQty,
totalPrice: totalVal,
customerName: String(custName || "").trim(),
email: cleanEmail,
address: String(custAddress || "").trim(),
city: String(custCity || "").trim(),
postalCode: String(custPostal || "").trim(),
country: selectedCountry,
courier: regionInfo ? regionInfo.courier : "Tracked Courier",
status: "Pending"
};
try { window.localStorage.setItem("nexora_buyer_email", cleanEmail); } catch (err) {}
setSavedEmail(cleanEmail);
setTrackedOrders((prev) => [payload].concat(prev));
fetch(ORDER_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload) }).catch(() => {});
window.location.href = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(cleanEmail) + "&price=" + encodeURIComponent(totalVal);
}

function handleAccountSignIn(e: any) {
if (e && e.preventDefault) e.preventDefault();
const clean = String(accountEmailInput || "").trim();
if (!clean) return;
try { window.localStorage.setItem("nexora_buyer_email", clean); } catch (err) {}
setSavedEmail(clean);
setCustEmail(clean);
fetchOrdersByEmail(clean);
}

function handleCancelOrder(order: any) {
const oid = String((order && (order.orderId || order.id)) || "");
fetch(CANCEL_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ orderId: oid, email: savedEmail, status: "Cancelled" }) }).catch(() => {});
setTrackedOrders((prev) => prev.map((o) => (String((o && (o.orderId || o.id)) || "") === oid ? Object.assign({}, o, { status: "Cancelled" }) : o)));
setActionFeedback("Cancellation submitted for Order #" + oid + ".");
}

function handleReturnOrder(order: any) {
const oid = String((order && (order.orderId || order.id)) || "");
fetch(RETURN_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ orderId: oid, email: savedEmail, status: "Return Requested" }) }).catch(() => {});
setTrackedOrders((prev) => prev.map((o) => (String((o && (o.orderId || o.id)) || "") === oid ? Object.assign({}, o, { status: "Return Requested" }) : o)));
setActionFeedback("Return / refund request submitted for Order #" + oid + ".");
}

function handleAddReview(e: any) {
if (e && e.preventDefault) e.preventDefault();
const comment = String(reviewText || "").trim();
if (!comment) return;
setReviews((prev) => [{ id: "rev-" + String(Date.now()), author: String(reviewAuthor || "").trim() || "Verified Buyer", text: comment, time: "Just now" }].concat(prev));
setReviewAuthor("");
setReviewText("");
}

function handleSendChat(e: any) {
if (e && e.preventDefault) e.preventDefault();
const msg = String(chatInput || "").trim();
if (!msg) return;
setChatMessages((prev) => prev.concat([{ sender: "user", text: msg }]));
setChatInput("");
fetch(WEB_SUPPORT_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ message: msg, email: savedEmail || custEmail || "", country: selectedCountry, ownerNotifyFormat: "BANGLA_AND_ENGLISH" }) }).catch(() => {});
setChatMessages((prev) => prev.concat([{ sender: "bot", text: "Received. Reach us anytime at " + SUPPORT_EMAIL + "." }]));
}

const filteredProducts = products.filter((p) => {
const q = String(searchQuery || "").trim().toLowerCase();
if (!q) return true;
return String((p && p.title) || "").toLowerCase().indexOf(q) !== -1;
});

const heroProduct = filteredProducts[0] || FALLBACK_PRODUCTS[0];
const heroImages = extractImageList(heroProduct);
const cartTotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0).toFixed(2);
const topTrackedOrder = trackedOrders[0] || null;

return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="sticky top-0 z-50 flex h-8 items-center justify-center bg-[#09090B] px-4 text-xs font-bold text-white">
        <span>{t.flashPrefix + formatCountdown(secondsLeft)}</span>
      </div>

  <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/95 text-white backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <a href="#top" className="flex items-center gap-2 text-base font-black tracking-tight">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span>NEXORA GLOBAL</span>
      </a>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t.searchPlaceholder}
        className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-white placeholder-slate-400 sm:w-64"
      />

      <div className="flex items-center gap-2">
        <div className="flex rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
          <button type="button" onClick={() => setLang("EN")} className={lang === "EN" ? "rounded-full bg-emerald-500 px-2 py-1 text-slate-950" : "px-2 py-1 text-slate-300"}>EN</button>
          <button type="button" onClick={() => setLang("DE")} className={lang === "DE" ? "rounded-full bg-emerald-500 px-2 py-1 text-slate-950" : "px-2 py-1 text-slate-300"}>DE</button>
          <button type="button" onClick={() => setLang("FR")} className={lang === "FR" ? "rounded-full bg-emerald-500 px-2 py-1 text-slate-950" : "px-2 py-1 text-slate-300"}>FR</button>
        </div>
        <button type="button" onClick={() => setIsAccountOpen(true)} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:border-emerald-400">{t.trackOrder}</button>
        <button type="button" onClick={() => setIsAccountOpen(true)} className="hidden rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:border-emerald-400 md:inline-flex">{t.signInOrders}</button>
        <button type="button" onClick={() => setIsCartOpen(true)} className="rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400">
          {t.cart + " (" + String(cart.length) + ")"}
        </button>
      </div>
    </div>
  </header>

  {topTrackedOrder ? (
    <div className="bg-emerald-950 px-4 py-2 text-center text-xs font-semibold text-emerald-200">
      <button type="button" onClick={() => setIsAccountOpen(true)} className="hover:underline">
        {t.liveBannerPrefix + String(topTrackedOrder.status || "Pending") + " • Order #" + String(topTrackedOrder.orderId || topTrackedOrder.id || "ACTIVE") + " • Track >"}
      </button>
    </div>
  ) : null}

  <section id="top" className="bg-[#09090B] py-14 text-white">
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-300">
          <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
          <span>{t.heroBadge}</span>
        </div>
        <h1 className="bg-gradient-to-r from-white via-emerald-100 to-amber-200 bg-clip-text text-4xl font-black text-transparent sm:text-5xl">{t.heroTitle}</h1>
        <p className="max-w-xl text-base text-slate-300">{t.heroSub}</p>
        <p className="text-sm font-semibold text-amber-300">{t.trustText}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href="#catalog" className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-black text-slate-950 transition-all duration-300 hover:scale-105 hover:bg-emerald-400">{t.heroCta}</a>
          <button type="button" onClick={() => openQuickView(heroProduct)} className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold hover:border-amber-400">{t.quickView}</button>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="group rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl transition-all duration-700 hover:-translate-y-2 hover:scale-[1.03]">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-950">{t.viralBadge}</span>
            <span className="text-sm font-black text-emerald-300">{"$" + Number(heroProduct.price || 39.99).toFixed(2)}</span>
          </div>
          <div className="h-64 overflow-hidden rounded-2xl bg-slate-900">
            {heroProduct && heroProduct.Video ? (
              <video src={String(heroProduct.Video)} autoPlay muted loop playsInline className="h-full w-full object-cover" />
            ) : (
              <img src={heroImages[0]} alt={String(heroProduct.title || "Hero")} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-110" />
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="truncate text-sm font-bold">{String(heroProduct.title || "")}</span>
            <button type="button" onClick={() => startCheckout(heroProduct, 1)} className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400">{t.buyNow50}</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="catalog" className="bg-[#F8FAFC] py-14">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <h2 className="mb-6 text-2xl font-black text-slate-900">Flagship Catalog</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((item, idx) => {
          const imgs = extractImageList(item);
          const priceNum = Number(item && item.price) || 39.99;
          return (
            <div key={String((item && item.id) || idx)} className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-black text-emerald-700">{t.save50}</span>
                <button type="button" onClick={() => openQuickView(item)} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">{t.watchVideo}</button>
              </div>
              <div className="h-52 overflow-hidden rounded-2xl bg-slate-50">
                <img src={imgs[0]} alt={String((item && item.title) || "Product")} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain p-3 transition-transform duration-700 group-hover:scale-110" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-slate-900">{String((item && item.title) || "Flagship Drop")}</h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-black text-slate-900">{"$" + priceNum.toFixed(2)}</span>
                <span className="text-xs text-slate-400 line-through">{"$" + (priceNum * 2).toFixed(2)}</span>
              </div>
              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <button type="button" onClick={() => openQuickView(item)} className="rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-800">{t.quickView}</button>
                <button type="button" onClick={() => startCheckout(item, 1)} className="rounded-xl bg-emerald-600 py-2 text-xs font-black text-white hover:bg-emerald-500">{t.buyNow}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>

  <section className="border-t border-slate-200 bg-white py-14">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        <h2 className="text-xl font-black text-slate-900">Verified Buyer Reviews</h2>
        {reviews.map((rev) => (
          <div key={String(rev.id)} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex justify-between text-xs font-bold">
              <span>{String(rev.author)}</span>
              <span className="text-slate-400">{String(rev.time)}</span>
            </div>
            <p className="mt-1 text-xs text-amber-500">★★★★★</p>
            <p className="mt-1 text-sm text-slate-700">{String(rev.text)}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleAddReview} className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
        <h3 className="text-base font-black text-slate-900">Write a Review</h3>
        <input type="text" value={reviewAuthor} onChange={(e) => setReviewAuthor(e.target.value)} placeholder="Your name" className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
        <textarea rows={3} value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Share your feedback..." className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
        <button type="submit" className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-black text-white hover:bg-emerald-600">Submit Review</button>
      </form>
    </div>
  </section>

  <div className="border-y border-white/10 bg-[#09090B] py-4 text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-around gap-4 px-4 text-base font-black">
      <span className="tracking-widest">NEXORA GLOBAL</span>
      <span className="font-mono text-emerald-400">NEXORA // GLOBAL</span>
      <span className="font-light tracking-[0.25em] text-amber-300">NEXORA GLOBAL</span>
      <span className="italic">NEXORA GLOBAL</span>
    </div>
  </div>

  <footer className="bg-[#09090B] pt-12 pb-24 text-xs text-slate-300">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
      <div className="space-y-2">
        <p className="text-sm font-black text-white">NEXORA GLOBAL</p>
        <p className="text-slate-400">Shipping exclusively to United States, Canada, United Kingdom, Australia, Germany & France.</p>
        <p className="font-semibold text-emerald-400">{SUPPORT_EMAIL}</p>
      </div>
      <div className="space-y-1 text-slate-400">
        <p className="font-bold text-white">Delivery Windows</p>
        <p>United States: 8–12 Business Days</p>
        <p>Canada: 9–14 Business Days</p>
        <p>United Kingdom: 8–12 Business Days</p>
        <p>Australia: 8–13 Business Days</p>
        <p>Germany: 9–14 Business Days</p>
        <p>France: 9–14 Business Days</p>
      </div>
      <div className="space-y-1.5">
        <p className="font-bold text-white">Policies</p>
        <div><button type="button" onClick={() => setPolicyModal("shipping")} className="hover:text-emerald-400">Shipping & Delivery Policy</button></div>
        <div><button type="button" onClick={() => setPolicyModal("returns")} className="hover:text-emerald-400">Returns & Cancellations</button></div>
      </div>
      <div className="space-y-1.5">
        <p className="font-bold text-white">Order Portal</p>
        <div><button type="button" onClick={() => setIsAccountOpen(true)} className="hover:text-emerald-400">Sign In / Track My Orders</button></div>
        <p className="text-slate-400">Orders outside the 6 supported countries are not accepted.</p>
      </div>
    </div>
    <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-5 text-center text-slate-500">© 2026 NEXORA GLOBAL</div>
  </footer>

  {activeProduct ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-black">{String(activeProduct.title || "")}</h3>
          <button type="button" onClick={() => setActiveProduct(null)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">Close</button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <div className="h-56 overflow-hidden rounded-2xl bg-slate-100">
              {activeProduct.Video ? (
                <video src={String(activeProduct.Video)} controls autoPlay muted loop playsInline className="h-full w-full object-cover" />
              ) : (
                <img src={extractImageList(activeProduct)[activeGalleryIdx] || extractImageList(activeProduct)[0]} alt="Preview" referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain p-3" />
              )}
            </div>
            <div className="mt-2 flex gap-2">
              {extractImageList(activeProduct).map((gUrl, gIdx) => (
                <button key={gUrl + "-" + String(gIdx)} type="button" onClick={() => setActiveGalleryIdx(gIdx)} className={activeGalleryIdx === gIdx ? "h-12 w-12 rounded-lg border-2 border-emerald-500 p-1" : "h-12 w-12 rounded-lg border border-slate-200 p-1"}>
                  <img src={gUrl} alt="Thumb" referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-xs text-slate-600">{String(activeProduct.description || "")}</p>
            <div className="space-y-1.5">
              <button type="button" onClick={() => setBundleTier(1)} className={bundleTier === 1 ? "flex w-full justify-between rounded-xl border-2 border-emerald-500 px-3 py-2 text-xs font-bold" : "flex w-full justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs"}>
                <span>1x Single</span><span>{"$" + computeBundlePrice(activeProduct.price, 1)}</span>
              </button>
              <button type="button" onClick={() => setBundleTier(2)} className={bundleTier === 2 ? "flex w-full justify-between rounded-xl border-2 border-emerald-500 px-3 py-2 text-xs font-bold" : "flex w-full justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs"}>
                <span>2x Duo — Extra 10% OFF</span><span>{"$" + computeBundlePrice(activeProduct.price, 2)}</span>
              </button>
              <button type="button" onClick={() => setBundleTier(3)} className={bundleTier === 3 ? "flex w-full justify-between rounded-xl border-2 border-emerald-500 px-3 py-2 text-xs font-bold" : "flex w-full justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs"}>
                <span>3x Pack — Extra 15% OFF</span><span>{"$" + computeBundlePrice(activeProduct.price, 3)}</span>
              </button>
            </div>
            <div>
              <select value={selectedCountry} onChange={(e) => applyCountryAndLanguage(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold">
                {SUPPORTED_COUNTRIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                <option value="Other Country (Not Supported)">Other Country (Not Supported)</option>
              </select>
              {regionInfo ? (
                <p className="mt-1 text-xs font-semibold text-emerald-700">{regionInfo.days + " • Est. " + formatEtaDate(nowMs + regionInfo.minDays * 86400000) + " – " + formatEtaDate(nowMs + regionInfo.maxDays * 86400000)}</p>
              ) : (
                <p className="mt-1 text-xs font-bold text-red-600">Shipping only to United States, Canada, United Kingdom, Australia, Germany & France.</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button type="button" onClick={() => addItemToCart(activeProduct, bundleTier, computeBundlePrice(activeProduct.price, bundleTier))} className="rounded-xl border border-slate-300 py-2.5 text-xs font-black">{t.addToCart}</button>
              <button type="button" onClick={() => startCheckout(activeProduct, bundleTier, computeBundlePrice(activeProduct.price, bundleTier))} className="rounded-xl bg-emerald-600 py-2.5 text-xs font-black text-white">{t.buyNow + " — $" + computeBundlePrice(activeProduct.price, bundleTier)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null}

  {isCartOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black">{t.cart}</h3>
          <button type="button" onClick={() => setIsCartOpen(false)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">Close</button>
        </div>
        {cart.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500">Your cart is empty.</p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {cart.map((cItem, idx) => (
              <div key={String(cItem.id) + "-" + String(idx)} className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5 text-xs">
                <span className="font-bold">{String(cItem.title) + " x" + String(cItem.qty)}</span>
                <button type="button" onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))} className="font-bold text-red-600">Remove</button>
              </div>
            ))}
            <div className="flex justify-between border-t pt-2.5 text-sm font-black"><span>Total</span><span>{"$" + cartTotal}</span></div>
            <button type="button" onClick={() => { setIsCartOpen(false); setCheckoutItem({ title: "Cart Order", totalPrice: cartTotal }); setCheckoutQty(1); setIsCheckoutOpen(true); }} className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-black text-white">Checkout</button>
          </div>
        )}
      </div>
    </div>
  ) : null}

  {isCheckoutOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black">Checkout</h3>
          <button type="button" onClick={() => setIsCheckoutOpen(false)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">Close</button>
        </div>
        <form onSubmit={handleCheckoutSubmit} className="mt-3 space-y-2.5">
          <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-xs font-bold">
            <span>{checkoutItem ? checkoutItem.title : "Order"}</span>
            <span className="text-emerald-700">{"$" + String((checkoutItem && checkoutItem.totalPrice) || cartTotal)}</span>
          </div>
          <select value={selectedCountry} onChange={(e) => applyCountryAndLanguage(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold">
            {SUPPORTED_COUNTRIES.map((c) => (<option key={c} value={c}>{c}</option>))}
            <option value="Other Country (Not Supported)">Other Country (Not Supported)</option>
          </select>
          {!isSupportedCountry ? (
            <div className="rounded-xl border border-red-300 bg-red-50 p-2.5 text-xs font-bold text-red-700">
              Only United States, Canada, United Kingdom, Australia, Germany & France are supported.
            </div>
          ) : regionInfo ? (
            <div className="rounded-xl bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-900">
              {regionInfo.courier + " • " + regionInfo.days + " • " + formatEtaDate(nowMs + regionInfo.minDays * 86400000) + " – " + formatEtaDate(nowMs + regionInfo.maxDays * 86400000)}
            </div>
          ) : null}
          <input type="text" required value={custName} onChange={(e) => setCustName(e.target.value)} placeholder="Full Name" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs" />
          <input type="email" required value={custEmail} onChange={(e) => setCustEmail(e.target.value)} placeholder="Email" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs" />
          <input type="text" required value={custAddress} onChange={(e) => setCustAddress(e.target.value)} placeholder="Street Address" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs" />
          <div className="grid grid-cols-2 gap-2">
            <input type="text" required value={custCity} onChange={(e) => setCustCity(e.target.value)} placeholder="City" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs" />
            <input type="text" required value={custPostal} onChange={(e) => setCustPostal(e.target.value)} placeholder="Postal Code" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs" />
          </div>
          <button type="submit" disabled={!isSupportedCountry} className={!isSupportedCountry ? "w-full cursor-not-allowed rounded-xl bg-slate-300 py-2.5 text-xs font-black text-slate-500" : "w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-black text-white"}>Continue to Checkout</button>
        </form>
      </div>
    </div>
  ) : null}

  {isAccountOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black">{t.signInOrders}</h3>
          <button type="button" onClick={() => setIsAccountOpen(false)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">Close</button>
        </div>
        <form onSubmit={handleAccountSignIn} className="mt-3 flex gap-2">
          <input type="email" required value={accountEmailInput} onChange={(e) => setAccountEmailInput(e.target.value)} placeholder="Enter your Gmail / email..." className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs" />
          <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Sync</button>
        </form>
        {actionFeedback ? <p className="mt-2 text-xs font-bold text-emerald-700">{actionFeedback}</p> : null}
        <div className="mt-4 space-y-3">
          {trackedOrders.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-500">No orders synced yet.</p>
          ) : (
            trackedOrders.map((ord, idx) => {
              const oid = String((ord && (ord.orderId || ord.id)) || ("ORD-" + String(idx + 1)));
              const statusStr = String((ord && ord.status) || "Pending");
              const createdMs = Date.parse(String((ord && ord.createdAt) || ""));
              const elapsedMs = createdMs > 0 && nowMs > 0 ? nowMs - createdMs : -1;
              const canCancel = statusStr === "Pending" && elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000;
              const canReturn = statusStr.toLowerCase() === "delivered";
              return (
                <div key={oid + "-" + String(idx)} className="rounded-2xl border border-slate-200 p-4 text-xs">
                  <div className="flex justify-between font-black">
                    <span>{"Order #" + oid}</span>
                    <span className="text-emerald-700">{statusStr}</span>
                  </div>
                  <div className="mt-3 space-y-1 border-l-2 border-emerald-500 pl-3 text-slate-600">
                    <p>Confirmed • {String((ord && ord.country) || selectedCountry)}</p>
                    <p>Status: {statusStr}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    {canCancel ? <button type="button" onClick={() => handleCancelOrder(ord)} className="rounded-lg border border-red-300 px-3 py-1 font-bold text-red-700">Cancel Order (12h)</button> : null}
                    {canReturn ? <button type="button" onClick={() => handleReturnOrder(ord)} className="rounded-lg border border-amber-400 px-3 py-1 font-bold text-amber-800">Request Return / Refund (7d)</button> : null}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  ) : null}

  {policyModal ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 text-xs text-slate-700">
        <div className="flex items-center justify-between border-b pb-2.5">
          <h3 className="text-sm font-black text-slate-900">Store Policy</h3>
          <button type="button" onClick={() => setPolicyModal("")} className="rounded-full bg-slate-100 px-3 py-1 font-bold">Close</button>
        </div>
        <div className="mt-3 space-y-2">
          <p>Supported countries: United States, Canada, United Kingdom, Australia, Germany & France (8–14 business days). Orders outside these 6 countries are not accepted.</p>
          <p className="font-bold text-slate-900">{"Support: " + SUPPORT_EMAIL}</p>
        </div>
      </div>
    </div>
  ) : null}

  {showToast ? (
    <div className="fixed bottom-4 left-4 z-40 rounded-2xl border border-white/15 bg-[#09090B]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
      {TOAST_BUYERS[toastIndex]}
    </div>
  ) : null}

  <div className="fixed bottom-4 right-4 z-40">
    {chatOpen ? (
      <div className="w-72 rounded-3xl border border-slate-200 bg-white p-4 text-xs text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b pb-2 font-black">
          <span>{t.chatTitle}</span>
          <button type="button" onClick={() => setChatOpen(false)} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">Close</button>
        </div>
        <div className="mt-2 max-h-40 space-y-1.5 overflow-y-auto">
          {chatMessages.map((m, idx) => (
            <div key={String(idx)} className={m.sender === "user" ? "ml-auto rounded-xl bg-emerald-600 px-2.5 py-1.5 text-white" : "rounded-xl bg-slate-100 px-2.5 py-1.5"}>
              {String(m.text)}
            </div>
          ))}
        </div>
        <form onSubmit={handleSendChat} className="mt-2 flex gap-1">
          <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder={t.chatPlaceholder} className="flex-1 rounded-xl border border-slate-300 px-2.5 py-1.5" />
          <button type="submit" className="rounded-xl bg-emerald-600 px-3 font-black text-white">Send</button>
        </form>
      </div>
    ) : (
      <button type="button" onClick={() => setChatOpen(true)} className="rounded-full bg-emerald-500 px-4 py-3 text-xs font-black text-slate-950 shadow-xl hover:bg-emerald-400">
        {t.chatTitle}
      </button>
    )}
  </div>
</div>

```

);
}
