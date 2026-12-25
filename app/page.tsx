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
trustText: "4.98 ★ • 2,480+ Verified Global Buyers",
heroCta: "Shop Viral Flagship",
viralBadge: "#1 VIRAL DROP",
buyNow50: "Buy Now — 50% OFF",
buyNow: "Buy Now",
quickView: "Quick View",
save50: "SAVE 50%",
watchDemo: "Watch Demo",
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
trustText: "4,98 ★ • 2.480+ Verifizierte Käufer",
heroCta: "Bestseller entdecken",
viralBadge: "#1 VIRALER DROP",
buyNow50: "Jetzt kaufen — 50 % RABATT",
buyNow: "Jetzt kaufen",
quickView: "Schnellansicht",
save50: "50 % SPAREN",
watchDemo: "Demo ansehen",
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
trustText: "4,98 ★ • 2 480+ Acheteurs vérifiés",
heroCta: "Découvrir la sélection",
viralBadge: "#1 TENDANCE",
buyNow50: "Acheter maintenant — -50 %",
buyNow: "Acheter maintenant",
quickView: "Aperçu rapide",
save50: "ÉCONOMISEZ 50 %",
watchDemo: "Voir la démo",
addToCart: "Ajouter au panier",
chatTitle: "Support en direct 24/7",
chatPlaceholder: "Question sur la livraison, commande ou retour..."
}
};

const FALLBACK_PRODUCTS = [
{
id: "nx-01",
title: "AeroPulse Pro Magnetic Gimbal & Dock",
price: "39.99",
Image: "[https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80)",
Images: "[https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80,https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80](https://www.google.com/search?q=https://images.unsplash.com/photo-1583394838336-acd977736f90%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80,https://images.unsplash.com/photo-1505740420928-5e560c06d30e%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80)",
description: "Ultra-smooth 3-axis stabilization with instant magnetic lock and all-day battery endurance.",
Video: "",
buy_link: GUMROAD_CHECKOUT_URL
},
{
id: "nx-02",
title: "ChronoCore Minimalist Ceramic Timepiece",
price: "54.00",
Image: "[https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80)",
Images: "[https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80,https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80](https://www.google.com/search?q=https://images.unsplash.com/photo-1523275335684-37898b6baf30%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80,https://images.unsplash.com/photo-1524592094714-0f0654e20314%3Fauto%3Dformat%26fit%3Dcrop%26w%3D900%26q%3D80)",
description: "Scratch-resistant matte finish, sapphire-coated glass, and precision quartz movement.",
Video: "",
buy_link: GUMROAD_CHECKOUT_URL
},
{
id: "nx-03",
title: "LuminaBrew Portable Thermal Carafe",
price: "34.50",
Image: "[https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80)",
Images: "[https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80)",
description: "Double-wall vacuum insulation keeps drinks hot for 14 hours with leak-proof travel seal.",
Video: "",
buy_link: GUMROAD_CHECKOUT_URL
},
{
id: "nx-04",
title: "VeloxCharge 140W GaN Compact Hub",
price: "44.90",
Image: "[https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=900&q=80)",
Images: "[https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=900&q=80)",
description: "Simultaneously fast-charges laptop, tablet, and phone in a pocket-sized travel body.",
Video: "",
buy_link: GUMROAD_CHECKOUT_URL
}
];

const INITIAL_REVIEWS = [
{ id: "r1", author: "Hannah W.", rating: 5, text: "Arrived well-packed and works smoothly every day. Worth the flash price.", time: "2h ago" },
{ id: "r2", author: "Lukas M.", rating: 5, text: "Clean build quality and fast tracking updates to Germany.", time: "5h ago" },
{ id: "r3", author: "Claire D.", rating: 5, text: "Ordered the 2x bundle for home and travel—super convenient.", time: "1d ago" }
];

const REVIEW_NAME_POOL = [
"Oliver T.", "Sophia R.", "Mateo G.", "Amelie L.", "Noah B.",
"Freya H.", "Julian K.", "Isabella C.", "Theo P.", "Maya S.",
"Ethan V.", "Zoe N.", "Leon F.", "Camille B.", "Liam O."
];

