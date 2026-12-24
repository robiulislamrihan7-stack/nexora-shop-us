"use client";
import React, { useState, useEffect } from "react";

const SCRIPT_HOST = ["https:/", "script.google.com", "macros", "s"].join("/") + "/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = ["https:/", "nexora325.gumroad.com", "l", "hgact"].join("/");
const POLICY_EMAIL = "nexora.usa.help@gmail.com";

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
badge: "OFFICIAL FLAGSHIP STORE • VIRAL SMART TECH",
heroTitle: "Next-Gen Smart Tech. Engineered to Amaze.",
heroSub: "Precision-built essentials with insured global delivery across 6 regions and 50% OFF flash pricing.",
heroCta: "Claim 50% OFF Flash Drops",
flashTitle: "50% OFF FLASH SALE",
trackOrder: "Track Order",
myOrders: "My Orders",
buyNow: "Buy Now",
quickView: "Quick View",
supportBtn: "24/7 Live Support",
supportWelcome: "Welcome to NEXORA GLOBAL 24/7 Live Support. Ask about flash drops, tracked shipping, or your order.",
chipOrder: "📦 Where is my order?",
chipDelivery: "🚚 Delivery Time & Couriers",
chipCancel: "❌ 12-Hour Cancel Policy",
chipReturn: "🔄 7-Day Return Policy"
},
DE: {
badge: "OFFICIAL FLAGSHIP STORE • VIRALE SMART-TECH",
heroTitle: "Smart-Tech der nächsten Generation. Entwickelt zum Staunen.",
heroSub: "Präzise gefertigte Essentials mit versichertem Versand in 6 Regionen und 50 % Flash-Rabatt.",
heroCta: "50 % Flash-Deals sichern",
flashTitle: "50 % FLASH-VERKAUF",
trackOrder: "Bestellung verfolgen",
myOrders: "Meine Bestellungen",
buyNow: "Jetzt kaufen",
quickView: "Schnellansicht",
supportBtn: "24/7 Live-Support",
supportWelcome: "Willkommen beim NEXORA GLOBAL 24/7 Live-Support. Fragen Sie nach Flash-Drops, Versandzeiten oder Ihrer Bestellung.",
chipOrder: "📦 Wo ist meine Bestellung?",
chipDelivery: "🚚 Lieferzeit & Versanddienstleister",
chipCancel: "❌ 12-Stunden-Stornierung",
chipReturn: "🔄 7-Tage-Rückgabe nach Zustellung"
},
FR: {
badge: "OFFICIAL FLAGSHIP STORE • TECH VIRALE NOUVELLE GÉNÉRATION",
heroTitle: "Smart-Tech Nouvelle Génération. Conçue pour Émerveiller.",
heroSub: "Essentiels de précision avec livraison suivie assurée vers 6 régions et remise flash de 50 %.",
heroCta: "Profiter des Drops Flash -50 %",
flashTitle: "VENTE FLASH -50 %",
trackOrder: "Suivre la commande",
myOrders: "Mes commandes",
buyNow: "Acheter maintenant",
quickView: "Aperçu rapide",
supportBtn: "Support en direct 24/7",
supportWelcome: "Bienvenue sur le support en direct 24/7 NEXORA GLOBAL. Posez vos questions sur les drops flash, la livraison ou votre commande.",
chipOrder: "📦 Où en est ma commande ?",
chipDelivery: "🚚 Délais & Transporteurs",
chipCancel: "❌ Annulation sous 12 heures",
chipReturn: "🔄 Retour sous 7 jours après livraison"
}
};

const INITIAL_REVIEWS = [
{ name: "Hannah Brooks", city: "Chicago, IL", rating: 5, text: "Packaging looked flagship-grade and tracking updated every single step. Arrived in 9 days!", time: "Just now" },
{ name: "Liam Gallagher", city: "Manchester, UK", rating: 5, text: "Ordered the 2x Duo Pack for me and my brother. Build quality genuinely feels twice the price.", time: "Just now" },
{ name: "Sofia Martinez", city: "Toronto, ON", rating: 5, text: "Saw this trending on Shorts and grabbed the 50% OFF flash drop. Zero regrets, works flawlessly.", time: "Just now" },
{ name: "Noah Jenkins", city: "Sydney, AU", rating: 5, text: "Live support answered in seconds when I asked about Australia Post tracking.", time: "Just now" },
{ name: "Clara Weber", city: "Munich, DE", rating: 5, text: "Clean design, fast DHL delivery, and the bundle discount made it an instant buy.", time: "Just now" },
{ name: "Lucas Moreau", city: "Lyon, FR", rating: 5, text: "Feels ultra-premium right out of the box. Already came back to grab another one as a gift.", time: "Just now" },
{ name: "Maya Patel", city: "Seattle, WA", rating: 5, text: "The 50% flash pricing is unreal for this level of finish. Tracking link worked immediately.", time: "Just now" },
{ name: "Ethan Wright", city: "London, UK", rating: 5, text: "Smooth checkout, instant confirmation, and delivered right on schedule by Royal Mail.", time: "Just now" },
{ name: "Chloe Bennett", city: "Melbourne, AU", rating: 5, text: "I love the minimal obsidian aesthetic and how easy it was to track my order right on the site.", time: "Just now" },
{ name: "Julian Schmidt", city: "Berlin, DE", rating: 5, text: "Exactly as shown in the demo video. Sturdy, sleek, and super intuitive to use daily.", time: "Just now" },
{ name: "Amelie Laurent", city: "Paris, FR", rating: 5, text: "Arrived safely in Paris with La Poste tracking. Easily one of my favorite online finds of 2026.", time: "Just now" },
{ name: "Owen Parker", city: "Miami, FL", rating: 5, text: "Grabbed the 3x Family Pack with the extra 15% off. Everyone loves theirs.", time: "Just now" }
];

const TOAST_BUYERS = [
"Daniel M. (Austin, TX)",
"Rachel K. (Vancouver, BC)",
"Oliver T. (Bristol, UK)",
"Grace H. (Brisbane, AU)",
"Felix R. (Hamburg, DE)",
"Camille D. (Bordeaux, FR)",
"Nathan S. (Denver, CO)",
"Isla B. (Edinburgh, UK)"
];

function extractImages(item: any): string[] {
const list: string[] = [];
const rawMain = item && item.Image ? String(item.Image) : "";
const rawMulti = item && item.Images ? String(item.Images) : "";
const parts = (rawMain + "," + rawMulti).split(",");
for (let i = 0; i < parts.length; i++) {
const clean = parts[i].trim();
if (clean.indexOf("http") === 0 && list.indexOf(clean) === -1) {
list.push(clean);
}
}
return list;
}

