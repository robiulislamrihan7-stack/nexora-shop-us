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

const SHIPPING_REGIONS: any = {
"United States": { courier: "USPS / UPS Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
"Canada": { courier: "Canada Post Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
"United Kingdom": { courier: "Royal Mail / Evri Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
"Australia": { courier: "Australia Post Tracked", days: "8–13 Business Days", minDays: 10, maxDays: 16 },
"Germany": { courier: "DHL / Hermes Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
"France": { courier: "La Poste / Colissimo Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 }
};

const SUPPORTED_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France"];

const REVIEW_POOL = [
{ author: "Marcus T. • Seattle, WA", rating: 5, timeLabel: "Just now", comment: "Arrived via USPS tracked with zero issues. Build feels rugged and well worth the 50% flash sale price." },
{ author: "Chloe B. • London, UK", rating: 5, timeLabel: "Just now", comment: "Saw the short clip and ordered right away. Smooth delivery to London and clean finish." },
{ author: "Liam O. • Toronto, CA", rating: 5, timeLabel: "1 min ago", comment: "Grabbed the 2x Duo Pack for home and office. Reliable performance every day." },
{ author: "Hannah W. • Sydney, AU", rating: 5, timeLabel: "2 mins ago", comment: "Tracked all the way from dispatch to Sydney. Super easy setup and solid value." },
{ author: "Ethan K. • Denver, CO", rating: 5, timeLabel: "4 mins ago", comment: "Great everyday gadget pickup. Compact size and responds fast." },
{ author: "Sophia R. • Miami, FL", rating: 5, timeLabel: "6 mins ago", comment: "Came well-packed and ready to use out of the box. Happy with the bundle deal." },
{ author: "Noah G. • Chicago, IL", rating: 5, timeLabel: "9 mins ago", comment: "Ordered during the flash sale and got clear updates. Works just as shown." },
{ author: "Amelia P. • Manchester, UK", rating: 5, timeLabel: "12 mins ago", comment: "Smart design and practical daily utility. Delivered smoothly to Manchester." },
{ author: "Lucas V. • Vancouver, CA", rating: 5, timeLabel: "16 mins ago", comment: "Family pack was a great buy. Everyone uses theirs daily." },
{ author: "Isabella C. • Dallas, TX", rating: 5, timeLabel: "21 mins ago", comment: "Tested the 24/7 live concierge for a quick shipping question and got instant help." },
{ author: "Mason D. • Phoenix, AZ", rating: 5, timeLabel: "27 mins ago", comment: "Fast US delivery and clean presentation. Looks sharp on the desk." },
{ author: "Zoe H. • Melbourne, AU", rating: 5, timeLabel: "34 mins ago", comment: "Lightweight, sturdy, and great value at half off." }
];

const TOAST_POOL = [
{ buyer: "Daniel M. • Austin, TX", item: "1x Single — 50% OFF", ago: "26 seconds ago" },
{ buyer: "Grace K. • Brisbane, AU", item: "2x Duo Pack — Extra 10% OFF", ago: "1 min ago" },
{ buyer: "Oliver H. • Bristol, UK", item: "1x Single — 50% OFF", ago: "2 mins ago" },
{ buyer: "Aria N. • Calgary, CA", item: "3x Family Pack — Extra 15% OFF", ago: "3 mins ago" },
{ buyer: "Julian F. • Berlin, DE", item: "1x Single — 50% OFF", ago: "4 mins ago" },
{ buyer: "Maya S. • Lyon, FR", item: "2x Duo Pack — Extra 10% OFF", ago: "6 mins ago" }
];

const [nowMs, setNowMs] = useState(0);
const [brandShift, setBrandShift] = useState(0);
const [products, setProducts] = useState([] as any[]);
const [loadingProducts, setLoadingProducts] = useState(true);
const [searchQuery, setSearchQuery] = useState("");

const [cart, setCart] = useState([] as any[]);
const [cartOpen, setCartOpen] = useState(false);

const [selectedProduct, setSelectedProduct] = useState(null as any);
const [activeMediaIndex, setActiveMediaIndex] = useState(0);
const [bundleTier, setBundleTier] = useState("1x");
const [modalTab, setModalTab] = useState("overview");

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custPhone, setCustPhone] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCity, setCustCity] = useState("");
const [custPostal, setCustPostal] = useState("");
const [custCountry, setCustCountry] = useState("United States");
const [submittingOrder, setSubmittingOrder] = useState(false);

const [trackedOrders, setTrackedOrders] = useState([] as any[]);
const [trackOpen, setTrackOpen] = useState(false);
const [lookupEmail, setLookupEmail] = useState("");
const [lookupOrderId, setLookupOrderId] = useState("");
const [loadingTrack, setLoadingTrack] = useState(false);
const [trackNotice, setTrackNotice] = useState("");
const [busyOrderId, setBusyOrderId] = useState("");

const [reviews, setReviews] = useState(REVIEW_POOL.map((r, i) => ({ ...r, id: "init-" + i })));
const [reviewCursor, setReviewCursor] = useState(0);
const [showReviewForm, setShowReviewForm] = useState(false);
const [revName, setRevName] = useState("");
const [revCity, setRevCity] = useState("");
const [revRating, setRevRating] = useState(5);
const [revText, setRevText] = useState("");

const [toastIdx, setToastIdx] = useState(0);
const [toastShow, setToastShow] = useState(true);

const [activePolicy, setActivePolicy] = useState("");

const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatSending, setChatSending] = useState(false);
const [chatList, setChatList] = useState([
{
sender: "ai",
text: "Welcome to NEXORA GLOBAL 24/7 Live AI Concierge. Ask about flash sale bundles, tracked shipping to USA/UK/Canada/Australia/Germany/France, order tracking, or returns."
}
] as any[]);

function normalizeOrderRow(raw: any, index: number) {
const idVal = String((raw && (raw.orderId || raw.id || raw.OrderId || raw.ID)) || "NX-" + (1000 + index));
const statusVal = String((raw && (raw.status || raw.Status || raw.orderStatus)) || "Pending");
const trackingVal = String((raw && (raw.tracking || raw.trackingNumber || raw.Tracking)) || "Pending");
const priceRaw = raw && (raw.price !== undefined && raw.price !== "" ? raw.price : raw["Selling Price"]);
const priceVal = priceRaw !== undefined && priceRaw !== null && String(priceRaw).trim() !== "" ? String(priceRaw) : "29.99";
const productVal = String((raw && (raw.items || raw.product || raw.title)) || "NEXORA Viral Smart Drop");
const emailVal = String((raw && (raw.email || raw.Email)) || "");
const createdRaw = (raw && (raw.createdAt || raw.timestamp || raw.date || raw.Date)) || "";
const createdMs = !isNaN(Date.parse(String(createdRaw))) ? Date.parse(String(createdRaw)) : Date.now();
return {
id: idVal,
status: statusVal,
tracking: trackingVal,
price: priceVal,
product: productVal,
email: emailVal,
createdAtMs: createdMs
};
}

async function syncOrdersForEmail(emailStr: string) {
if (!emailStr || !emailStr.trim()) return;
setLoadingTrack(true);
try {
const url = ORDER_API_URL + "?email=" + encodeURIComponent(emailStr.trim());
const res = await fetch(url, { method: "GET", cache: "no-store" });
const data = await res.json();
const rows = Array.isArray(data)
? data
: Array.isArray(data && data.orders)
? data.orders
: Array.isArray(data && data.data)
? data.data
: [];
if (rows.length > 0) {
const mapped = rows.map((r: any, idx: number) => normalizeOrderRow(r, idx));
setTrackedOrders((prev) => {
const merged = [...mapped];
prev.forEach((localItem) => {
if (!merged.some((m) => m.id === localItem.id)) {
merged.push(localItem);
}
});
try {
window.localStorage.setItem("nexora_orders_v1", JSON.stringify(merged));
} catch (e) {}
return merged;
});
}
} catch (e) {}
setLoadingTrack(false);
}

useEffect(() => {
setNowMs(Date.now());
const t1 = setInterval(() => {
setNowMs(Date.now());
}, 1000);

```
try {
  const savedEmail = window.localStorage.getItem("nexora_buyer_email") || "";
  const savedOrdersRaw = window.localStorage.getItem("nexora_orders_v1") || "[]";
  const parsedLocal = JSON.parse(savedOrdersRaw);
  if (Array.isArray(parsedLocal) && parsedLocal.length > 0) {
    setTrackedOrders(parsedLocal);
  }
  if (savedEmail) {
    setLookupEmail(savedEmail);
    syncOrdersForEmail(savedEmail);
  }
} catch (e) {}

return () => clearInterval(t1);

```

}, []);

useEffect(() => {
let dir = 1;
const shiftTimer = setInterval(() => {
setBrandShift((prev) => {
if (prev >= 24) dir = -1;
if (prev <= -24) dir = 1;
return prev + dir * 2;
});
}, 120);
return () => clearInterval(shiftTimer);
}, []);

useEffect(() => {
let alive = true;
async function fetchCatalog() {
setLoadingProducts(true);
try {
const res = await fetch(PRODUCT_API_URL, { method: "GET", cache: "no-store" });
const data = await res.json();
const list = Array.isArray(data)
? data
: Array.isArray(data && data.products)
? data.products
: Array.isArray(data && data.data)
? data.data
: [];
if (alive) {
setProducts(list);
setLoadingProducts(false);
}
} catch (e) {
if (alive) setLoadingProducts(false);
}
}
fetchCatalog();
return () => {
alive = false;
};
}, []);

useEffect(() => {
const revTimer = setInterval(() => {
setReviewCursor((prev) => {
const nextIdx = (prev + 1) % REVIEW_POOL.length;
const pick = REVIEW_POOL[nextIdx];
setReviews((curr) => [
{
id: "auto-" + Date.now() + "-" + nextIdx,
author: pick.author,
rating: pick.rating,
timeLabel: "Just now",
comment: pick.comment
},
...curr.slice(0, 14)
]);
return nextIdx;
});
}, 5000);
return () => clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = setInterval(() => {
setToastShow(false);
setTimeout(() => {
setToastIdx((prev) => (prev + 1) % TOAST_POOL.length);
setToastShow(true);
}, 300);
}, 14000);
return () => clearInterval(toastTimer);
}, []);

function getPriceNum(raw: any) {
const clean = String(raw === undefined || raw === null ? "0" : raw).replace(/[^0-9.]/g, "");
const parsed = parseFloat(clean);
return isNaN(parsed) || parsed <= 0 ? 29.99 : parsed;
}

function getBundleMeta(tier: string) {
if (tier === "2x") return { qty: 2, mult: 0.9, label: "2x Duo Pack — Extra 10% OFF" };
if (tier === "3x") return { qty: 3, mult: 0.85, label: "3x Family Pack — Extra 15% OFF" };
return { qty: 1, mult: 1, label: "1x Single — 50% OFF" };
}

function getBundlePrice(unitPrice: number, tier: string) {
const m = getBundleMeta(tier);
return Number((unitPrice * m.qty * m.mult).toFixed(2));
}

function getPrimaryImg(prod: any) {
if (prod && typeof prod.Image === "string" && prod.Image.trim() !== "") return prod.Image.trim();
if (prod && typeof prod.image === "string" && prod.image.trim() !== "") return prod.image.trim();
if (Array.isArray(prod && prod.Images) && prod.Images.length > 0) return String(prod.Images[0]).trim();
if (prod && typeof prod.Images === "string" && prod.Images.trim() !== "") {
const splitFirst = prod.Images.split(",")[0].trim();
if (splitFirst) return splitFirst;
}
return "[https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80)";
}

function getGalleryList(prod: any) {
const out = [] as string[];
const first = getPrimaryImg(prod);
if (first) out.push(first);
if (Array.isArray(prod && prod.Images)) {
prod.Images.forEach((u: any) => {
const s = String(u || "").trim();
if (s && out.indexOf(s) === -1) out.push(s);
});
} else if (prod && typeof prod.Images === "string" && prod.Images.trim() !== "") {
prod.Images.split(",").forEach((u: string) => {
const s = u.trim();
if (s && out.indexOf(s) === -1) out.push(s);
});
}
return out;
}

function hasVideo(prod: any) {
return Boolean(prod && typeof prod.Video === "string" && prod.Video.trim() !== "");
}

function formatTimer(ms: number) {
if (!ms || ms <= 0) return "03:48:12";
const span = 4 * 3600 * 1000;
const rem = span - (ms % span);
const totalSec = Math.max(0, Math.floor(rem / 1000));
const h = Math.floor(totalSec / 3600);
const m = Math.floor((totalSec % 3600) / 60);
const s = totalSec % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(h) + ":" + pad(m) + ":" + pad(s);
}

function formatShortDate(offsetMs: number) {
if (!offsetMs) return "Next Week";
const d = new Date(offsetMs);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
return months[d.getMonth()] + " " + String(d.getDate());
}

function addCartEntry(prod: any, tier: string, openCartAfter: boolean) {
const unit = getPriceNum(prod && prod.price);
const meta = getBundleMeta(tier);
const lineTotal = getBundlePrice(unit, tier);
const titleStr = prod && prod.title ? String(prod.title) : "NEXORA Viral Smart Drop";
setCart((prev) => [
...prev,
{
id: titleStr + "-" + tier + "-" + Date.now(),
title: titleStr,
image: getPrimaryImg(prod),
tierLabel: meta.label,
linePrice: lineTotal
}
]);
if (openCartAfter) {
setSelectedProduct(null);
setCartOpen(true);
}
}

const cartTotal = Number(cart.reduce((acc, c) => acc + (Number(c.linePrice) || 0), 0).toFixed(2));
const countrySupported = SUPPORTED_COUNTRIES.indexOf(custCountry) !== -1;
const activeRegion = SHIPPING_REGIONS[custCountry] || null;
const baseStamp = nowMs > 0 ? nowMs : Date.now();
const estStartStr = activeRegion ? formatShortDate(baseStamp + activeRegion.minDays * 86400000) : "";
const estEndStr = activeRegion ? formatShortDate(baseStamp + activeRegion.maxDays * 86400000) : "";

async function handleCheckoutSubmit(e: any) {
if (e && typeof e.preventDefault === "function") e.preventDefault();
if (!countrySupported) return;
const finalPrice = (cart.length > 0 ? cartTotal : 29.99).toFixed(2);
const summaryItem =
cart.length > 0 ? cart.map((c) => c.title + " (" + c.tierLabel + ")").join(" | ") : "NEXORA Viral Smart Drop (1x Single — 50% OFF)";
const newOrderId = "NX-" + String(Date.now()).slice(-6);
const createdStamp = Date.now();

```
const localRecord = normalizeOrderRow(
  {
    orderId: newOrderId,
    status: "Pending",
    tracking: "Pending",
    price: finalPrice,
    items: summaryItem,
    email: custEmail.trim(),
    createdAt: new Date(createdStamp).toISOString()
  },
  0
);

try {
  window.localStorage.setItem("nexora_buyer_email", custEmail.trim());
  const existingRaw = window.localStorage.getItem("nexora_orders_v1") || "[]";
  const existingArr = JSON.parse(existingRaw);
  const nextList = [localRecord, ...(Array.isArray(existingArr) ? existingArr : [])];
  window.localStorage.setItem("nexora_orders_v1", JSON.stringify(nextList));
  setTrackedOrders(nextList);
} catch (err) {}

setSubmittingOrder(true);
try {
  await fetch(ORDER_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      orderId: newOrderId,
      customerName: custName.trim(),
      email: custEmail.trim(),
      phone: custPhone.trim(),
      address: custAddress.trim(),
      city: custCity.trim(),
      postalCode: custPostal.trim(),
      country: custCountry,
      items: summaryItem,
      price: finalPrice,
      status: "Pending",
      tracking: "Pending",
      createdAt: new Date(createdStamp).toISOString()
    })
  });
} catch (err) {}

window.location.href =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(custEmail.trim()) +
  "&price=" +
  encodeURIComponent(finalPrice);

```

}

async function handleManualLookup(e: any) {
if (e && typeof e.preventDefault === "function") e.preventDefault();
setTrackNotice("");
if (!lookupEmail.trim() && !lookupOrderId.trim()) {
setTrackNotice("Enter an Order ID or email address to look up your package.");
return;
}
setLoadingTrack(true);
try {
const qUrl =
ORDER_API_URL +
"?email=" +
encodeURIComponent(lookupEmail.trim()) +
"&orderId=" +
encodeURIComponent(lookupOrderId.trim());
const res = await fetch(qUrl, { method: "GET", cache: "no-store" });
const data = await res.json();
const rows = Array.isArray(data)
? data
: Array.isArray(data && data.orders)
? data.orders
: Array.isArray(data && data.data)
? data.data
: [];
if (rows.length > 0) {
const mapped = rows.map((r: any, idx: number) => normalizeOrderRow(r, idx));
setTrackedOrders(mapped);
try {
window.localStorage.setItem("nexora_orders_v1", JSON.stringify(mapped));
if (lookupEmail.trim()) window.localStorage.setItem("nexora_buyer_email", lookupEmail.trim());
} catch (err) {}
} else {
setTrackNotice("No remote records matched yet. Showing any locally saved orders.");
}
} catch (err) {
setTrackNotice("Could not reach tracking server. Contact " + SUPPORT_EMAIL + " for help.");
}
setLoadingTrack(false);
}

async function handleCancelAction(ord: any) {
setBusyOrderId(ord.id);
setTrackNotice("");
try {
await fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
action: "cancel_order",
orderId: ord.id,
email: ord.email || lookupEmail.trim(),
price: ord.price,
requestedAt: new Date().toISOString()
})
});
setTrackNotice("12-hour cancellation submitted for Order #" + ord.id + ".");
} catch (err) {
setTrackNotice("Cancellation request sent. Support: " + SUPPORT_EMAIL);
}
setBusyOrderId("");
}