const TOAST_BUYER_POOL = [
"Daniel M. (Austin, TX) just ordered a Flagship Drop • 2 mins ago ✓",
"Charlotte B. (London, UK) just ordered a Flagship Drop • 4 mins ago ✓",
"Max K. (Munich, DE) just ordered a Flagship Drop • 1 min ago ✓",
"Chloe R. (Toronto, CA) just ordered a Flagship Drop • 3 mins ago ✓",
"Lucas D. (Lyon, FR) just ordered a Flagship Drop • 5 mins ago ✓",
"Grace W. (Sydney, AU) just ordered a Flagship Drop • 2 mins ago ✓"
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
const [loadingProducts, setLoadingProducts] = useState(false);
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
const [loadingOrders, setLoadingOrders] = useState(false);
const [actionFeedback, setActionFeedback] = useState("");
const [reviews, setReviews] = useState(INITIAL_REVIEWS as any[]);
const [reviewAuthor, setReviewAuthor] = useState("");
const [reviewText, setReviewText] = useState("");
const [toastIndex, setToastIndex] = useState(0);
const [showToast, setShowToast] = useState(true);
const [policyModal, setPolicyModal] = useState("");
const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatMessages, setChatMessages] = useState([
{ sender: "bot", text: "Welcome to NEXORA GLOBAL Support. Ask us about shipping times, order tracking, or returns." }
] as any[]);

const t = I18N[lang] || I18N.EN;
const regionInfo = SHIPPING_REGIONS[selectedCountry] || null;
const isSupportedCountry = SUPPORTED_COUNTRIES.indexOf(selectedCountry) !== -1;

function applyCountryAndLanguage(countryName: string) {
setSelectedCountry(countryName);
const info = SHIPPING_REGIONS[countryName];
if (info && info.lang) {
setLang(info.lang);
}
}

function fetchOrdersByEmail(emailToLoad: string) {
const clean = String(emailToLoad || "").trim();
if (!clean) return;
setLoadingOrders(true);
setActionFeedback("");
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
} else {
setLang("EN");
setSelectedCountry("United States");
}
const storedEmail = String(window.localStorage.getItem("nexora_buyer_email") || "").trim();
if (storedEmail) {
setSavedEmail(storedEmail);
setAccountEmailInput(storedEmail);
setCustEmail(storedEmail);
fetchOrdersByEmail(storedEmail);
}
} catch (e) {
// Ignore storage access errors
}

```
setLoadingProducts(true);
fetch(PRODUCT_API_URL)
  .then((res) => res.json())
  .then((data) => {
    const items = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []);
    if (items.length > 0) {
      setProducts(items);
    }
    setLoadingProducts(false);
  })
  .catch(() => {
    setLoadingProducts(false);
  });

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
const name = REVIEW_NAME_POOL[idx % REVIEW_NAME_POOL.length];
idx += 1;
const newRev = {
id: "auto-" + String(Date.now()) + "-" + String(idx),
author: name,
rating: 5,
text: "Smooth ordering experience and solid everyday build quality.",
time: "Just now"
};
setReviews((prev) => [newRev].concat(prev.slice(0, 7)));
}, 5000);
return () => window.clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = window.setInterval(() => {
setShowToast(false);
window.setTimeout(() => {
setToastIndex((prev) => (prev + 1) % TOAST_BUYER_POOL.length);
setShowToast(true);
}, 300);
}, 12000);
return () => window.clearInterval(toastTimer);
}, []);

function getBundleUnitMultiplier(tier: number): number {
if (tier === 2) return 0.9;
if (tier === 3) return 0.85;
return 1;
}

function computeBundlePrice(basePriceStr: any, tier: number): string {
const base = Number(basePriceStr) || 39.99;
const total = base * tier * getBundleUnitMultiplier(tier);
return total.toFixed(2);
}

function openQuickView(prod: any) {
setActiveProduct(prod);
setActiveGalleryIdx(0);
setBundleTier(1);
}

function addItemToCart(prod: any, qty: number, overridePriceStr?: string) {
const unitPrice = overridePriceStr
? (Number(overridePriceStr) / Math.max(1, qty)).toFixed(2)
: (Number(prod && prod.price) || 39.99).toFixed(2);
const imgs = extractImageList(prod);
const entry = {
id: String((prod && prod.id) || (prod && prod.title) || "item") + "-" + String(qty),
title: String((prod && prod.title) || "Flagship Drop"),
price: unitPrice,
qty: qty,
image: imgs[0]
};
setCart((prev) => prev.concat([entry]));
setActiveProduct(null);
setIsCartOpen(true);
}

function startCheckout(prod: any, qty: number, customTotalStr?: string) {
const base = Number((prod && prod.price) || 39.99);
const computed = customTotalStr || (base * qty).toFixed(2);
setCheckoutItem({
title: String((prod && prod.title) || "Flagship Drop"),
unitPrice: base.toFixed(2),
totalPrice: computed,
image: extractImageList(prod)[0]
});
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
productTitle: checkoutItem ? checkoutItem.title : "Cart Bundle (" + String(cart.length) + " items)",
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

```
try {
  window.localStorage.setItem("nexora_buyer_email", cleanEmail);
} catch (err) {
  // Ignore storage error
}
setSavedEmail(cleanEmail);
setTrackedOrders((prev) => [payload].concat(prev));