function formatCountdown(totalSeconds: number): string {
const safe = totalSeconds > 0 ? totalSeconds : 0;
const hrs = Math.floor(safe / 3600);
const mins = Math.floor((safe % 3600) / 60);
const secs = safe % 60;
return (hrs < 10 ? "0" + hrs : String(hrs)) + ":" + (mins < 10 ? "0" + mins : String(mins)) + ":" + (secs < 10 ? "0" + secs : String(secs));
}

function getDeliveryRangeText(country: string, baseMs: number): string {
const region = SHIPPING_REGIONS[country];
if (!region) {
return "Unavailable for this destination";
}
if (!baseMs) {
return region.days + " via " + region.courier;
}
const dayMs = 86400000;
const start = new Date(baseMs + region.minDays * dayMs);
const end = new Date(baseMs + region.maxDays * dayMs);
const opts: any = { month: "short", day: "numeric" };
return start.toLocaleDateString("en-US", opts) + " – " + end.toLocaleDateString("en-US", opts) + " (" + region.courier + ")";
}

export default function NexoraFlagshipStore() {
const [lang, setLang] = useState("EN");
const [products, setProducts] = useState([] as any[]);
const [loading, setLoading] = useState(true);
const [searchQuery, setSearchQuery] = useState("");
const [secondsLeft, setSecondsLeft] = useState(14382);
const [nowMs, setNowMs] = useState(0);

const [cart, setCart] = useState([] as any[]);
const [cartOpen, setCartOpen] = useState(false);

const [quickItem, setQuickItem] = useState(null as any);
const [quickImageIdx, setQuickImageIdx] = useState(0);
const [bundleQty, setBundleQty] = useState(1);

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [checkoutItems, setCheckoutItems] = useState([] as any[]);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custPhone, setCustPhone] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCity, setCustCity] = useState("");
const [custPostal, setCustPostal] = useState("");
const [custCountry, setCustCountry] = useState("United States");
const [submittingOrder, setSubmittingOrder] = useState(false);
const [orderMessage, setOrderMessage] = useState("");

const [trackedOrders, setTrackedOrders] = useState([] as any[]);
const [ordersModalOpen, setOrdersModalOpen] = useState(false);
const [ordersModalTab, setOrdersModalTab] = useState("orders");
const [trackSearchInput, setTrackSearchInput] = useState("");
const [trackingLoading, setTrackingLoading] = useState(false);
const [actionStatusMsg, setActionStatusMsg] = useState("");

const [reviews, setReviews] = useState(INITIAL_REVIEWS as any[]);
const [reviewStartIdx, setReviewStartIdx] = useState(0);
const [newRevName, setNewRevName] = useState("");
const [newRevCity, setNewRevCity] = useState("");
const [newRevText, setNewRevText] = useState("");
const [newRevRating, setNewRevRating] = useState(5);
const [reviewSubmitted, setReviewSubmitted] = useState(false);

const [toastIdx, setToastIdx] = useState(0);
const [toastVisible, setToastVisible] = useState(true);
const [brandOffset, setBrandOffset] = useState(0);

const [policyModalTitle, setPolicyModalTitle] = useState("");
const [policyModalBody, setPolicyModalBody] = useState("");

const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatLoading, setChatLoading] = useState(false);
const [chatMessages, setChatMessages] = useState([
{ role: "assistant", text: I18N.EN.supportWelcome }
] as any[]);

const t = I18N[lang] || I18N.EN;

const handleSelectCountry = (nextCountry: string) => {
setCustCountry(nextCountry);
const reg = SHIPPING_REGIONS[nextCountry];
if (reg && reg.lang) {
setLang(reg.lang);
}
};

const syncOrdersFromServer = (emailToSync: string) => {
const clean = emailToSync.trim();
if (!clean) {
return;
}
setTrackingLoading(true);
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(clean))
.then((res) => res.json())
.then((data) => {
const list = Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []);
if (list.length > 0) {
setTrackedOrders(list);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(list));
} catch (e) {}
}
setTrackingLoading(false);
})
.catch(() => {
setTrackingLoading(false);
});
};

useEffect(() => {
setNowMs(Date.now());
try {
const savedCart = localStorage.getItem("nexora_cart_v1");
if (savedCart) {
const parsedCart = JSON.parse(savedCart);
if (Array.isArray(parsedCart)) {
setCart(parsedCart);
}
}
const savedOrders = localStorage.getItem("nexora_orders_v1");
if (savedOrders) {
const parsedOrders = JSON.parse(savedOrders);
if (Array.isArray(parsedOrders)) {
setTrackedOrders(parsedOrders);
}
}
const savedEmail = localStorage.getItem("nexora_email_v1");
if (savedEmail) {
setCustEmail(savedEmail);
syncOrdersFromServer(savedEmail);
}
} catch (e) {}

```
fetch(PRODUCT_API_URL)
  .then((res) => res.json())
  .then((data) => {
    const arr = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []);
    setProducts(arr);
    setLoading(false);
  })
  .catch(() => {
    setLoading(false);
  });

```

}, []);

useEffect(() => {
const timer = setInterval(() => {
setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14400));
}, 1000);
return () => clearInterval(timer);
}, []);

useEffect(() => {
const revTimer = setInterval(() => {
setReviewStartIdx((prev) => (prev + 1) % reviews.length);
}, 5000);
return () => clearInterval(revTimer);
}, [reviews.length]);

useEffect(() => {
const toastTimer = setInterval(() => {
setToastVisible(false);
setTimeout(() => {
setToastIdx((prev) => (prev + 1) % TOAST_BUYERS.length);
setToastVisible(true);
}, 450);
}, 14000);
return () => clearInterval(toastTimer);
}, []);

useEffect(() => {
const stripTimer = setInterval(() => {
setBrandOffset((prev) => (prev + 1) % 360);
}, 45);
return () => clearInterval(stripTimer);
}, []);

const saveCart = (nextCart: any[]) => {
setCart(nextCart);
try {
localStorage.setItem("nexora_cart_v1", JSON.stringify(nextCart));
} catch (e) {}
};

const getBundleDiscountFactor = (qty: number): number => {
if (qty >= 3) {
return 0.85;
}
if (qty === 2) {
return 0.90;
}
return 1;
};