async function handleReturnAction(ord: any) {
setBusyOrderId(ord.id);
setTrackNotice("");
try {
await fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
action: "return_refund",
orderId: ord.id,
email: ord.email || lookupEmail.trim(),
price: ord.price,
requestedAt: new Date().toISOString()
})
});
setTrackNotice("Return / refund request submitted for Order #" + ord.id + ".");
} catch (err) {
setTrackNotice("Return request sent. Support: " + SUPPORT_EMAIL);
}
setBusyOrderId("");
}

function handleReviewSubmit(e: any) {
if (e && typeof e.preventDefault === "function") e.preventDefault();
if (!revName.trim() || !revText.trim()) return;
const tag = revCity.trim() ? revName.trim() + " • " + revCity.trim() : revName.trim() + " • Verified Buyer";
setReviews((prev) => [
{
id: "user-" + Date.now(),
author: tag,
rating: Number(revRating) || 5,
timeLabel: "Just now",
comment: revText.trim()
},
...prev
]);
setRevName("");
setRevCity("");
setRevRating(5);
setRevText("");
setShowReviewForm(false);
}

async function handleChatSend(e: any) {
if (e && typeof e.preventDefault === "function") e.preventDefault();
const msg = chatInput.trim();
if (!msg || chatSending) return;
setChatList((prev) => [...prev, { sender: "user", text: msg }]);
setChatInput("");
setChatSending(true);
try {
const res = await fetch(WEB_SUPPORT_API_URL, {
method: "POST",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ message: msg, store: "NEXORA GLOBAL", email: SUPPORT_EMAIL })
});
const ct = res.headers.get("content-type") || "";
let reply = "";
if (ct.indexOf("application/json") !== -1) {
const j = await res.json();
reply = String((j && (j.reply || j.response || j.message || j.answer)) || "");
} else {
reply = await res.text();
}
if (!reply.trim()) {
reply = "NEXORA GLOBAL Concierge: Need order help? Email " + SUPPORT_EMAIL + " anytime.";
}
setChatList((prev) => [...prev, { sender: "ai", text: reply.trim() }]);
} catch (err) {
setChatList((prev) => [
...prev,
{ sender: "ai", text: "Live connection busy. Email " + SUPPORT_EMAIL + " for immediate support." }
]);
}
setChatSending(false);
}