fetch(ORDER_API_URL, {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify(payload)
}).catch(() => {});

const redirectUrl =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(cleanEmail) +
  "&price=" +
  encodeURIComponent(totalVal);
window.location.href = redirectUrl;

```

}

function handleAccountSignIn(e: any) {
if (e && e.preventDefault) e.preventDefault();
const clean = String(accountEmailInput || "").trim();
if (!clean) return;
try {
window.localStorage.setItem("nexora_buyer_email", clean);
} catch (err) {
// Ignore storage error
}
setSavedEmail(clean);
setCustEmail(clean);
fetchOrdersByEmail(clean);
}

function handleCancelOrder(order: any) {
const oid = String((order && (order.orderId || order.id)) || "");
fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: oid, email: savedEmail, status: "Cancelled" })
}).catch(() => {});
setTrackedOrders((prev) =>
prev.map((o) => {
const curId = String((o && (o.orderId || o.id)) || "");
return curId === oid ? Object.assign({}, o, { status: "Cancelled" }) : o;
})
);
setActionFeedback("Cancellation submitted for Order #" + oid + ".");
}

function handleReturnOrder(order: any) {
const oid = String((order && (order.orderId || order.id)) || "");
fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: oid, email: savedEmail, status: "Return Requested" })
}).catch(() => {});
setTrackedOrders((prev) =>
prev.map((o) => {
const curId = String((o && (o.orderId || o.id)) || "");
return curId === oid ? Object.assign({}, o, { status: "Return Requested" }) : o;
})
);
setActionFeedback("Return / refund request submitted for Order #" + oid + ".");
}

function handleAddReview(e: any) {
if (e && e.preventDefault) e.preventDefault();
const author = String(reviewAuthor || "").trim() || "Verified Buyer";
const comment = String(reviewText || "").trim();
if (!comment) return;
setReviews((prev) =>
[
{
id: "rev-" + String(Date.now()),
author: author,
rating: 5,
text: comment,
time: "Just now"
}
].concat(prev)
);
setReviewAuthor("");
setReviewText("");
}

function handleSendChat(e: any) {
if (e && e.preventDefault) e.preventDefault();
const msg = String(chatInput || "").trim();
if (!msg) return;
setChatMessages((prev) => prev.concat([{ sender: "user", text: msg }]));
setChatInput("");
fetch(WEB_SUPPORT_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
message: msg,
email: savedEmail || custEmail || "",
country: selectedCountry,
ownerNotifyFormat: "BANGLA_AND_ENGLISH"
})
}).catch(() => {});
setChatMessages((prev) =>
prev.concat([
{
sender: "bot",
text: "Message received. Our support desk is reviewing your inquiry or you can email " + SUPPORT_EMAIL + "."
}
])
);
}

const filteredProducts = products.filter((p) => {
const q = String(searchQuery || "").trim().toLowerCase();
if (!q) return true;
const title = String((p && p.title) || "").toLowerCase();
const desc = String((p && p.description) || "").toLowerCase();
return title.indexOf(q) !== -1 || desc.indexOf(q) !== -1;
});

const heroProduct = filteredProducts[0] || FALLBACK_PRODUCTS[0];
const heroImages = extractImageList(heroProduct);
const cartTotal = cart
.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0)
.toFixed(2);
const topTrackedOrder = trackedOrders[0] || null;

return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="sticky top-0 z-50 flex h-8 items-center justify-center bg-[#09090B] px-4 text-xs font-bold text-white">
        <span>{t.flashPrefix + formatCountdown(secondsLeft)}</span>
      </div>


  <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/95 text-white backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
      <a href="#top" className="flex items-center gap-2.5 text-base font-black tracking-tight text-white">
        <span className="inline-block h-3 w-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/70" />
        <span>NEXORA GLOBAL</span>
      </a>

      <div className="order-3 w-full sm:order-2 sm:w-64 md:w-80">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none"
        />
      </div>

      <div className="order-2 flex items-center gap-2 sm:order-3">
        <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setLang("EN")}
            className={lang === "EN" ? "rounded-full bg-emerald-500 px-2.5 py-1 text-slate-950" : "px-2.5 py-1 text-slate-300 hover:text-white"}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("DE")}
            className={lang === "DE" ? "rounded-full bg-emerald-500 px-2.5 py-1 text-slate-950" : "px-2.5 py-1 text-slate-300 hover:text-white"}
          >
            DE
          </button>
          <button
            type="button"
            onClick={() => setLang("FR")}
            className={lang === "FR" ? "rounded-full bg-emerald-500 px-2.5 py-1 text-slate-950" : "px-2.5 py-1 text-slate-300 hover:text-white"}
          >
            FR
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsAccountOpen(true)}
          className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-emerald-400"
        >
          {t.trackOrder}
        </button>

        <button
          type="button"
          onClick={() => setIsAccountOpen(true)}
          className="hidden rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-emerald-400 md:inline-flex"
        >
          {t.signInOrders}
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          <span>{t.cart}</span>
          <span className="rounded-full bg-slate-950 px-1.5 py-0.5 text-[10px] font-black text-emerald-400">
            {String(cart.length)}
          </span>
        </button>
      </div>
    </div>
  </header>

  {topTrackedOrder ? (
    <div className="border-b border-emerald-500/20 bg-emerald-950 px-4 py-2 text-center text-xs font-semibold text-emerald-200">
      <button
        type="button"
        onClick={() => setIsAccountOpen(true)}
        className="hover:underline"
      >
        {t.liveBannerPrefix +
          String(topTrackedOrder.status || "Pending") +
          " • Order #" +
          String(topTrackedOrder.orderId || topTrackedOrder.id || "ACTIVE") +
          " • Track Package >"}
      </button>
    </div>
  ) : null}

  <section id="top" className="bg-[#09090B] py-16 text-white lg:py-24">
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span>{t.heroBadge}</span>
        </div>

        <h1 className="bg-gradient-to-r from-white via-emerald-100 to-amber-200 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl lg:text-6xl">
          {t.heroTitle}
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {t.heroSub}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-amber-300">
          <span>{t.trustText}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#catalog"
            className="rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:bg-emerald-400 hover:shadow-2xl hover:shadow-emerald-500/40"
          >
            {t.heroCta}
          </a>
          <button
            type="button"
            onClick={() => openQuickView(heroProduct)}
            className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-amber-400 hover:text-amber-300"
          >
            {t.quickView}
          </button>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="group relative rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] hover:border-emerald-400/60">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-950">
              {t.viralBadge}
            </span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
              {"$" + String(Number(heroProduct.price || 39.99).toFixed(2))}
            </span>
          </div>

          <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-900">
            {heroProduct && heroProduct.Video ? (
              <video
                src={String(heroProduct.Video)}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <img
                src={heroImages[0]}
                alt={String(heroProduct.title || "Featured Product")}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
              />
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{String(heroProduct.title || "")}</p>
              <p className="text-xs text-slate-400 line-through">
                {"$" + String((Number(heroProduct.price || 39.99) * 2).toFixed(2))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startCheckout(heroProduct, 1)}
              className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-black text-slate-950 transition hover:bg-emerald-400"
            >
              {t.buyNow50}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="catalog" className="bg-[#F8FAFC] py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
            CURATED FLAGSHIP CATALOG
          </span>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Trending Drops Ready to Ship
          </h2>
        </div>
        {loadingProducts ? (
          <span className="text-xs font-semibold text-slate-500">Syncing live catalog...</span>
        ) : (
          <span className="text-xs font-semibold text-slate-500">
            {String(filteredProducts.length) + " items available"}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((item, idx) => {
          const imgs = extractImageList(item);
          const priceNum = Number(item && item.price) || 39.99;
          const origPrice = (priceNum * 2).toFixed(2);
          const stockPct = idx % 2 === 0 ? "w-1/4" : "w-1/3";
          return (
            <div
              key={String((item && item.id) || (item && item.title) || idx)}
              className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-emerald-400 hover:shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-black text-emerald-700">
                  {t.save50}
                </span>
                <button
                  type="button"
                  onClick={() => openQuickView(item)}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-slate-200"
                >
                  {t.watchDemo}
                </button>
              </div>

              <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-slate-50">
                <img
                  src={imgs[0]}
                  alt={String((item && item.title) || "Product")}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                />
              </div>

              <h3 className="mt-4 line-clamp-2 text-sm font-bold text-slate-900">
                {String((item && item.title) || "Flagship Drop")}
              </h3>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-lg font-black text-slate-900">
                  {"$" + priceNum.toFixed(2)}
                </span>
                <span className="text-xs font-medium text-slate-400 line-through">
                  {"$" + origPrice}
                </span>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-amber-700">
                  <span>Low stock alert</span>
                  <span>Selling fast</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={"h-full rounded-full bg-amber-400 " + stockPct} />
                </div>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => openQuickView(item)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition hover:border-slate-400"
                >
                  {t.quickView}
                </button>
                <button
                  type="button"
                  onClick={() => startCheckout(item, 1)}
                  className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white transition hover:bg-emerald-500"
                >
                  {t.buyNow}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>

  <section className="border-t border-slate-200 bg-white py-16">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="text-2xl font-black tracking-tight text-slate-900">
          Verified Buyer Reviews
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Live feedback from recent shipments across supported regions.
        </p>

        <div className="mt-6 space-y-4">
          {reviews.map((rev) => (
            <div
              key={String(rev.id)}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">{String(rev.author)}</span>
                <span className="text-xs font-semibold text-slate-400">{String(rev.time)}</span>
              </div>
              <p className="mt-1 text-xs font-bold text-amber-500">★★★★★</p>
              <p className="mt-1.5 text-sm text-slate-700">{String(rev.text)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5">
        <form
          onSubmit={handleAddReview}
          className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
        >
          <h3 className="text-lg font-black text-slate-900">Write a Review</h3>
          <p className="mt-1 text-xs text-slate-500">
            Share how your order performed after delivery.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Your Name</label>
              <input
                type="text"
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="e.g. Jordan K."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Review</label>
              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Tell other buyers about shipping speed and product quality..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black text-white transition hover:bg-emerald-600"
            >
              Publish Review
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>

  <div className="overflow-hidden border-y border-white/10 bg-[#09090B] py-5 text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-around gap-6 px-4 sm:px-6">
      <span className="text-xl font-black tracking-widest text-white">NEXORA GLOBAL</span>
      <span className="font-mono text-lg font-bold tracking-tight text-emerald-400">
        NEXORA // GLOBAL
      </span>
      <span className="text-lg font-light tracking-[0.28em] text-amber-300">
        NEXORA GLOBAL
      </span>
      <span className="italic text-lg font-extrabold tracking-wide text-slate-200">
        NEXORA GLOBAL
      </span>
    </div>
  </div>

  <footer className="bg-[#09090B] pt-14 pb-24 text-slate-300">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
      <div className="space-y-3">
        <p className="text-base font-black text-white">NEXORA GLOBAL</p>
        <p className="text-xs leading-relaxed text-slate-400">
          Official flagship storefront at nexora-shop-us.vercel.app. Tracked dispatch to 6 supported countries only.
        </p>
        <p className="text-xs font-semibold text-emerald-400">
          {"Support: " + SUPPORT_EMAIL}
        </p>
      </div>

      <div className="space-y-2 text-xs">
        <p className="font-bold uppercase tracking-wider text-white">Supported Countries</p>
        <p className="text-slate-400">United States (8–12 Business Days)</p>
        <p className="text-slate-400">Canada (9–14 Business Days)</p>
        <p className="text-slate-400">United Kingdom (8–12 Business Days)</p>
        <p className="text-slate-400">Australia (8–13 Business Days)</p>
        <p className="text-slate-400">Germany (9–14 Business Days)</p>
        <p className="text-slate-400">France (9–14 Business Days)</p>
      </div>

      <div className="space-y-2 text-xs">
        <p className="font-bold uppercase tracking-wider text-white">Policies & Care</p>
        <div>
          <button
            type="button"
            onClick={() => setPolicyModal("shipping")}
            className="text-slate-300 hover:text-emerald-400"
          >
            Shipping & Delivery Policy
          </button>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setPolicyModal("returns")}
            className="text-slate-300 hover:text-emerald-400"
          >
            Returns, Cancellations & Refunds
          </button>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setPolicyModal("privacy")}
            className="text-slate-300 hover:text-emerald-400"
          >
            Privacy & Terms
          </button>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <p className="font-bold uppercase tracking-wider text-white">Order Portal</p>
        <div>
          <button
            type="button"
            onClick={() => setIsAccountOpen(true)}
            className="text-slate-300 hover:text-emerald-400"
          >
            Sign In / Track My Orders
          </button>
        </div>
        <p className="text-slate-400">
          Orders outside United States, Canada, United Kingdom, Australia, Germany & France are not accepted.
        </p>
      </div>
    </div>

    <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6">
      © 2026 NEXORA GLOBAL
    </div>
  </footer>

  {activeProduct ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-black text-emerald-800">
              QUICK VIEW & BUNDLE CUSTOMIZER
            </span>
            <h3 className="mt-1 text-xl font-black text-slate-900">
              {String(activeProduct.title || "")}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setActiveProduct(null)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <div className="h-64 w-full overflow-hidden rounded-2xl bg-slate-100">
              {activeProduct.Video ? (
                <video
                  src={String(activeProduct.Video)}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={extractImageList(activeProduct)[activeGalleryIdx] || extractImageList(activeProduct)[0]}
                  alt={String(activeProduct.title || "Product")}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-contain p-4"
                />
              )}
            </div>

            <div className="mt-3 flex gap-2">
              {extractImageList(activeProduct).map((gUrl, gIdx) => (
                <button
                  key={gUrl + "-" + String(gIdx)}
                  type="button"
                  onClick={() => setActiveGalleryIdx(gIdx)}
                  className={
                    activeGalleryIdx === gIdx
                      ? "h-14 w-14 overflow-hidden rounded-xl border-2 border-emerald-500 bg-slate-50 p-1"
                      : "h-14 w-14 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1"
                  }
                >
                  <img
                    src={gUrl}
                    alt={"Thumbnail " + String(gIdx + 1)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-600">
              {String(activeProduct.description || "High-demand flagship release built for daily reliability.")}
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Bundle Tier
              </p>
              <div className="mt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => setBundleTier(1)}
                  className={
                    bundleTier === 1
                      ? "flex w-full items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-50/50 px-3.5 py-2.5 text-left text-xs font-bold"
                      : "flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs font-semibold"
                  }
                >
                  <span>1x Single — 50% OFF</span>
                  <span>{"$" + computeBundlePrice(activeProduct.price, 1)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBundleTier(2)}
                  className={
                    bundleTier === 2
                      ? "flex w-full items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-50/50 px-3.5 py-2.5 text-left text-xs font-bold"
                      : "flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs font-semibold"
                  }
                >
                  <span>2x Duo Pack — Extra 10% OFF</span>
                  <span>{"$" + computeBundlePrice(activeProduct.price, 2)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBundleTier(3)}
                  className={
                    bundleTier === 3
                      ? "flex w-full items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-50/50 px-3.5 py-2.5 text-left text-xs font-bold"
                      : "flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs font-semibold"
                  }
                >
                  <span>3x Family Pack — Extra 15% OFF</span>
                  <span>{"$" + computeBundlePrice(activeProduct.price, 3)}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Delivery Country Preview
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => applyCountryAndLanguage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
              >
                {SUPPORTED_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Other Country (Not Supported)">Other Country (Not Supported)</option>
              </select>
              {regionInfo ? (
                <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                  {regionInfo.days +
                    " via " +
                    regionInfo.courier +
                    " • Est. " +
                    formatEtaDate(nowMs + regionInfo.minDays * 86400000) +
                    " – " +
                    formatEtaDate(nowMs + regionInfo.maxDays * 86400000)}
                </p>
              ) : (
                <p className="mt-1.5 text-xs font-bold text-red-600">
                  Ordering Unavailable: NEXORA GLOBAL ships exclusively to United States, Canada, United Kingdom, Australia, Germany & France.
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => addItemToCart(activeProduct, bundleTier, computeBundlePrice(activeProduct.price, bundleTier))}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-black text-slate-900 hover:bg-slate-50"
              >
                {t.addToCart}
              </button>
              <button
                type="button"
                onClick={() => startCheckout(activeProduct, bundleTier, computeBundlePrice(activeProduct.price, bundleTier))}
                className="rounded-xl bg-emerald-600 px-4 py-3 text-xs font-black text-white hover:bg-emerald-500"
              >
                {t.buyNow + " — $" + computeBundlePrice(activeProduct.price, bundleTier)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null}

  {isCartOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-black text-slate-900">{t.cart}</h3>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
          >
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">Your cart is currently empty.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {cart.map((cItem, idx) => (
              <div
                key={String(cItem.id) + "-" + String(idx)}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={cItem.image}
                    alt={String(cItem.title)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-12 w-12 rounded-lg object-contain bg-slate-50 p-1"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">{String(cItem.title)}</p>
                    <p className="text-[11px] text-slate-500">
                      {"Qty: " + String(cItem.qty) + " • $" + String(cItem.price)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-xs font-bold text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-sm font-black">
              <span>Subtotal</span>
              <span>{"$" + cartTotal}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setCheckoutItem({
                  title: "Cart Bundle (" + String(cart.length) + " items)",
                  unitPrice: cartTotal,
                  totalPrice: cartTotal,
                  image: cart[0] ? cart[0].image : heroImages[0]
                });
                setCheckoutQty(1);
                setIsCheckoutOpen(true);
              }}
              className="w-full rounded-xl bg-emerald-600 py-3 text-xs font-black text-white hover:bg-emerald-500"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  ) : null}

  {isCheckoutOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-black text-slate-900">Express Global Checkout</h3>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleCheckoutSubmit} className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 text-xs font-bold">
            <span>{checkoutItem ? checkoutItem.title : "Selected Order"}</span>
            <span className="text-sm font-black text-emerald-700">
              {"$" + String((checkoutItem && checkoutItem.totalPrice) || cartTotal)}
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Country / Region</label>
            <select
              value={selectedCountry}
              onChange={(e) => applyCountryAndLanguage(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value="Other Country (Not Supported)">Other Country (Not Supported)</option>
            </select>
          </div>

          {!isSupportedCountry ? (
            <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-black text-red-700">
              ⚠️ Ordering Unavailable: NEXORA GLOBAL ships exclusively to United States, Canada, United Kingdom, Australia, Germany & France.
            </div>
          ) : regionInfo ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
              {regionInfo.days +
                " via " +
                regionInfo.courier +
                " • Estimated Arrival: " +
                formatEtaDate(nowMs + regionInfo.minDays * 86400000) +
                " – " +
                formatEtaDate(nowMs + regionInfo.maxDays * 86400000)}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Email for Order Tracking</label>
              <input
                type="email"
                required
                value={custEmail}
                onChange={(e) => setCustEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Street Address</label>
            <input
              type="text"
              required
              value={custAddress}
              onChange={(e) => setCustAddress(e.target.value)}
              placeholder="742 Evergreen Terrace"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">City</label>
              <input
                type="text"
                required
                value={custCity}
                onChange={(e) => setCustCity(e.target.value)}
                placeholder="City"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Postal Code</label>
              <input
                type="text"
                required
                value={custPostal}
                onChange={(e) => setCustPostal(e.target.value)}
                placeholder="Postal / ZIP"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isSupportedCountry}
            className={
              !isSupportedCountry
                ? "w-full cursor-not-allowed rounded-xl bg-slate-300 py-3 text-xs font-black text-slate-500"
                : "w-full rounded-xl bg-emerald-600 py-3 text-xs font-black text-white hover:bg-emerald-500"
            }
          >
            Continue to Secure Checkout
          </button>
        </form>
      </div>
    </div>
  ) : null}

  {isAccountOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg font-black text-slate-900">My Orders & Live Tracking</h3>
            <p className="text-xs text-slate-500">
              Sign in with your checkout Gmail/email to view live shipment status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsAccountOpen(false)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleAccountSignIn} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            value={accountEmailInput}
            onChange={(e) => setAccountEmailInput(e.target.value)}
            placeholder="Enter your order email..."
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-black text-white hover:bg-emerald-600"
          >
            Sign In & Sync
          </button>
        </form>

        {savedEmail ? (
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>{"Active email: " + savedEmail}</span>
            <button
              type="button"
              onClick={() => fetchOrdersByEmail(savedEmail)}
              className="font-bold text-emerald-700 hover:underline"
            >
              Refresh Orders
            </button>
          </div>
        ) : null}

        {actionFeedback ? (
          <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
            {actionFeedback}
          </div>
        ) : null}

        <div className="mt-5 space-y-4">
          {loadingOrders ? (
            <p className="text-sm text-slate-500">Loading your orders...</p>
          ) : trackedOrders.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-5 text-center text-sm text-slate-500">
              No orders synced for this email yet.
            </p>
          ) : (
            trackedOrders.map((ord, idx) => {
              const oid = String((ord && (ord.orderId || ord.id)) || ("ORD-" + String(idx + 1)));
              const statusStr = String((ord && ord.status) || "Pending");
              const createdMs = Date.parse(String((ord && ord.createdAt) || ""));
              const elapsedMs = createdMs > 0 && nowMs > 0 ? nowMs - createdMs : -1;
              const canCancel = statusStr === "Pending" && elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000;
              const canReturn = statusStr.toLowerCase() === "delivered";

              return (
                <div
                  key={oid + "-" + String(idx)}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-black text-slate-900">{"Order #" + oid}</p>
                      <p className="text-xs text-slate-600">
                        {String((ord && ord.productTitle) || "Flagship Drop") +
                          " • $" +
                          String((ord && ord.totalPrice) || "")}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800">
                      {statusStr}
                    </span>
                  </div>

                  <div className="mt-4 border-l-2 border-emerald-500 pl-4 text-xs text-slate-600 space-y-2">
                    <div>
                      <span className="font-bold text-slate-900">Order Placed</span> — Confirmed in system
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">Courier Dispatch</span> —{" "}
                      {String((ord && ord.country) || selectedCountry) +
                        " (" +
                        String((ord && ord.courier) || "Tracked Courier") +
                        ")"}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">Current Status</span> — {statusStr}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {canCancel ? (
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(ord)}
                        className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                      >
                        Cancel Order (12h)
                      </button>
                    ) : null}
                    {canReturn ? (
                      <button
                        type="button"
                        onClick={() => handleReturnOrder(ord)}
                        className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-50"
                      >
                        Request Return / Refund (7d)
                      </button>
                    ) : null}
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-black text-slate-900">
            {policyModal === "shipping"
              ? "Shipping & Delivery Policy"
              : policyModal === "returns"
                ? "Returns, Cancellations & Refunds"
                : "Privacy & Terms"}
          </h3>
          <button
            type="button"
            onClick={() => setPolicyModal("")}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
          >
            Close
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-700">
          <p>
            NEXORA GLOBAL ships exclusively to 6 supported countries: United States, Canada, United Kingdom, Australia, Germany & France. Orders outside these 6 countries are not accepted.
          </p>
          <p>
            Transit windows (8–14 Business Days): United States (8–12 Business Days), United Kingdom (8–12 Business Days), Australia (8–13 Business Days), Canada (9–14 Business Days), Germany (9–14 Business Days), and France (9–14 Business Days).
          </p>
          <p>
            Pending orders may be cancelled within 12 hours of placement, and delivered orders are eligible for return/refund requests within 7 days of delivery.
          </p>
          <p className="font-bold text-slate-900">
            {"Official Support Email: " + SUPPORT_EMAIL}
          </p>
        </div>
      </div>
    </div>
  ) : null}

  {showToast ? (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs rounded-2xl border border-white/15 bg-[#09090B]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md">
      {TOAST_BUYER_POOL[toastIndex]}
    </div>
  ) : null}

  <div className="fixed bottom-4 right-4 z-40">
    {chatOpen ? (
      <div className="w-80 rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <span className="text-xs font-black text-slate-900">{t.chatTitle}</span>
          <button
            type="button"
            onClick={() => setChatOpen(false)}
            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700"
          >
            Close
          </button>
        </div>

        <div className="mt-3 max-h-48 space-y-2 overflow-y-auto text-xs">
          {chatMessages.map((m, idx) => (
            <div
              key={String(idx)}
              className={
                m.sender === "user"
                  ? "ml-auto rounded-2xl bg-emerald-600 px-3 py-2 text-white"
                  : "mr-auto rounded-2xl bg-slate-100 px-3 py-2 text-slate-800"
              }
            >
              {String(m.text)}
            </div>
          ))}
        </div>

        <form onSubmit={handleSendChat} className="mt-3 flex gap-1.5">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={t.chatPlaceholder}
            className="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-black text-white hover:bg-emerald-500"
          >
            Send
          </button>
        </form>
      </div>
    ) : (
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-black text-slate-950 shadow-xl transition hover:scale-105 hover:bg-emerald-400"
      >
        <span className="h-2 w-2 rounded-full bg-slate-950" />
        <span>{t.chatTitle}</span>
      </button>
    )}
  </div>
</div>

```

);
}