const addToCart = (item: any, qty: number) => {
const title = item && item.title ? String(item.title) : "Nexora Flagship Item";
const basePrice = Number(item && item.price ? item.price : 0);
const imgs = extractImages(item);
const existingIdx = cart.findIndex((c: any) => c.title === title);
const next = cart.slice();
if (existingIdx >= 0) {
next[existingIdx] = {
title: next[existingIdx].title,
price: basePrice,
qty: next[existingIdx].qty + qty,
image: next[existingIdx].image || (imgs[0] || "")
};
} else {
next.push({ title: title, price: basePrice, qty: qty, image: imgs[0] || "" });
}
saveCart(next);
setQuickItem(null);
setCartOpen(true);
};

const openDirectCheckout = (item: any, qty: number) => {
const title = item && item.title ? String(item.title) : "Nexora Flagship Item";
const basePrice = Number(item && item.price ? item.price : 0);
const imgs = extractImages(item);
setCheckoutItems([{ title: title, price: basePrice, qty: qty, image: imgs[0] || "" }]);
setOrderMessage("");
setQuickItem(null);
setCartOpen(false);
setCheckoutOpen(true);
};

const openCartCheckout = () => {
if (cart.length === 0) {
return;
}
setCheckoutItems(cart.slice());
setOrderMessage("");
setCartOpen(false);
setCheckoutOpen(true);
};

const calcCheckoutTotal = (): number => {
let raw = 0;
let totalQty = 0;
for (let i = 0; i < checkoutItems.length; i++) {
raw += Number(checkoutItems[i].price || 0) * Number(checkoutItems[i].qty || 1);
totalQty += Number(checkoutItems[i].qty || 1);
}
return Number((raw * getBundleDiscountFactor(totalQty)).toFixed(2));
};

const isSupportedCountry = SUPPORTED_COUNTRIES.indexOf(custCountry) >= 0;

const handlePlaceOrder = (e: any) => {
e.preventDefault();
if (!isSupportedCountry) {
setOrderMessage("Ordering Unavailable: NEXORA GLOBAL ships exclusively to United States, Canada, United Kingdom, Australia, Germany & France.");
return;
}
if (!custName.trim() || !custEmail.trim() || !custAddress.trim()) {
setOrderMessage("Please complete your name, email, and shipping address.");
return;
}
const currentNow = Date.now();
const orderId = "NX-" + String(currentNow).slice(-6);
const totalPrice = calcCheckoutTotal();
const region = SHIPPING_REGIONS[custCountry];
const orderPayload = {
id: orderId,
name: custName.trim(),
email: custEmail.trim(),
phone: custPhone.trim(),
address: custAddress.trim(),
city: custCity.trim(),
postal: custPostal.trim(),
country: custCountry,
language: lang,
courier: region.courier,
items: checkoutItems.map((it: any) => String(it.qty) + "x " + it.title).join(", "),
total: totalPrice.toFixed(2),
status: "Pending",
createdAt: currentNow,
date: new Date(currentNow).toISOString()
};

```
setSubmittingOrder(true);
setOrderMessage("Securing your order and redirecting to Gumroad checkout...");

const updatedOrders = [orderPayload].concat(trackedOrders);
setTrackedOrders(updatedOrders);
try {
  localStorage.setItem("nexora_orders_v1", JSON.stringify(updatedOrders));
  localStorage.setItem("nexora_email_v1", custEmail.trim());
} catch (err) {}

fetch(ORDER_API_URL, {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify(orderPayload)
}).catch(() => {});

const redirectUrl =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(custEmail.trim()) +
  "&price=" +
  encodeURIComponent(totalPrice.toFixed(2));

setTimeout(() => {
  setSubmittingOrder(false);
  window.location.href = redirectUrl;
}, 650);

```

};

const handleCancelOrder = (order: any) => {
setActionStatusMsg("Submitting 12-hour instant cancellation for Order #" + order.id + "...");
fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: order.id, email: order.email || custEmail, reason: "Customer requested 12h cancellation" })
}).catch(() => {});
const updated = trackedOrders.map((o: any) => (o.id === order.id ? { ...o, status: "Cancelled" } : o));
setTrackedOrders(updated);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(updated));
} catch (e) {}
setActionStatusMsg("Cancellation request submitted for Order #" + order.id + ".");
};

const handleReturnOrder = (order: any) => {
setActionStatusMsg("Submitting 7-day return / refund request for Order #" + order.id + "...");
fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: order.id, email: order.email || custEmail, reason: "Customer requested 7-day return" })
}).catch(() => {});
const updated = trackedOrders.map((o: any) => (o.id === order.id ? { ...o, status: "Return Requested" } : o));
setTrackedOrders(updated);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(updated));
} catch (e) {}
setActionStatusMsg("Return / refund request submitted for Order #" + order.id + ".");
};

const handleOpenOrdersModal = (tab: string) => {
setOrdersModalTab(tab);
setActionStatusMsg("");
setOrdersModalOpen(true);
try {
const savedEmail = localStorage.getItem("nexora_email_v1");
if (savedEmail) {
syncOrdersFromServer(savedEmail);
}
} catch (e) {}
};

const handleManualTrackSearch = (e: any) => {
e.preventDefault();
const val = trackSearchInput.trim();
if (val && val.indexOf("@") > 0) {
syncOrdersFromServer(val);
}
};

const handleAddReview = (e: any) => {
e.preventDefault();
if (!newRevName.trim() || !newRevText.trim()) {
return;
}
const created = {
name: newRevName.trim(),
city: newRevCity.trim() || "Verified Global Buyer",
rating: Number(newRevRating) || 5,
text: newRevText.trim(),
time: "Just now"
};
setReviews([created].concat(reviews));
setReviewStartIdx(0);
setNewRevName("");
setNewRevCity("");
setNewRevText("");
setReviewSubmitted(true);
setTimeout(() => setReviewSubmitted(false), 3500);
};

const buildLocalFallbackReply = (currentLang: string, activeOrder: any): string => {
const orderInfo = activeOrder ? " (Order #" + activeOrder.id + " — " + (activeOrder.status || "Pending") + ")" : "";
if (currentLang === "DE") {
return "Ihre Anfrage wurde direkt an unser System übermittelt" + orderInfo + ". Versand erfolgt in 8–14 Werktagen per DHL/Tracked Courier; Stornierung ist innerhalb von 12 Stunden möglich, Rückgabe 7 Tage nach Zustellung.";
}
if (currentLang === "FR") {
return "Votre demande a bien été enregistrée" + orderInfo + ". La livraison suivie prend 8 à 14 jours ouvrés ; l'annulation est disponible sous 12 heures et le retour sous 7 jours après livraison.";
}
return "Your request has been logged directly to our store operations queue" + orderInfo + ". Tracked delivery takes 8–14 business days; cancellations apply within 12 hours and returns within 7 days after delivery.";
};