const filteredList = products.filter((item) => {
if (!searchQuery.trim()) return true;
const q = searchQuery.toLowerCase();
const t = String((item && item.title) || "").toLowerCase();
const d = String((item && item.description) || "").toLowerCase();
return t.indexOf(q) !== -1 || d.indexOf(q) !== -1;
});

const leadProduct = products.length > 0 ? products[0] : null;
const latestOrder = trackedOrders.length > 0 ? trackedOrders[0] : null;
const currentToast = TOAST_POOL[toastIdx % TOAST_POOL.length];

    <div className="min-h-screen bg-white text-slate-900">
      <div className="bg-slate-950 px-4 py-2 text-center text-xs font-bold tracking-wide text-white">
        <span>⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING • {formatTimer(nowMs)}</span>
      </div>

  <header className="sticky top-9 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-2.5 text-left group"
      >
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center font-black text-lg group-hover:bg-emerald-600 transition-all duration-500">
          N
        </div>
        <div>
          <div className="text-base sm:text-xl font-black tracking-tight text-slate-950">NEXORA GLOBAL</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 hidden sm:block">
            OFFICIAL FLAGSHIP STORE
          </div>
        </div>
      </button>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search trending viral drops..."
          className="w-full px-4 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-full focus:outline-none focus:bg-white focus:border-emerald-600"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTrackOpen(true)}
          className="px-3 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-full transition-all"
        >
          Track Order
        </button>
        <button
          type="button"
          onClick={() => setTrackOpen(true)}
          className="hidden sm:inline-block px-3 py-2 text-sm font-bold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-full transition-all"
        >
          My Orders
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all duration-500"
        >
          <span>Cart</span>
          <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold">
            {cart.length}
          </span>
        </button>
      </div>
    </div>
  </header>

  {latestOrder ? (
    <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <div className="font-bold text-slate-900">
          <span>{"📦 Package Status: " + latestOrder.status + " • Order #" + latestOrder.id + " • " + latestOrder.product}</span>
        </div>
        <button
          type="button"
          onClick={() => setTrackOpen(true)}
          className="px-3.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition-all"
        >
          {"Track Package >"}
        </button>
      </div>
    </div>
  ) : null}

  <section className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
          </span>
          <span>OFFICIAL FLAGSHIP STORE • 50% OFF EXCLUSIVE FLASH SALE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-[1.08]">
          Viral Smart Tech That Upgrades Your Everyday Life.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Trending Viral Drops built for daily convenience, paired with tracked shipping to the United States, Canada, United Kingdom, Australia, Germany &amp; France.
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-900 text-xs sm:text-sm font-bold">
          <span className="text-amber-500">4.98 ★</span>
          <span>(2,480+ Verified Buyers)</span>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="#viral-drops"
            className="px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-lg hover:-translate-y-1 transition-all duration-500"
          >
            Shop Trending Viral Drops
          </a>
          <button
            type="button"
            onClick={() => setTrackOpen(true)}
            className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm sm:text-base transition-all"
          >
            Live Package Tracker
          </button>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="group rounded-3xl bg-slate-950 p-4 sm:p-5 border border-slate-800 shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03]">
          <div className="flex items-center justify-between mb-3">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold">
              🔥 Viral #1 Bestseller
            </span>
            <span className="text-xs font-bold text-emerald-400">SAVE 50%</span>
          </div>

          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-900">
            {leadProduct && hasVideo(leadProduct) ? (
              <video
                src={String(leadProduct.Video).trim()}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
              />
            ) : (
              <img
                src={getPrimaryImg(leadProduct)}
                alt={leadProduct && leadProduct.title ? String(leadProduct.title) : "NEXORA Viral Smart Drop"}
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
              />
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="text-white font-bold text-base truncate">
              {leadProduct && leadProduct.title ? String(leadProduct.title) : "NEXORA Viral Smart Drop"}
            </div>
            {leadProduct ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(leadProduct);
                  setActiveMediaIndex(0);
                  setBundleTier("1x");
                  setModalTab("overview");
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shrink-0"
              >
                Quick View
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="bg-slate-900 text-white border-b border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm font-bold">
      <div className="p-3 rounded-2xl bg-slate-800/70">⚡ 50% OFF Flash Sale</div>
      <div className="p-3 rounded-2xl bg-slate-800/70">🚚 8–14 Day Tracked Shipping</div>
      <div className="p-3 rounded-2xl bg-slate-800/70">⏱ 12-Hour Instant Cancel</div>
      <div className="p-3 rounded-2xl bg-slate-800/70">↩ 7-Day Return Protection</div>
    </div>
  </section>

  <main id="viral-drops" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-16">
    <div>
      <div className="flex items-end justify-between gap-4 mb-7">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            OFFICIAL FLAGSHIP STORE
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950">Trending Viral Drops</h2>
        </div>
        <div className="text-xs sm:text-sm font-bold text-slate-600">
          <span>{filteredList.length + " Items"}</span>
        </div>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-96 rounded-3xl bg-white border border-slate-200 animate-pulse"></div>
          <div className="h-96 rounded-3xl bg-white border border-slate-200 animate-pulse"></div>
          <div className="h-96 rounded-3xl bg-white border border-slate-200 animate-pulse"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredList.map((prod, idx) => {
            const unitPrice = getPriceNum(prod && prod.price);
            const origPrice = (unitPrice * 2).toFixed(2);
            const title = prod && prod.title ? String(prod.title) : "NEXORA Viral Smart Drop";
            const vid = hasVideo(prod);

            return (
              <div
                key={title + "-" + idx}
                className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:-translate-y-2.5 hover:shadow-2xl hover:border-emerald-400 transition-all duration-500 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                    <img
                      src={getPrimaryImg(prod)}
                      alt={title}
                      onClick={() => {
                        setSelectedProduct(prod);
                        setActiveMediaIndex(0);
                        setBundleTier("1x");
                        setModalTab("overview");
                      }}
                      className="w-full h-full object-cover cursor-pointer group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold shadow">
                      SAVE 50%
                    </span>
                    {vid ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setActiveMediaIndex(-1);
                          setBundleTier("1x");
                          setModalTab("overview");
                        }}
                        className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-slate-950/90 hover:bg-emerald-600 text-white text-xs font-bold shadow"
                      >
                        ▶ Watch Video Demo
                      </button>
                    ) : null}
                  </div>

                  <div className="p-5 space-y-3">
                    <h3
                      onClick={() => {
                        setSelectedProduct(prod);
                        setActiveMediaIndex(0);
                        setBundleTier("1x");
                        setModalTab("overview");
                      }}
                      className="font-bold text-lg text-slate-950 line-clamp-2 cursor-pointer hover:text-emerald-700"
                    >
                      {title}
                    </h3>

                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl font-black text-slate-950">{"$" + unitPrice.toFixed(2)}</span>
                      <span className="text-sm font-semibold text-slate-400 line-through">{"$" + origPrice}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-red-600">🔥 Low Stock: Only 7 left in US Warehouse</div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-amber-500 to-red-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => addCartEntry(prod, "1x", true)}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-slate-300 hover:border-slate-950 text-slate-900 font-bold text-xs sm:text-sm"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(prod);
                      setActiveMediaIndex(0);
                      setBundleTier("1x");
                      setModalTab("overview");
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow"
                  >
                    Buy Now — 50% OFF
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>

    <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Live Verified Buyer Reviews</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">Customer Feedback</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowReviewForm((prev) => !prev)}
          className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold self-start sm:self-auto"
        >
          {showReviewForm ? "Close Form" : "Write a Review"}
        </button>
      </div>

      {showReviewForm ? (
        <form onSubmit={handleReviewSubmit} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder="Your Name"
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={revCity}
              onChange={(e) => setRevCity(e.target.value)}
              placeholder="City / State (e.g., Austin, TX)"
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm"
            />
            <select
              value={revRating}
              onChange={(e) => setRevRating(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm font-bold"
            >
              <option value={5}>5 Stars</option>
              <option value={4}>4 Stars</option>
            </select>
          </div>
          <textarea
            rows={2}
            required
            value={revText}
            onChange={(e) => setRevText(e.target.value)}
            placeholder="Write your review..."
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm"
          />
          <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold">
            Submit Review
          </button>
        </form>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.slice(0, 6).map((rev) => (
          <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-amber-500 font-bold">{"★★★★★".slice(0, rev.rating || 5)}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                {rev.timeLabel}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
            <div className="text-xs font-bold text-slate-900 pt-1">{rev.author}</div>
          </div>
        ))}
      </div>
    </section>
  </main>

  <section className="bg-slate-100 border-t border-slate-200 py-8 overflow-hidden select-none">
    <div
      style={{ transform: "translateX(" + brandShift + "px)" }}
      className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 transition-transform duration-300 ease-out"
    >
      <span className="text-2xl sm:text-4xl font-black tracking-tighter text-slate-950 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-serif italic font-bold text-slate-700 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-lg sm:text-2xl font-mono uppercase tracking-[0.35em] text-slate-500 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-300 to-slate-100 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
    </div>
  </section>

  <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm">
      <div className="space-y-2.5">
        <div className="text-lg font-black text-white">NEXORA GLOBAL</div>
        <p className="text-slate-400 leading-relaxed">
          Official Flagship Store shipping to USA, Canada, UK, Australia, Germany &amp; France via USPS, UPS, Royal Mail, Canada Post, Australia Post &amp; DHL.
        </p>
      </div>

      <div className="space-y-2">
        <div className="font-bold text-white uppercase text-xs tracking-wider">Policies</div>
        <div className="flex flex-col gap-1.5 text-slate-400">
          <button type="button" onClick={() => setActivePolicy("shipping")} className="text-left hover:text-white">
            Shipping &amp; Delivery Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("cancel")} className="text-left hover:text-white">
            12-Hour Instant Cancel Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("return")} className="text-left hover:text-white">
            7-Day Return &amp; Refund Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("privacy")} className="text-left hover:text-white">
            Privacy &amp; 256-Bit Security Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("terms")} className="text-left hover:text-white">
            Terms of Service
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="font-bold text-white uppercase text-xs tracking-wider">Order Management</div>
        <button type="button" onClick={() => setTrackOpen(true)} className="block text-left text-emerald-400 font-bold hover:underline">
          Track Order &amp; Live Package Status
        </button>
        <button type="button" onClick={() => setChatOpen(true)} className="block text-left text-slate-300 hover:text-white">
          24/7 Live AI Concierge
        </button>
      </div>

      <div className="space-y-2">
        <div className="font-bold text-white uppercase text-xs tracking-wider">Support</div>
        <a href={"mailto:" + SUPPORT_EMAIL} className="block text-emerald-400 font-bold hover:underline break-all">
          {SUPPORT_EMAIL}
        </a>
      </div>
    </div>

    <div className="border-t border-slate-800 py-5 px-4 text-center text-xs text-slate-400">
      © 2026 NEXORA GLOBAL
    </div>
  </footer>

  {toastShow && currentToast ? (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs bg-white border border-slate-200 rounded-2xl shadow-2xl p-3.5 flex items-center gap-3">
      <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 font-black flex items-center justify-center shrink-0">
        ✓
      </div>
      <div className="text-xs">
        <div className="font-bold text-slate-900">{currentToast.buyer}</div>
        <div className="text-slate-600">{currentToast.item}</div>
        <div className="text-[11px] text-emerald-700 font-semibold">{currentToast.ago}</div>
      </div>
    </div>
  ) : null}

  {selectedProduct ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 p-6 my-auto space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold">SAVE 50%</span>
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
            className="w-8 h-8 rounded-full bg-slate-100 font-bold"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              {activeMediaIndex === -1 && hasVideo(selectedProduct) ? (
                <video
                  src={String(selectedProduct.Video).trim()}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={
                    getGalleryList(selectedProduct)[
                      activeMediaIndex >= 0 && activeMediaIndex < getGalleryList(selectedProduct).length
                        ? activeMediaIndex
                        : 0
                    ] || getPrimaryImg(selectedProduct)
                  }
                  alt={selectedProduct.title ? String(selectedProduct.title) : "Product"}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {getGalleryList(selectedProduct).map((gUrl, gIdx) => (
                <button
                  key={gUrl + "-" + gIdx}
                  type="button"
                  onClick={() => setActiveMediaIndex(gIdx)}
                  className={
                    "w-14 h-14 rounded-xl overflow-hidden border-2 " +
                    (activeMediaIndex === gIdx ? "border-emerald-600" : "border-slate-200")
                  }
                >
                  <img src={gUrl} alt="Gallery" className="w-full h-full object-cover" />
                </button>
              ))}
              {hasVideo(selectedProduct) ? (
                <button
                  type="button"
                  onClick={() => setActiveMediaIndex(-1)}
                  className="px-3 h-14 rounded-xl bg-slate-950 text-white text-xs font-bold"
                >
                  ▶ Video
                </button>
              ) : null}
            </div>
          </div>

          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-slate-950">
                {selectedProduct.title ? String(selectedProduct.title) : "NEXORA Viral Smart Drop"}
              </h3>

              <div className="text-3xl font-black text-slate-950">
                {"$" + getBundlePrice(getPriceNum(selectedProduct.price), bundleTier).toFixed(2)}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {["1x", "2x", "3x"].map((tKey) => {
                  const meta = getBundleMeta(tKey);
                  const pVal = getBundlePrice(getPriceNum(selectedProduct.price), tKey).toFixed(2);
                  return (
                    <button
                      key={tKey}
                      type="button"
                      onClick={() => setBundleTier(tKey)}
                      className={
                        "px-4 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between font-bold " +
                        (bundleTier === tKey
                          ? "border-emerald-600 bg-emerald-50 text-slate-950"
                          : "border-slate-200 text-slate-700")
                      }
                    >
                      <span>{meta.label}</span>
                      <span className="text-emerald-700 font-black">{"$" + pVal}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                📦 Tracked Delivery to USA, UK, Canada, Australia, Germany &amp; France (8–14 Business Days via USPS, Royal Mail, Canada Post, Australia Post &amp; DHL)
              </div>

              <div className="flex gap-4 border-b border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setModalTab("overview")}
                  className={"pb-2 border-b-2 " + (modalTab === "overview" ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500")}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("protection")}
                  className={"pb-2 border-b-2 " + (modalTab === "protection" ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500")}
                >
                  Protection &amp; Shipping
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("reviews")}
                  className={"pb-2 border-b-2 " + (modalTab === "reviews" ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500")}
                >
                  Verified Reviews
                </button>
              </div>

              {modalTab === "overview" ? (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedProduct.description
                    ? String(selectedProduct.description)
                    : "Flagship smart gear engineered for daily reliability and fast setup."}
                </p>
              ) : null}

              {modalTab === "protection" ? (
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• 12-hour instant cancellation window after order placement.</div>
                  <div>• 7-day return &amp; refund window after delivery.</div>
                </div>
              ) : null}

              {modalTab === "reviews" ? (
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {reviews.slice(0, 3).map((r) => (
                    <div key={r.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <div className="font-bold text-slate-900">{r.author}</div>
                      <div className="text-slate-600">{r.comment}</div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => addCartEntry(selectedProduct, bundleTier, true)}
                className="flex-1 py-3 rounded-xl bg-slate-950 text-white font-bold text-xs sm:text-sm"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  addCartEntry(selectedProduct, bundleTier, false);
                  setSelectedProduct(null);
                  setCheckoutOpen(true);
                }}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm"
              >
                Buy Now — 50% OFF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null}

  {cartOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between overflow-y-auto shadow-2xl">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-lg font-black text-slate-950">Shopping Cart</h3>
            <button type="button" onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 font-bold">
              ✕
            </button>
          </div>
          {cart.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">Your cart is currently empty.</div>
          ) : (
            cart.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <img src={c.image} alt={c.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-950 truncate">{c.title}</div>
                  <div className="text-xs text-emerald-700 font-semibold">{c.tierLabel}</div>
                  <div className="text-sm font-black text-slate-900">{"$" + Number(c.linePrice).toFixed(2)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setCart((prev) => prev.filter((x) => x.id !== c.id))}
                  className="text-xs font-bold text-red-600"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex justify-between font-black text-slate-950">
            <span>Total</span>
            <span>{"$" + cartTotal.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold text-sm"
          >
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  ) : null}

  {checkoutOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-7 my-auto space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-xl font-black text-slate-950">Checkout</h3>
            <div className="text-xs font-bold text-slate-600">
              {"Total: $" + (cart.length > 0 ? cartTotal.toFixed(2) : "29.99")}
            </div>
          </div>
          <button type="button" onClick={() => setCheckoutOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 font-bold">
            ✕
          </button>
        </div>

        <form onSubmit={handleCheckoutSubmit} className="space-y-3">
          <input
            type="text"
            required
            value={custName}
            onChange={(e) => setCustName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="email"
              required
              value={custEmail}
              onChange={(e) => setCustEmail(e.target.value)}
              placeholder="Email Address"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="tel"
              required
              value={custPhone}
              onChange={(e) => setCustPhone(e.target.value)}
              placeholder="Phone Number"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <input
            type="text"
            required
            value={custAddress}
            onChange={(e) => setCustAddress(e.target.value)}
            placeholder="Street Address"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={custCity}
              onChange={(e) => setCustCity(e.target.value)}
              placeholder="City"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              required
              value={custPostal}
              onChange={(e) => setCustPostal(e.target.value)}
              placeholder="Postal / ZIP"
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <select
            value={custCountry}
            onChange={(e) => setCustCountry(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white"
          >
            {SUPPORTED_COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Other Country">Other Country</option>
          </select>

          {countrySupported && activeRegion ? (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
              {"🚚 " + activeRegion.courier + " • Estimated Arrival: " + estStartStr + " – " + estEndStr + " (" + activeRegion.days + ")"}
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700">
              ⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to United States, Canada, United Kingdom, Australia, Germany &amp; France.
            </div>
          )}

          <button
            type="submit"
            disabled={!countrySupported || submittingOrder}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-extrabold text-sm shadow-lg"
          >
            {submittingOrder ? "Redirecting to Checkout..." : "Complete Order & Pay"}
          </button>
        </form>
      </div>
    </div>
  ) : null}

  {trackOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 p-6 sm:p-7 my-auto space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-xl font-black text-slate-950">Live Package Tracking &amp; Orders</h3>
            <div className="text-xs text-emerald-700 font-bold">Automatic Live Sync Enabled</div>
          </div>
          <button type="button" onClick={() => setTrackOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 font-bold">
            ✕
          </button>
        </div>

        {trackNotice ? (
          <div className="p-3 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">{trackNotice}</div>
        ) : null}

        <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
          {trackedOrders.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
              No tracked orders saved on this device yet. Use the lookup below if needed.
            </div>
          ) : (
            trackedOrders.map((ord) => {
              const stLower = String(ord.status || "").toLowerCase();
              const isPending = stLower === "pending";
              const isShipped = stLower === "shipped";
              const isDelivered = stLower === "delivered";
              const step2Done = !isPending;
              const step3Done = (ord.tracking && ord.tracking !== "Pending") || isShipped || isDelivered;
              const step4Done = isDelivered;

              const elapsedHours =
                nowMs > 0 && ord.createdAtMs > 0 ? (nowMs - ord.createdAtMs) / (1000 * 3600) : 0;
              const canCancel12h = elapsedHours <= 12;
              const canReturn7d = elapsedHours > 12 && elapsedHours <= 504;

              return (
                <div key={ord.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold text-slate-500">{"Order #" + ord.id}</div>
                      <div className="text-sm sm:text-base font-black text-slate-950">{ord.product}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-emerald-700">{"$" + ord.price}</div>
                      <div className="text-xs font-bold text-slate-700">{"Status: " + ord.status}</div>
                    </div>
                  </div>

                  <div className="pl-4 border-l-2 border-emerald-500 space-y-3 text-xs">
                    <div className="relative">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block mr-2"></span>
                      <span className="font-bold text-slate-900">
                        {"Order Placed & Confirmed — Your order #" + ord.id + " has been received by NEXORA GLOBAL."}
                      </span>
                    </div>

                    <div className="relative">
                      <span
                        className={
                          "w-2.5 h-2.5 rounded-full inline-block mr-2 " +
                          (step2Done ? "bg-emerald-600" : isPending ? "bg-amber-500 animate-pulse" : "bg-slate-300")
                        }
                      ></span>
                      <span className={step2Done || isPending ? "font-bold text-slate-900" : "text-slate-500"}>
                        Payment Verified &amp; Warehouse Allocation — Preparing item for international export.
                      </span>
                    </div>

                    <div className="relative">
                      <span
                        className={
                          "w-2.5 h-2.5 rounded-full inline-block mr-2 " +
                          (step3Done ? "bg-emerald-600" : isShipped ? "bg-amber-500 animate-pulse" : "bg-slate-300")
                        }
                      ></span>
                      <span className={step3Done ? "font-bold text-slate-900" : "text-slate-500"}>
                        {"Handed Over to Logistics Partner — Tracking #" + ord.tracking + " • Departed sorting facility."}
                      </span>
                    </div>

                    <div className="relative">
                      <span
                        className={
                          "w-2.5 h-2.5 rounded-full inline-block mr-2 " +
                          (step4Done ? "bg-emerald-600" : isShipped ? "bg-amber-500 animate-pulse" : "bg-slate-300")
                        }
                      ></span>
                      <span className={step4Done || isShipped ? "font-bold text-slate-900" : "text-slate-500"}>
                        Arrived at Destination Carrier Hub &amp; Out for Delivery — Delivered via local courier (USPS/Royal Mail/Canada Post/AusPost/DHL).
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-1">
                    {canCancel12h ? (
                      <button
                        type="button"
                        disabled={busyOrderId === ord.id}
                        onClick={() => handleCancelAction(ord)}
                        className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                      >
                        Cancel Order (12h)
                      </button>
                    ) : canReturn7d ? (
                      <button
                        type="button"
                        disabled={busyOrderId === ord.id}
                        onClick={() => handleReturnAction(ord)}
                        className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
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

        <form onSubmit={handleManualLookup} className="pt-3 border-t border-slate-200 space-y-2">
          <div className="text-xs font-bold text-slate-600">Another device? Lookup by Order ID or Email</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={lookupOrderId}
              onChange={(e) => setLookupOrderId(e.target.value)}
              placeholder="Order ID (e.g., NX-123456)"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="email"
              value={lookupEmail}
              onChange={(e) => setLookupEmail(e.target.value)}
              placeholder="Email Address"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <button
              type="submit"
              disabled={loadingTrack}
              className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white text-xs font-bold"
            >
              {loadingTrack ? "Syncing..." : "Lookup Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null}

  {activePolicy ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-lg font-black text-slate-950">
            {activePolicy === "shipping"
              ? "Shipping & Delivery Policy"
              : activePolicy === "cancel"
              ? "12-Hour Instant Cancel Policy"
              : activePolicy === "return"
              ? "7-Day Return & Refund Policy"
              : activePolicy === "privacy"
              ? "Privacy & 256-Bit Security Policy"
              : "Terms of Service"}
          </h3>
          <button type="button" onClick={() => setActivePolicy("")} className="w-8 h-8 rounded-full bg-slate-100 font-bold">
            ✕
          </button>
        </div>
        <div className="text-xs sm:text-sm text-slate-700 space-y-2.5 leading-relaxed">
          <p>
            NEXORA GLOBAL provides tracked delivery to the United States, Canada, United Kingdom, Australia, Germany &amp; France via USPS, UPS, Royal Mail, Canada Post, Australia Post &amp; DHL.
          </p>
          <p>
            Orders can be cancelled within 12 hours of placement, and eligible items may be requested for return/refund within 7 days after delivery.
          </p>
          <p>
            <span>{"Official Support: "}</span>
            <a href={"mailto:" + SUPPORT_EMAIL} className="font-bold text-emerald-700 underline">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </div>
  ) : null}

  <div className="fixed bottom-4 right-4 z-50">
    {chatOpen ? (
      <div className="w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-96">
        <div className="bg-slate-950 text-white px-4 py-3 flex items-center justify-between">
          <span className="text-xs sm:text-sm font-extrabold">24/7 Live AI Concierge</span>
          <button type="button" onClick={() => setChatOpen(false)} className="w-7 h-7 rounded-full bg-slate-800 text-xs font-bold">
            ✕
          </button>
        </div>
        <div className="p-3.5 space-y-2.5 overflow-y-auto flex-1 bg-slate-50 text-xs">
          {chatList.map((m, idx) => (
            <div key={idx} className={m.sender === "user" ? "text-right" : "text-left"}>
              <span
                className={
                  "inline-block px-3 py-2 rounded-2xl max-w-[85%] " +
                  (m.sender === "user" ? "bg-emerald-600 text-white font-bold" : "bg-white border border-slate-200 text-slate-800")
                }
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>
        <form onSubmit={handleChatSend} className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask 24/7 Live AI Concierge..."
            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <button type="submit" disabled={chatSending} className="px-3.5 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold">
            {chatSending ? "..." : "Send"}
          </button>
        </form>
      </div>
    ) : (
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-xs sm:text-sm font-extrabold shadow-2xl transition-all duration-500"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>24/7 Live AI Concierge</span>
      </button>
    )}
  </div>
</div>

```

);
}