const sendSupportMessage = (userText: string) => {
const cleanText = userText.trim();
if (!cleanText || chatLoading) {
return;
}
let loggedInEmail = custEmail;
try {
const stored = localStorage.getItem("nexora_email_v1");
if (stored) {
loggedInEmail = stored;
}
} catch (e) {}

```
const activeOrder = trackedOrders.length > 0 ? trackedOrders[0] : null;
const nextMessages = chatMessages.concat([{ role: "user", text: cleanText }]);
setChatMessages(nextMessages);
setChatInput("");
setChatLoading(true);

fetch(WEB_SUPPORT_API_URL, {
  method: "POST",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify({
    email: loggedInEmail || "Website Visitor",
    orderId: activeOrder ? activeOrder.id : "None",
    language: lang,
    ownerNotifyFormat: "BANGLA_AND_ENGLISH",
    message: cleanText
  })
})
  .then((res) => res.json())
  .then((data) => {
    const rawReply = data && data.reply ? String(data.reply) : (data && data.answer ? String(data.answer) : "");
    const reply = rawReply || buildLocalFallbackReply(lang, activeOrder);
    setChatMessages(nextMessages.concat([{ role: "assistant", text: reply }]));
    setChatLoading(false);
  })
  .catch(() => {
    setChatMessages(nextMessages.concat([{ role: "assistant", text: buildLocalFallbackReply(lang, activeOrder) }]));
    setChatLoading(false);
  });

```

};

const handleSendChat = (e: any) => {
e.preventDefault();
sendSupportMessage(chatInput);
};

const openPolicy = (title: string, body: string) => {
setPolicyModalTitle(title);
setPolicyModalBody(body);
};

const filteredProducts = products.filter((item: any) => {
if (!searchQuery.trim()) {
return true;
}
const q = searchQuery.toLowerCase();
const titleStr = item && item.title ? String(item.title).toLowerCase() : "";
const descStr = item && item.description ? String(item.description).toLowerCase() : "";
return titleStr.indexOf(q) >= 0 || descStr.indexOf(q) >= 0;
});

const heroProduct = products.length > 0 ? products[0] : null;
const heroImages = heroProduct ? extractImages(heroProduct) : [];
const cartCount = cart.reduce((acc: number, c: any) => acc + Number(c.qty || 1), 0);
const cartSubtotal = cart.reduce((acc: number, c: any) => acc + Number(c.price || 0) * Number(c.qty || 1), 0);

const visibleReviews: any[] = [];
for (let i = 0; i < 3; i++) {
if (reviews.length > 0) {
visibleReviews.push(reviews[(reviewStartIdx + i) % reviews.length]);
}
}

const displayedOrders = trackSearchInput.trim()
? trackedOrders.filter((o: any) => {
const q = trackSearchInput.trim().toLowerCase();
return String(o.id || "").toLowerCase().indexOf(q) >= 0 || String(o.email || "").toLowerCase().indexOf(q) >= 0;
})
: trackedOrders;

const checkoutTotal = calcCheckoutTotal();

return (


{"⚡ 50% OFF EXCLUSIVE FLASH DROP • FREE TRACKED SHIPPING • ENDS IN " + formatCountdown(secondsLeft)}


```
  <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-xl border-b border-white/10 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/40">
          <span className="text-[#09090B] font-black text-sm">N</span>
        </div>
        <span className="font-black tracking-widest text-base sm:text-lg text-white">NEXORA GLOBAL</span>
      </div>

      <div className="hidden md:flex flex-1 max-w-sm">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search drops..."
          className="w-full rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
        />
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="flex items-center rounded-full bg-white/10 border border-white/15 p-0.5 text-[11px] font-black">
          <button
            type="button"
            onClick={() => setLang("EN")}
            className={lang === "EN" ? "rounded-full bg-emerald-500 text-[#09090B] px-2 py-0.5" : "rounded-full text-slate-300 px-2 py-0.5"}
          >
            <span>EN</span>
          </button>
          <button
            type="button"
            onClick={() => setLang("DE")}
            className={lang === "DE" ? "rounded-full bg-emerald-500 text-[#09090B] px-2 py-0.5" : "rounded-full text-slate-300 px-2 py-0.5"}
          >
            <span>DE</span>
          </button>
          <button
            type="button"
            onClick={() => setLang("FR")}
            className={lang === "FR" ? "rounded-full bg-emerald-500 text-[#09090B] px-2 py-0.5" : "rounded-full text-slate-300 px-2 py-0.5"}
          >
            <span>FR</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleOpenOrdersModal("track")}
          className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
        >
          <span>{t.trackOrder}</span>
        </button>
        <button
          type="button"
          onClick={() => handleOpenOrdersModal("orders")}
          className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
        >
          <span>{t.myOrders}</span>
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-white text-[#09090B] px-3.5 py-1.5 text-xs sm:text-sm font-bold hover:bg-emerald-400 transition-all duration-300"
        >
          <span>Cart</span>
          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-emerald-600 text-white text-xs font-black">
            {cartCount}
          </span>
        </button>
      </div>
    </div>
  </header>

  {trackedOrders.length > 0 && (
    <div
      onClick={() => handleOpenOrdersModal("track")}
      className="cursor-pointer bg-emerald-950 text-emerald-100 border-b border-emerald-500/30 py-2.5 px-4 text-center text-xs sm:text-sm font-medium hover:bg-emerald-900 transition-colors"
    >
      <span>{"📦 Package Status: " + (trackedOrders[0].status || "Pending") + " • Order #" + trackedOrders[0].id + " • Track Package >"}</span>
    </div>
  )}

  <section className="bg-[#09090B] text-white py-16 lg:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-bold tracking-wider uppercase text-emerald-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>{t.badge}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] bg-gradient-to-r from-white via-emerald-100 to-amber-300 bg-clip-text text-transparent">
          <span>{t.heroTitle}</span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
          <span>{t.heroSub}</span>
        </p>

        <div className="text-sm font-semibold text-amber-400">
          <span>4.98 ★ • 2,480+ Verified Global Buyers</span>
        </div>

        <div className="pt-2">
          <a
            href="#flash-sale"
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#09090B] font-black text-sm sm:text-base px-8 py-4 shadow-xl shadow-emerald-500/30 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300"
          >
            <span>{t.heroCta}</span>
          </a>
        </div>
      </div>

      <div className="group rounded-3xl bg-white/10 p-4 border border-white/15 shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] hover:border-emerald-400/60">
        <div className="relative rounded-2xl overflow-hidden bg-black/50 aspect-square flex items-center justify-center">
          <div className="absolute top-3 left-3 z-20 rounded-full bg-amber-500 text-[#09090B] text-xs font-black px-3 py-1 shadow-lg">
            <span>🔥 #1 VIRAL DROP</span>
          </div>
          {heroProduct && heroProduct.Video && String(heroProduct.Video).indexOf("http") === 0 ? (
            <video
              src={String(heroProduct.Video)}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : heroImages.length > 0 ? (
            <img
              src={heroImages[0]}
              alt={heroProduct && heroProduct.title ? String(heroProduct.title) : "Nexora Flagship Drop"}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <div className="text-center p-8 text-slate-400">
              <p className="font-bold text-white text-lg">Loading Flagship Drop...</p>
            </div>
          )}
        </div>

        <div className="pt-4 px-1 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-white font-bold text-base truncate">
              {heroProduct && heroProduct.title ? String(heroProduct.title) : "NEXORA Flagship Edition"}
            </p>
            <p className="text-emerald-400 font-black text-lg">
              {heroProduct ? "$" + Number(heroProduct.price || 0).toFixed(2) : "50% OFF Live"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (heroProduct) {
                openDirectCheckout(heroProduct, 1);
              }
            }}
            className="shrink-0 rounded-full bg-amber-500 hover:bg-amber-400 text-[#09090B] font-black text-xs sm:text-sm px-5 py-3 hover:scale-105 transition-transform duration-300"
          >
            <span>Buy Now — 50% OFF</span>
          </button>
        </div>
      </div>
    </div>
  </section>

  <section className="bg-white border-b border-slate-100 py-6">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
        <p className="font-black text-slate-900 text-sm">50% OFF Flash Pricing</p>
      </div>
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
        <p className="font-black text-slate-900 text-sm">8–14 Day Tracked Delivery</p>
      </div>
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
        <p className="font-black text-slate-900 text-sm">12-Hour Instant Cancel</p>
      </div>
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
        <p className="font-black text-slate-900 text-sm">7-Day Post-Delivery Return</p>
      </div>
    </div>
  </section>

  <section id="flash-sale" className="bg-[#F8FAFC] py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-1">OFFICIAL FLAGSHIP STORE</p>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{t.flashTitle}</h2>
        </div>
        <div className="w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter drops..."
            className="w-full rounded-full bg-white border border-slate-200 px-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="rounded-3xl bg-white border border-slate-200 p-5 animate-pulse">
              <div className="aspect-square rounded-2xl bg-slate-200 mb-4"></div>
              <div className="h-5 bg-slate-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white border border-slate-200">
          <p className="font-bold text-slate-800 text-lg">No matching flagship products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item: any, idx: number) => {
            const imgs = extractImages(item);
            const mainImg = imgs.length > 0 ? imgs[0] : "";
            const activePrice = Number(item && item.price ? item.price : 0);
            const origPrice = (activePrice * 2).toFixed(2);
            const hasVideo = item && item.Video && String(item.Video).indexOf("http") === 0;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-emerald-400 group flex flex-col"
              >
                <div
                  onClick={() => {
                    setQuickItem(item);
                    setQuickImageIdx(0);
                    setBundleQty(1);
                  }}
                  className="aspect-square rounded-2xl bg-slate-50 overflow-hidden relative p-3 cursor-pointer mb-4"
                >
                  <div className="absolute top-3 left-3 z-10 rounded-full bg-emerald-600 text-white text-[11px] font-black px-2.5 py-1 shadow">
                    <span>SAVE 50%</span>
                  </div>
                  {hasVideo && (
                    <div className="absolute top-3 right-3 z-10 rounded-full bg-[#09090B]/85 text-white text-[11px] font-bold px-2.5 py-1">
                      <span>▶ Watch Demo</span>
                    </div>
                  )}
                  {mainImg ? (
                    <img
                      src={mainImg}
                      alt={item && item.title ? String(item.title) : "Nexora Product"}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-slate-400 text-sm font-semibold">
                      <span>NEXORA</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col">
                  <h3 className="font-bold text-slate-900 text-base line-clamp-2 min-h-[3rem]">
                    {item && item.title ? String(item.title) : "Flagship Smart Product"}
                  </h3>
                  <p className="text-xs font-bold text-amber-500 mt-1">4.9 ★</p>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-2xl font-black text-slate-900">{"$" + activePrice.toFixed(2)}</span>
                    <span className="text-sm text-slate-400 line-through">{"$" + origPrice}</span>
                  </div>
                  <p className="text-xs font-bold text-emerald-600 mt-1">
                    {"Save $" + activePrice.toFixed(2) + " Today"}
                  </p>

                  <div className="mt-3 mb-4">
                    <p className="text-[11px] font-bold text-amber-600 mb-1">🔥 Low Stock: Only 7 left</p>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="w-1/4 h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickItem(item);
                        setQuickImageIdx(0);
                        setBundleQty(1);
                      }}
                      className="rounded-xl border border-slate-300 text-slate-800 font-bold text-xs sm:text-sm py-2.5 hover:border-slate-900 hover:bg-slate-50 transition-all duration-300"
                    >
                      <span>{t.quickView}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDirectCheckout(item, 1)}
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm py-2.5 hover:scale-[1.03] transition-transform duration-300 shadow-sm"
                    >
                      <span>{t.buyNow}</span>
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

  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-1">GLOBAL SOCIAL PROOF</p>
        <h2 className="text-3xl font-black text-slate-900">Verified Buyer Reviews</h2>
      </div>
      <p className="text-sm font-bold text-amber-500">4.98 ★ • 2,480+ Reviews</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {visibleReviews.map((rev: any, idx: number) => (
        <div key={idx} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-amber-400 font-bold text-sm mb-2">★★★★★</p>
            <p className="text-slate-700 text-sm leading-relaxed">{rev.text}</p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-slate-900">{rev.name}</p>
              <p className="text-slate-500">{rev.city}</p>
            </div>
            <span className="text-emerald-600 font-bold">{rev.time}</span>
          </div>
        </div>
      ))}
    </div>

    <form onSubmit={handleAddReview} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
      <h3 className="font-black text-slate-900 text-lg mb-4">Write a Review</h3>
      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        <input
          type="text"
          value={newRevName}
          onChange={(e) => setNewRevName(e.target.value)}
          placeholder="Your name"
          required
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
        />
        <input
          type="text"
          value={newRevCity}
          onChange={(e) => setNewRevCity(e.target.value)}
          placeholder="City, Country"
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
        />
        <select
          value={newRevRating}
          onChange={(e) => setNewRevRating(Number(e.target.value))}
          className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
        >
          <option value={5}>5 Stars — Loved It</option>
          <option value={4}>4 Stars — Great</option>
        </select>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={newRevText}
          onChange={(e) => setNewRevText(e.target.value)}
          placeholder="Share your experience..."
          required
          className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#09090B] hover:bg-emerald-600 text-white font-bold text-sm px-6 py-2.5 transition-colors"
        >
          <span>Post Review</span>
        </button>
      </div>
      {reviewSubmitted && (
        <p className="text-emerald-600 text-xs font-bold mt-3">Review published! Showing at top now.</p>
      )}
    </form>
  </section>

  <div className="bg-slate-900 border-t border-white/10 py-5 overflow-hidden">
    <div
      className="flex items-center gap-12 whitespace-nowrap text-white/85"
      style={{ transform: "translateX(-" + brandOffset + "px)" }}
    >
      <span className="font-black tracking-[0.25em] text-xl">NEXORA GLOBAL</span>
      <span className="font-serif italic font-semibold text-2xl text-emerald-400">NEXORA GLOBAL</span>
      <span className="font-mono font-bold tracking-widest text-lg">NEXORA GLOBAL</span>
      <span className="font-extrabold uppercase text-2xl tracking-tight text-amber-400">NEXORA GLOBAL</span>
      <span className="font-light tracking-[0.35em] text-xl">NEXORA GLOBAL</span>
      <span className="font-black tracking-[0.25em] text-xl">NEXORA GLOBAL</span>
      <span className="font-serif italic font-semibold text-2xl text-emerald-400">NEXORA GLOBAL</span>
      <span className="font-mono font-bold tracking-widest text-lg">NEXORA GLOBAL</span>
    </div>
  </div>

  <footer className="bg-[#09090B] text-slate-400 py-14 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <p className="text-white font-black tracking-widest text-lg mb-3">NEXORA GLOBAL</p>
        <p className="text-sm leading-relaxed">Official Flagship Store for high-conversion smart tech with tracked delivery.</p>
        <p className="text-xs text-slate-500 mt-4">© 2026 NEXORA GLOBAL</p>
      </div>

      <div>
        <p className="text-white font-bold text-sm mb-3">Supported Countries</p>
        <p className="text-sm leading-relaxed">United States, Canada, United Kingdom, Australia, Germany & France</p>
        <p className="text-xs text-emerald-400 mt-2">USPS, UPS, Royal Mail, Canada Post, Australia Post & DHL</p>
      </div>

      <div>
        <p className="text-white font-bold text-sm mb-3">Policies</p>
        <div className="flex flex-col items-start gap-2 text-sm">
          <button
            type="button"
            onClick={() =>
              openPolicy(
                "Shipping & Delivery Policy",
                "Tracked delivery takes 8–14 business days across United States, Canada, United Kingdom, Australia, Germany & France. Policy contact: " +
                  POLICY_EMAIL
              )
            }
            className="hover:text-white transition-colors"
          >
            <span>Shipping & Delivery Policy</span>
          </button>
          <button
            type="button"
            onClick={() =>
              openPolicy(
                "12-Hour Cancel Policy",
                "Orders in Pending status may be cancelled within 12 hours of placement in My Orders. Policy contact: " +
                  POLICY_EMAIL
              )
            }
            className="hover:text-white transition-colors"
          >
            <span>12-Hour Cancel Policy</span>
          </button>
          <button
            type="button"
            onClick={() =>
              openPolicy(
                "7-Day Return Policy",
                "Delivered orders are eligible for a 7-day post-delivery return / refund request in My Orders. Policy contact: " +
                  POLICY_EMAIL
              )
            }
            className="hover:text-white transition-colors"
          >
            <span>7-Day Return Policy</span>
          </button>
          <button
            type="button"
            onClick={() =>
              openPolicy(
                "Privacy & Legal Policy",
                "NEXORA GLOBAL processes shipping and order details solely to fulfill and track your flagship orders. Legal contact: " +
                  POLICY_EMAIL
              )
            }
            className="hover:text-white transition-colors"
          >
            <span>Privacy & Legal Policy</span>
          </button>
        </div>
      </div>

      <div>
        <p className="text-white font-bold text-sm mb-3">Legal & Policy Inquiries</p>
        <a href={"mailto:" + POLICY_EMAIL} className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold block">
          {POLICY_EMAIL}
        </a>
      </div>
    </div>
  </footer>

  {toastVisible && (
    <div className="fixed bottom-5 left-5 z-30 hidden sm:flex items-center gap-2.5 rounded-full bg-white border border-slate-200 shadow-xl px-4 py-2.5 text-xs font-bold text-slate-800">
      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
      <span>{TOAST_BUYERS[toastIdx] + " ordered 2 mins ago ✓"}</span>
    </div>
  )}

  <button
    type="button"
    onClick={() => setChatOpen(!chatOpen)}
    className="fixed bottom-5 right-5 z-40 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm px-5 py-3.5 shadow-2xl shadow-emerald-600/40 hover:scale-105 transition-all duration-300"
  >
    <span>{t.supportBtn}</span>
  </button>

  {chatOpen && (
    <div className="fixed bottom-20 right-5 z-40 w-[90vw] max-w-sm rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
      <div className="bg-[#09090B] text-white px-4 py-3 flex items-center justify-between">
        <span className="font-bold text-sm">{t.supportBtn}</span>
        <button type="button" onClick={() => setChatOpen(false)} className="text-xs text-slate-300 hover:text-white">
          <span>✕</span>
        </button>
      </div>

      {trackedOrders.length > 0 && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <p className="font-black text-slate-900 truncate">{"Active Order #" + trackedOrders[0].id}</p>
            <p className="text-emerald-700 font-bold">{"Status: " + (trackedOrders[0].status || "Pending")}</p>
          </div>
          <button
            type="button"
            onClick={() => handleOpenOrdersModal("track")}
            className="shrink-0 rounded-lg bg-emerald-600 text-white font-bold px-2.5 py-1 text-[11px]"
          >
            <span>Track</span>
          </button>
        </div>
      )}

      <div className="px-3 pt-2.5 pb-1.5 flex flex-wrap gap-1.5 bg-white border-b border-slate-100">
        <button
          type="button"
          onClick={() => sendSupportMessage(t.chipOrder)}
          className="rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-[11px] font-bold px-2.5 py-1 transition-colors"
        >
          <span>{t.chipOrder}</span>
        </button>
        <button
          type="button"
          onClick={() => sendSupportMessage(t.chipDelivery)}
          className="rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-[11px] font-bold px-2.5 py-1 transition-colors"
        >
          <span>{t.chipDelivery}</span>
        </button>
        <button
          type="button"
          onClick={() => sendSupportMessage(t.chipCancel)}
          className="rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-[11px] font-bold px-2.5 py-1 transition-colors"
        >
          <span>{t.chipCancel}</span>
        </button>
        <button
          type="button"
          onClick={() => sendSupportMessage(t.chipReturn)}
          className="rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-[11px] font-bold px-2.5 py-1 transition-colors"
        >
          <span>{t.chipReturn}</span>
        </button>
      </div>

      <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50">
        {chatMessages.map((m: any, idx: number) => (
          <div
            key={idx}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl bg-emerald-600 text-white px-3.5 py-2 text-xs leading-relaxed"
                : "mr-auto max-w-[85%] rounded-2xl bg-white border border-slate-200 text-slate-800 px-3.5 py-2 text-xs leading-relaxed"
            }
          >
            <span>{m.text}</span>
          </div>
        ))}
        {chatLoading && (
          <div className="mr-auto rounded-2xl bg-white border border-slate-200 text-slate-500 px-3.5 py-2 text-xs">
            <span>Checking & escalating to store queue...</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200 bg-white flex gap-2">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Ask support or request special help..."
          className="flex-1 rounded-full border border-slate-300 px-3.5 py-2 text-xs focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          className="rounded-full bg-[#09090B] text-white font-bold text-xs px-4 py-2 hover:bg-emerald-600 transition-colors"
        >
          <span>Send</span>
        </button>
      </form>
    </div>
  )}

  {quickItem && (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl grid md:grid-cols-2 max-h-[90vh] overflow-y-auto relative">
        <button
          type="button"
          onClick={() => setQuickItem(null)}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center"
        >
          <span>✕</span>
        </button>

        <div className="p-6 bg-slate-50 flex flex-col gap-4">
          <div className="aspect-square rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center p-3">
            {quickItem.Video && String(quickItem.Video).indexOf("http") === 0 && quickImageIdx === 0 ? (
              <video src={String(quickItem.Video)} controls autoPlay muted loop playsInline className="w-full h-full object-contain" />
            ) : (
              <img
                src={extractImages(quickItem)[quickImageIdx] || extractImages(quickItem)[0] || ""}
                alt={String(quickItem.title || "Product")}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-contain"
              />
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {extractImages(quickItem).map((imgUrl: string, i: number) => (
              <button
                key={i}
                type="button"
                onClick={() => setQuickImageIdx(i)}
                className={
                  quickImageIdx === i
                    ? "w-14 h-14 rounded-xl border-2 border-emerald-500 overflow-hidden shrink-0 bg-white p-1"
                    : "w-14 h-14 rounded-xl border border-slate-200 overflow-hidden shrink-0 bg-white p-1"
                }
              >
                <img src={imgUrl} alt="Thumbnail" referrerPolicy="no-referrer" loading="lazy" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div>
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-1">50% OFF FLASH SALE</p>
            <h3 className="text-2xl font-black text-slate-900">{String(quickItem.title || "Flagship Product")}</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {String(quickItem.description || "Engineered for everyday excellence with insured tracked shipping.")}
            </p>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-black text-slate-900 uppercase tracking-wide">Select Bundle Tier</p>
              <button
                type="button"
                onClick={() => setBundleQty(1)}
                className={
                  bundleQty === 1
                    ? "w-full text-left rounded-xl border-2 border-emerald-500 bg-emerald-50 px-4 py-3 text-sm font-bold flex justify-between"
                    : "w-full text-left rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold flex justify-between"
                }
              >
                <span>1x Single — 50% OFF</span>
                <span>{"$" + Number(quickItem.price || 0).toFixed(2)}</span>
              </button>
              <button
                type="button"
                onClick={() => setBundleQty(2)}
                className={
                  bundleQty === 2
                    ? "w-full text-left rounded-xl border-2 border-emerald-500 bg-emerald-50 px-4 py-3 text-sm font-bold flex justify-between"
                    : "w-full text-left rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold flex justify-between"
                }
              >
                <span>2x Duo Pack — Extra 10% OFF</span>
                <span>{"$" + (Number(quickItem.price || 0) * 2 * 0.9).toFixed(2)}</span>
              </button>
              <button
                type="button"
                onClick={() => setBundleQty(3)}
                className={
                  bundleQty === 3
                    ? "w-full text-left rounded-xl border-2 border-emerald-500 bg-emerald-50 px-4 py-3 text-sm font-bold flex justify-between"
                    : "w-full text-left rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold flex justify-between"
                }
              >
                <span>3x Family Pack — Extra 15% OFF</span>
                <span>{"$" + (Number(quickItem.price || 0) * 3 * 0.85).toFixed(2)}</span>
              </button>
            </div>

            <p className="text-xs font-semibold text-slate-500 mt-4">8–14 Business Days Tracked</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => addToCart(quickItem, bundleQty)}
              className="rounded-xl border border-slate-900 text-slate-900 font-bold text-sm py-3 hover:bg-slate-100 transition-colors"
            >
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={() => openDirectCheckout(quickItem, bundleQty)}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm py-3 transition-colors"
            >
              <span>{t.buyNow}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )}

  {cartOpen && (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-black text-lg text-slate-900">Your Cart</h3>
          <button type="button" onClick={() => setCartOpen(false)} className="text-slate-500 hover:text-slate-900 font-bold">
            <span>✕</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-12">Your cart is currently empty.</p>
          ) : (
            cart.map((c: any, idx: number) => (
              <div key={idx} className="flex gap-3 p-3 rounded-2xl border border-slate-200 items-center">
                {c.image && (
                  <img src={c.image} alt={c.title} referrerPolicy="no-referrer" loading="lazy" className="w-16 h-16 rounded-xl object-contain bg-slate-50 p-1" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-slate-900 truncate">{c.title}</p>
                  <p className="text-xs text-slate-500">{"Qty: " + c.qty + " • $" + (Number(c.price || 0) * Number(c.qty || 1)).toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => saveCart(cart.filter((_: any, i: number) => i !== idx))}
                  className="text-xs text-red-500 font-bold"
                >
                  <span>Remove</span>
                </button>
              </div>
            ))
          )}
        </div>
        <div className="p-5 border-t border-slate-200 space-y-3">
          <div className="flex justify-between font-black text-base text-slate-900">
            <span>Subtotal</span>
            <span>{"$" + cartSubtotal.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={openCartCheckout}
            className="w-full rounded-xl bg-emerald-600 disabled:bg-slate-300 hover:bg-emerald-500 text-white font-black text-sm py-3.5 transition-colors"
          >
            <span>Proceed to Checkout</span>
          </button>
        </div>
      </div>
    </div>
  )}

  {checkoutOpen && (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={() => setCheckoutOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center"
        >
          <span>✕</span>
        </button>
        <h3 className="text-2xl font-black text-slate-900 mb-1">Express Checkout</h3>
        <p className="text-xs text-slate-500 mb-5">Secured by Gumroad • Insured tracked shipping</p>

        <form onSubmit={handlePlaceOrder} className="space-y-3.5">
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              placeholder="Full Name"
              required
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
            <input
              type="email"
              value={custEmail}
              onChange={(e) => setCustEmail(e.target.value)}
              placeholder="Email Address"
              required
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <input
            type="text"
            value={custPhone}
            onChange={(e) => setCustPhone(e.target.value)}
            placeholder="Phone Number"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
          />
          <input
            type="text"
            value={custAddress}
            onChange={(e) => setCustAddress(e.target.value)}
            placeholder="Street Address"
            required
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
          />
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={custCity}
              onChange={(e) => setCustCity(e.target.value)}
              placeholder="City"
              required
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
            <input
              type="text"
              value={custPostal}
              onChange={(e) => setCustPostal(e.target.value)}
              placeholder="Postal / ZIP Code"
              required
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <select
            value={custCountry}
            onChange={(e) => handleSelectCountry(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
          >
            {SUPPORTED_COUNTRIES.map((countryName: string) => (
              <option key={countryName} value={countryName}>{countryName}</option>
            ))}
            <option value="Other Country (Unsupported)">Other Country (Unsupported)</option>
          </select>

          {!isSupportedCountry ? (
            <div className="rounded-xl bg-red-50 border border-red-300 p-3 text-xs font-black text-red-700">
              <span>⚠️ Ordering Unavailable: NEXORA GLOBAL ships exclusively to United States, Canada, United Kingdom, Australia, Germany & France.</span>
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-800">
              <span>{"Estimated Arrival: " + getDeliveryRangeText(custCountry, nowMs)}</span>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex justify-between font-black text-slate-900">
            <span>Total Due</span>
            <span>{"$" + checkoutTotal.toFixed(2)}</span>
          </div>

          {orderMessage && (
            <p className="text-xs font-bold text-emerald-600">{orderMessage}</p>
          )}

          <button
            type="submit"
            disabled={!isSupportedCountry || submittingOrder}
            className="w-full rounded-xl bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-emerald-500 text-white font-black text-sm py-3.5 transition-colors"
          >
            <span>{submittingOrder ? "Processing..." : "Complete Order on Gumroad"}</span>
          </button>
        </form>
      </div>
    </div>
  )}

  {ordersModalOpen && (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={() => setOrdersModalOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center"
        >
          <span>✕</span>
        </button>

        <div className="flex gap-3 mb-5">
          <button
            type="button"
            onClick={() => setOrdersModalTab("track")}
            className={
              ordersModalTab === "track"
                ? "rounded-full bg-[#09090B] text-white px-4 py-1.5 text-xs font-bold"
                : "rounded-full bg-slate-100 text-slate-700 px-4 py-1.5 text-xs font-bold"
            }
          >
            <span>{t.trackOrder}</span>
          </button>
          <button
            type="button"
            onClick={() => setOrdersModalTab("orders")}
            className={
              ordersModalTab === "orders"
                ? "rounded-full bg-[#09090B] text-white px-4 py-1.5 text-xs font-bold"
                : "rounded-full bg-slate-100 text-slate-700 px-4 py-1.5 text-xs font-bold"
            }
          >
            <span>{t.myOrders}</span>
          </button>
        </div>

        <form onSubmit={handleManualTrackSearch} className="flex gap-2 mb-5">
          <input
            type="text"
            value={trackSearchInput}
            onChange={(e) => setTrackSearchInput(e.target.value)}
            placeholder="Optional: search by Order ID or email..."
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
          <button type="submit" className="rounded-xl bg-emerald-600 text-white font-bold text-xs px-4 py-2">
            <span>Sync</span>
          </button>
        </form>

        {actionStatusMsg && (
          <p className="mb-4 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">{actionStatusMsg}</p>
        )}

        {trackingLoading ? (
          <p className="text-sm text-slate-500 py-6 text-center">Syncing orders...</p>
        ) : displayedOrders.length === 0 ? (
          <p className="text-sm text-slate-500 py-6 text-center">No orders found yet. Orders placed here appear automatically.</p>
        ) : (
          <div className="space-y-4">
            {displayedOrders.map((order: any, idx: number) => {
              const createdMs = Number(order.createdAt || 0);
              const elapsedMs = createdMs && nowMs ? nowMs - createdMs : 0;
              const statusStr = String(order.status || "Pending");
              const canCancel = statusStr === "Pending" && elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000;
              const canReturn = statusStr.toLowerCase() === "delivered";
              return (
                <div key={idx} className="rounded-2xl border border-slate-200 p-4 space-y-3">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="font-black text-slate-900 text-sm">{"Order #" + order.id}</p>
                      <p className="text-xs text-slate-500">{String(order.items || "Nexora Order")}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1">
                      {statusStr}
                    </span>
                  </div>

                  <div className="pl-3 border-l-2 border-emerald-500 space-y-1.5 text-xs text-slate-600">
                    <p className="font-bold text-slate-900">Order Placed</p>
                    <p>{String(order.courier || "Global Tracked Courier") + " Dispatch Queue"}</p>
                    <p>In Transit — Tracked Delivery</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {canCancel && (
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(order)}
                        className="rounded-lg bg-red-50 border border-red-200 text-red-700 font-bold text-xs px-3 py-1.5 hover:bg-red-100"
                      >
                        <span>Cancel Order (12h)</span>
                      </button>
                    )}
                    {canReturn && (
                      <button
                        type="button"
                        onClick={() => handleReturnOrder(order)}
                        className="rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-bold text-xs px-3 py-1.5 hover:bg-amber-100"
                      >
                        <span>Request Return / Refund (7d)</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  )}

  {policyModalTitle && (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          type="button"
          onClick={() => setPolicyModalTitle("")}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center"
        >
          <span>✕</span>
        </button>
        <h3 className="text-xl font-black text-slate-900 mb-3">{policyModalTitle}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{policyModalBody}</p>
      </div>
    </div>
  )}
</div>

```

);
}
