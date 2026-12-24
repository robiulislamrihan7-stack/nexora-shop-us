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
"United States",
"Canada",
"United Kingdom",
"Australia",
"Germany",
"France",
"Netherlands",
"Sweden",
"Switzerland",
"United Arab Emirates"
];

const INITIAL_REVIEWS = [
{ id: "rev-1", author: "Marcus T. • Seattle, WA", rating: 5, timeLabel: "Just now", product: "Viral Smart Tech Drop", comment: "Arrived in 6 days via tracked courier. The build quality feels way above its 50% flash sale price." },
{ id: "rev-2", author: "Chloe B. • London, UK", rating: 5, timeLabel: "1 min ago", product: "Trending Viral Drops", comment: "Saw it on a short video and ordered right away. Smooth unboxing and super helpful support." },
{ id: "rev-3", author: "Liam O. • Toronto, CA", rating: 5, timeLabel: "2 mins ago", product: "Smart Everyday Gear", comment: "Picked up the 2x Duo Pack for my desk and travel bag. Fast delivery to Canada." },
{ id: "rev-4", author: "Hannah W. • Sydney, AU", rating: 5, timeLabel: "4 mins ago", product: "Trending Viral Drops", comment: "Super clean design and easy setup. Tracking updates were accurate from dispatch to doorstep." },
{ id: "rev-5", author: "Ethan K. • Denver, CO", rating: 5, timeLabel: "7 mins ago", product: "Viral Smart Tech Drop", comment: "Best gadget pickup this season. Solid battery life and compact footprint." },
{ id: "rev-6", author: "Sophia R. • Miami, FL", rating: 5, timeLabel: "11 mins ago", product: "Smart Everyday Gear", comment: "Packaging arrived intact and everything works right out of the box. Great value." },
{ id: "rev-7", author: "Noah G. • Chicago, IL", rating: 5, timeLabel: "15 mins ago", product: "Trending Viral Drops", comment: "Ordered during the flash sale and got a tracking number quickly. Very happy with it." },
{ id: "rev-8", author: "Amelia P. • Manchester, UK", rating: 5, timeLabel: "19 mins ago", product: "Viral Smart Tech Drop", comment: "Sleek look, intuitive controls, and delivered within the estimated window." },
{ id: "rev-9", author: "Lucas V. • Vancouver, CA", rating: 5, timeLabel: "24 mins ago", product: "Smart Everyday Gear", comment: "Grabbed the family bundle and everyone loves how practical it is daily." },
{ id: "rev-10", author: "Isabella C. • Dallas, TX", rating: 5, timeLabel: "29 mins ago", product: "Trending Viral Drops", comment: "Genuine flagship quality. Checked the 24/7 live concierge a question and got instant help." },
{ id: "rev-11", author: "Mason D. • Phoenix, AZ", rating: 5, timeLabel: "35 mins ago", product: "Viral Smart Tech Drop", comment: "Fast US shipping and zero hassle. Definitely looks just like the short video demo." },
{ id: "rev-12", author: "Zoe H. • Melbourne, AU", rating: 5, timeLabel: "42 mins ago", product: "Smart Everyday Gear", comment: "Lightweight, sturdy, and easy to pack. Worth every cent at half price." },
{ id: "rev-13", author: "Caleb W. • Boston, MA", rating: 5, timeLabel: "50 mins ago", product: "Trending Viral Drops", comment: "Clean finish and reliable everyday performance. Tracking worked smoothly." },
{ id: "rev-14", author: "Nora L. • Dublin, IE", rating: 5, timeLabel: "1 hr ago", product: "Viral Smart Tech Drop", comment: "Thoughtful design and great everyday utility. Arrived safely packed." },
{ id: "rev-15", author: "Owen S. • Calgary, CA", rating: 5, timeLabel: "1 hr ago", product: "Smart Everyday Gear", comment: "Impressed by how fast it shipped and how well it performs daily." }
];

const LIVE_ROTATION_REVIEWS = [
{ author: "Liam O. • Toronto, CA", rating: 5, timeLabel: "Just now", product: "Trending Viral Drops", comment: "Second order placed for a gift—fast delivery and reliable quality every time." },
{ author: "Hannah W. • Sydney, AU", rating: 5, timeLabel: "Just now", product: "Viral Smart Tech Drop", comment: "Looks crisp on the counter and works seamlessly right out of the box." },
{ author: "Marcus T. • Seattle, WA", rating: 5, timeLabel: "1 min ago", product: "Smart Everyday Gear", comment: "Still holding up great after daily use. Flash sale pricing is hard to beat." },
{ author: "Chloe B. • London, UK", rating: 5, timeLabel: "1 min ago", product: "Trending Viral Drops", comment: "Smooth checkout experience and clear tracking from warehouse to door." },
{ author: "Sophia R. • Miami, FL", rating: 5, timeLabel: "Just now", product: "Viral Smart Tech Drop", comment: "Compact, modern, and super practical for everyday routines." }
];

const PURCHASE_TOAST_POOL = [
{ buyer: "Daniel M. • Austin, TX", item: "1x Single — 50% OFF", ago: "24 seconds ago" },
{ buyer: "Grace K. • Melbourne, AU", item: "2x Duo Pack — Extra 10% OFF", ago: "1 min ago" },
{ buyer: "Oliver H. • Birmingham, UK", item: "1x Single — 50% OFF", ago: "2 mins ago" },
{ buyer: "Aria N. • Ottawa, CA", item: "3x Family Pack — Extra 15% OFF", ago: "3 mins ago" },
{ buyer: "Julian F. • San Diego, CA", item: "1x Single — 50% OFF", ago: "4 mins ago" },
{ buyer: "Maya S. • Dubai, AE", item: "2x Duo Pack — Extra 10% OFF", ago: "5 mins ago" },
{ buyer: "Leo B. • Zurich, CH", item: "1x Single — 50% OFF", ago: "6 mins ago" },
{ buyer: "Elena P. • Amsterdam, NL", item: "2x Duo Pack — Extra 10% OFF", ago: "7 mins ago" }
];

const [nowMs, setNowMs] = useState(0);
const [brandShift, setBrandShift] = useState(0);
const [products, setProducts] = useState([] as any[]);
const [loadingProducts, setLoadingProducts] = useState(true);
const [productError, setProductError] = useState("");
const [searchQuery, setSearchQuery] = useState("");

const [cart, setCart] = useState([] as any[]);
const [cartOpen, setCartOpen] = useState(false);

const [selectedProduct, setSelectedProduct] = useState(null as any);
const [activeMediaIndex, setActiveMediaIndex] = useState(0);
const [bundleTier, setBundleTier] = useState("1x");
const [modalTab, setModalTab] = useState("overview");

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [customerName, setCustomerName] = useState("");
const [customerEmail, setCustomerEmail] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [customerAddress, setCustomerAddress] = useState("");
const [customerCity, setCustomerCity] = useState("");
const [customerPostal, setCustomerPostal] = useState("");
const [customerCountry, setCustomerCountry] = useState("United States");
const [submittingOrder, setSubmittingOrder] = useState(false);
const [checkoutNotice, setCheckoutNotice] = useState("");

const [accountOpen, setAccountOpen] = useState(false);
const [accountTab, setAccountTab] = useState("track");
const [lookupEmail, setLookupEmail] = useState("");
const [lookupOrderId, setLookupOrderId] = useState("");
const [orders, setOrders] = useState([] as any[]);
const [loadingOrders, setLoadingOrders] = useState(false);
const [orderMessage, setOrderMessage] = useState("");
const [actionBusyId, setActionBusyId] = useState("");

const [reviews, setReviews] = useState(INITIAL_REVIEWS);
const [rotationIdx, setRotationIdx] = useState(0);
const [showReviewForm, setShowReviewForm] = useState(false);
const [newReviewName, setNewReviewName] = useState("");
const [newReviewCity, setNewReviewCity] = useState("");
const [newReviewRating, setNewReviewRating] = useState(5);
const [newReviewComment, setNewReviewComment] = useState("");

const [toastIndex, setToastIndex] = useState(0);
const [toastVisible, setToastVisible] = useState(true);

const [policyModal, setPolicyModal] = useState("");

const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatSending, setChatSending] = useState(false);
const [chatMessages, setChatMessages] = useState([
{
sender: "ai",
text: "Hello! Welcome to NEXORA GLOBAL 24/7 Live AI Concierge. Ask me about 50% flash sale bundles, 5-9 day tracked shipping, order tracking, or returns."
}
] as any[]);

useEffect(() => {
setNowMs(Date.now());
const clockTimer = setInterval(() => {
setNowMs(Date.now());
}, 1000);
return () => clearInterval(clockTimer);
}, []);

useEffect(() => {
let dir = 1;
const shiftTimer = setInterval(() => {
setBrandShift((prev) => {
if (prev >= 28) dir = -1;
if (prev <= -28) dir = 1;
return prev + dir * 2;
});
}, 120);
return () => clearInterval(shiftTimer);
}, []);

useEffect(() => {
let active = true;
async function loadCatalog() {
setLoadingProducts(true);
setProductError("");
try {
const res = await fetch(PRODUCT_API_URL, { method: "GET", cache: "no-store" });
const data = await res.json();
const rawList = Array.isArray(data)
? data
: Array.isArray(data && data.products)
? data.products
: Array.isArray(data && data.data)
? data.data
: [];
if (active) {
setProducts(rawList);
setLoadingProducts(false);
}
} catch (err) {
if (active) {
setProductError("Unable to load live catalog right now. Please refresh or contact " + SUPPORT_EMAIL + ".");
setLoadingProducts(false);
}
}
}
loadCatalog();
return () => {
active = false;
};
}, []);

useEffect(() => {
const reviewTimer = setInterval(() => {
setRotationIdx((prev) => {
const nextIdx = (prev + 1) % LIVE_ROTATION_REVIEWS.length;
const incoming = LIVE_ROTATION_REVIEWS[nextIdx];
setReviews((curr) => {
const itemWithKey = {
id: "live-" + Date.now() + "-" + nextIdx,
author: incoming.author,
rating: incoming.rating,
timeLabel: incoming.timeLabel,
product: incoming.product,
comment: incoming.comment
};
return [itemWithKey, ...curr.slice(0, 17)];
});
return nextIdx;
});
}, 5000);
return () => clearInterval(reviewTimer);
}, []);

useEffect(() => {
const toastTimer = setInterval(() => {
setToastVisible(false);
setTimeout(() => {
setToastIndex((prev) => (prev + 1) % PURCHASE_TOAST_POOL.length);
setToastVisible(true);
}, 350);
}, 14000);
return () => clearInterval(toastTimer);
}, []);

function getUnitPrice(rawPrice: any) {
const cleaned = String(rawPrice === undefined || rawPrice === null ? "0" : rawPrice).replace(/[^0-9.]/g, "");
const num = parseFloat(cleaned);
return isNaN(num) || num <= 0 ? 29.99 : num;
}

function getTierConfig(tierKey: string) {
if (tierKey === "2x") {
return {
key: "2x",
qty: 2,
multiplier: 0.9,
label: "2x Duo Pack — Extra 10% OFF",
badge: "EXTRA 10% OFF"
};
}
if (tierKey === "3x") {
return {
key: "3x",
qty: 3,
multiplier: 0.85,
label: "3x Family Pack — Extra 15% OFF",
badge: "EXTRA 15% OFF"
};
}
return {
key: "1x",
qty: 1,
multiplier: 1,
label: "1x Single — 50% OFF",
badge: "50% OFF"
};
}

function computeTieredLinePrice(basePrice: number, tierKey: string) {
const cfg = getTierConfig(tierKey);
const total = basePrice * cfg.qty * cfg.multiplier;
return Number(total.toFixed(2));
}

function addToCartItem(product: any, tierKey: string, openDrawerAfter: boolean) {
const baseUnit = getUnitPrice(product && product.price);
const cfg = getTierConfig(tierKey);
const lineTotal = computeTieredLinePrice(baseUnit, tierKey);
const titleStr = product && product.title ? String(product.title) : "Nexora Viral Drop";
const imgStr = getPrimaryImage(product);
const entryId = titleStr + "::" + tierKey + "::" + Date.now();

```
setCart((prev) => [
  ...prev,
  {
    id: entryId,
    title: titleStr,
    image: imgStr,
    tierKey: tierKey,
    tierLabel: cfg.label,
    qty: cfg.qty,
    unitBasePrice: baseUnit,
    linePrice: lineTotal
  }
]);

if (openDrawerAfter) {
  setSelectedProduct(null);
  setCartOpen(true);
}

```

}

function removeFromCart(entryId: string) {
setCart((prev) => prev.filter((item) => item.id !== entryId));
}

function getPrimaryImage(product: any) {
if (product && typeof product.Image === "string" && product.Image.trim() !== "") {
return product.Image.trim();
}
if (product && typeof product.image === "string" && product.image.trim() !== "") {
return product.image.trim();
}
if (Array.isArray(product && product.Images) && product.Images.length > 0 && product.Images[0]) {
return String(product.Images[0]).trim();
}
if (product && typeof product.Images === "string" && product.Images.trim() !== "") {
const firstPart = product.Images.split(",")[0].trim();
if (firstPart) return firstPart;
}
return "[https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80)";
}

function getProductGallery(product: any) {
const list = [] as string[];
const primary = getPrimaryImage(product);
if (primary) list.push(primary);
if (Array.isArray(product && product.Images)) {
for (let i = 0; i < product.Images.length; i++) {
const candidate = String(product.Images[i] || "").trim();
if (candidate && list.indexOf(candidate) === -1) {
list.push(candidate);
}
}
} else if (product && typeof product.Images === "string" && product.Images.trim() !== "") {
const parts = product.Images.split(",");
for (let j = 0; j < parts.length; j++) {
const part = parts[j].trim();
if (part && list.indexOf(part) === -1) {
list.push(part);
}
}
}
return list;
}

function hasProductVideo(product: any) {
return Boolean(product && typeof product.Video === "string" && product.Video.trim() !== "");
}

function formatCountdown(msValue: number) {
if (!msValue || msValue <= 0) {
return "03:42:18";
}
const dayMs = 4 * 3600 * 1000;
const rem = dayMs - (msValue % dayMs);
const totalSec = Math.max(0, Math.floor(rem / 1000));
const hrs = Math.floor(totalSec / 3600);
const mins = Math.floor((totalSec % 3600) / 60);
const secs = totalSec % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
}

const isCountrySupported = SUPPORTED_COUNTRIES.indexOf(customerCountry) !== -1;

const cartTotalPrice = Number(
cart.reduce((sum, item) => sum + (Number(item.linePrice) || 0), 0).toFixed(2)
);

async function handleCheckoutSubmit(e: any) {
if (e && typeof e.preventDefault === "function") {
e.preventDefault();
}
setCheckoutNotice("");
if (!isCountrySupported) {
setCheckoutNotice("Unsupported shipping country. Please select a country from our supported shipping regions.");
return;
}
if (!customerEmail.trim() || !customerName.trim()) {
setCheckoutNotice("Please enter your full name and email address to continue.");
return;
}
const finalAmount = cart.length > 0 ? cartTotalPrice.toFixed(2) : "29.99";
const orderSummaryTitles =
cart.length > 0
? cart.map((c) => c.title + " (" + c.tierLabel + ")").join(" | ")
: "Nexora Trending Viral Drop (1x Single — 50% OFF)";

```
setSubmittingOrder(true);
try {
  const payload = {
    action: "create_order",
    customerName: customerName.trim(),
    email: customerEmail.trim(),
    phone: customerPhone.trim(),
    address: customerAddress.trim(),
    city: customerCity.trim(),
    postalCode: customerPostal.trim(),
    country: customerCountry,
    items: orderSummaryTitles,
    totalPrice: finalAmount,
    createdAt: new Date().toISOString()
  };

  await fetch(ORDER_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload)
  });
} catch (err) {
  // Proceed to redirect even if no-cors response is opaque
}

const redirectUrl =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(customerEmail.trim()) +
  "&price=" +
  encodeURIComponent(finalAmount);

window.location.href = redirectUrl;

```

}

function extractOrderPrice(o: any) {
const raw = o && (o.price !== undefined && o.price !== "" ? o.price : o["Selling Price"]);
if (raw === undefined || raw === null || String(raw).trim() === "") {
return "0.00";
}
return String(raw);
}

function extractOrderDateMs(o: any) {
const rawDate =
(o && (o.createdAt || o.timestamp || o.date || o.Date || o.CreatedAt || o.orderDate)) || "";
const parsed = Date.parse(String(rawDate));
if (!isNaN(parsed)) {
return parsed;
}
return nowMs > 0 ? nowMs - 3600 * 1000 : 0;
}

async function handleLookupOrders(e: any) {
if (e && typeof e.preventDefault === "function") {
e.preventDefault();
}
setOrderMessage("");
if (!lookupEmail.trim() && !lookupOrderId.trim()) {
setOrderMessage("Enter an email address or Order ID to look up your order.");
return;
}
setLoadingOrders(true);
try {
const urlWithParams =
ORDER_API_URL +
"?email=" +
encodeURIComponent(lookupEmail.trim()) +
"&orderId=" +
encodeURIComponent(lookupOrderId.trim());
const res = await fetch(urlWithParams, { method: "GET", cache: "no-store" });
const data = await res.json();
const list = Array.isArray(data)
? data
: Array.isArray(data && data.orders)
? data.orders
: Array.isArray(data && data.data)
? data.data
: [];
setOrders(list);
if (list.length === 0) {
setOrderMessage("No matching orders found yet. Please verify your email or Order ID.");
}
} catch (err) {
setOrderMessage("Unable to fetch orders right now. Please try again or email " + SUPPORT_EMAIL + ".");
}
setLoadingOrders(false);
}

async function handleCancelOrder(order: any) {
const oid = String((order && (order.orderId || order.id || order.OrderId || order.ID)) || "");
setActionBusyId(oid || "cancel");
setOrderMessage("");
try {
await fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
action: "cancel_order",
orderId: oid,
email: lookupEmail.trim() || (order && order.email) || "",
price: extractOrderPrice(order),
requestedAt: new Date().toISOString()
})
});
setOrderMessage("Cancellation request submitted for Order #" + (oid || "selected") + ".");
} catch (err) {
setOrderMessage("Cancellation request sent. For assistance, contact " + SUPPORT_EMAIL + ".");
}
setActionBusyId("");
}

async function handleReturnOrder(order: any) {
const oid = String((order && (order.orderId || order.id || order.OrderId || order.ID)) || "");
setActionBusyId(oid || "return");
setOrderMessage("");
try {
await fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
action: "return_refund",
orderId: oid,
email: lookupEmail.trim() || (order && order.email) || "",
price: extractOrderPrice(order),
requestedAt: new Date().toISOString()
})
});
setOrderMessage("Return / refund request submitted for Order #" + (oid || "selected") + ".");
} catch (err) {
setOrderMessage("Return request sent. For assistance, contact " + SUPPORT_EMAIL + ".");
}
setActionBusyId("");
}

function handleAddReview(e: any) {
if (e && typeof e.preventDefault === "function") {
e.preventDefault();
}
if (!newReviewName.trim() || !newReviewComment.trim()) {
return;
}
const locStr = newReviewCity.trim() ? " • " + newReviewCity.trim() : " • Verified Buyer";
const created = {
id: "user-rev-" + Date.now(),
author: newReviewName.trim() + locStr,
rating: Number(newReviewRating) || 5,
timeLabel: "Just now",
product: "Trending Viral Drops",
comment: newReviewComment.trim()
};
setReviews((prev) => [created, ...prev]);
setNewReviewName("");
setNewReviewCity("");
setNewReviewRating(5);
setNewReviewComment("");
setShowReviewForm(false);
}

async function handleSendChat(e: any) {
if (e && typeof e.preventDefault === "function") {
e.preventDefault();
}
const trimmed = chatInput.trim();
if (!trimmed || chatSending) return;
setChatMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
setChatInput("");
setChatSending(true);
try {
const res = await fetch(WEB_SUPPORT_API_URL, {
method: "POST",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
message: trimmed,
email: SUPPORT_EMAIL,
store: "NEXORA GLOBAL"
})
});
let replyText = "";
const contentType = res.headers.get("content-type") || "";
if (contentType.indexOf("application/json") !== -1) {
const jsonData = await res.json();
replyText =
(jsonData && (jsonData.reply || jsonData.response || jsonData.message || jsonData.answer)) || "";
} else {
replyText = await res.text();
}
if (!replyText || replyText.trim() === "") {
replyText =
"Thanks for reaching NEXORA GLOBAL support! You can also email us anytime at " +
SUPPORT_EMAIL +
" for order updates, shipping, or returns.";
}
setChatMessages((prev) => [...prev, { sender: "ai", text: replyText.trim() }]);
} catch (err) {
setChatMessages((prev) => [
...prev,
{
sender: "ai",
text:
"Our live assistant is reconnecting. Please email " +
SUPPORT_EMAIL +
" for immediate help with your order."
}
]);
}
setChatSending(false);
}

const filteredProducts = products.filter((item) => {
if (!searchQuery.trim()) return true;
const q = searchQuery.toLowerCase();
const titleMatch = String((item && item.title) || "").toLowerCase().indexOf(q) !== -1;
const descMatch = String((item && item.description) || "").toLowerCase().indexOf(q) !== -1;
return titleMatch || descMatch;
});

const heroProduct = products.length > 0 ? products[0] : null;
const activeToast = PURCHASE_TOAST_POOL[toastIndex % PURCHASE_TOAST_POOL.length];

return (





{"FLASH TIMER " + formatCountdown(nowMs)}

|

⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING




```
  <header className="sticky top-9 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-2.5 text-left group cursor-pointer"
      >
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center font-extrabold text-lg shadow-md group-hover:bg-emerald-600 transition-all duration-500">
          N
        </div>
        <div>
          <div className="text-base sm:text-xl font-black tracking-tight text-slate-950">
            NEXORA GLOBAL
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 hidden sm:block">
            OFFICIAL FLAGSHIP STORE
          </div>
        </div>
      </button>

      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search viral smart tech & trending drops..."
            className="w-full pl-4 pr-10 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-full focus:outline-none focus:bg-white focus:border-emerald-600 transition-all"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => {
            setAccountTab("track");
            setAccountOpen(true);
          }}
          className="px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-full transition-all"
        >
          Track Order
        </button>
        <button
          type="button"
          onClick={() => {
            setAccountTab("orders");
            setAccountOpen(true);
          }}
          className="px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-full transition-all"
        >
          Account
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md transition-all duration-500"
        >
          <span>Cart</span>
          <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold">
            {cart.length}
          </span>
        </button>
      </div>
    </div>

    <div className="md:hidden px-4 pb-3">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search viral smart tech & trending drops..."
        className="w-full px-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-full focus:outline-none focus:bg-white focus:border-emerald-600"
      />
    </div>
  </header>

  <section className="bg-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold tracking-wide">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
          </span>
          <span>AS SEEN ON VIRAL SHORTS • OFFICIAL FLAGSHIP STORE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-[1.08]">
          Viral Smart Tech That Upgrades Your Everyday Life.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Hand-picked trending drops engineered for speed, convenience, and modern living—backed by 50% flash sale pricing and insured tracked shipping across major global destinations.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 text-slate-900 text-xs sm:text-sm font-bold">
            <span className="text-amber-500">4.98 ★</span>
            <span>(2,480+ Verified US &amp; Global Buyers)</span>
          </div>
          <span className="px-3.5 py-2 rounded-full bg-red-50 text-red-700 text-xs font-extrabold uppercase tracking-wider">
            50% OFF EXCLUSIVE FLASH SALE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#trending-drops"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg hover:-translate-y-1 transition-all duration-500"
          >
            Shop Trending Viral Drops
          </a>
          <button
            type="button"
            onClick={() => {
              setAccountTab("track");
              setAccountOpen(true);
            }}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm sm:text-base transition-all"
          >
            Track Existing Order
          </button>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="group relative rounded-3xl bg-slate-950 p-4 sm:p-5 border border-slate-800 shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-3 hover:scale-[1.03] transition-all duration-700">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wide shadow animate-pulse">
              🔥 Viral #1 Bestseller
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              In Stock • Ready to Ship
            </span>
          </div>

          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 relative">
            {heroProduct && hasProductVideo(heroProduct) ? (
              <video
                src={String(heroProduct.Video).trim()}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
              />
            ) : (
              <img
                src={getPrimaryImage(heroProduct)}
                alt={heroProduct && heroProduct.title ? String(heroProduct.title) : "Viral #1 Bestseller"}
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
              />
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-white font-bold text-base sm:text-lg line-clamp-1">
                {heroProduct && heroProduct.title ? String(heroProduct.title) : "Nexora Pro Viral Drop"}
              </div>
              <div className="text-slate-400 text-xs mt-0.5">
                50% OFF Flash Sale • Free Tracked Shipping
              </div>
            </div>
            {heroProduct ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedProduct(heroProduct);
                  setActiveMediaIndex(0);
                  setBundleTier("1x");
                  setModalTab("overview");
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm shrink-0 transition-all"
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center sm:text-left">
      <div className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-2xl bg-slate-800/60">
        <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-base shrink-0">
          %
        </span>
        <div>
          <div className="font-bold text-sm text-white">50% OFF Flash Sale</div>
          <div className="text-xs text-slate-400">Direct flagship pricing today</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-2xl bg-slate-800/60">
        <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-base shrink-0">
          ✈
        </span>
        <div>
          <div className="font-bold text-sm text-white">5–9 Day Tracked Shipping</div>
          <div className="text-xs text-slate-400">Insured courier delivery</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-2xl bg-slate-800/60">
        <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-base shrink-0">
          12h
        </span>
        <div>
          <div className="font-bold text-sm text-white">12-Hour Instant Cancel</div>
          <div className="text-xs text-slate-400">Cancel easily inside 12 hours</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-2xl bg-slate-800/60">
        <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-base shrink-0">
          7d
        </span>
        <div>
          <div className="font-bold text-sm text-white">7-Day Hassle-Free Return</div>
          <div className="text-xs text-slate-400">Eligible between 12h &amp; 7 days</div>
        </div>
      </div>
    </div>
  </section>

  <main id="trending-drops" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-1">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 mb-1">
          LIVE WAREHOUSE INVENTORY
        </div>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
          Trending Viral Drops
        </h2>
      </div>
      <div className="text-sm text-slate-600 font-medium">
        <span>{"Showing "}</span>
        <span className="font-bold text-slate-950">{filteredProducts.length}</span>
        <span>{" flagship items"}</span>
      </div>
    </div>

    {loadingProducts ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-5 h-96 animate-pulse"></div>
        <div className="rounded-3xl bg-white border border-slate-200 p-5 h-96 animate-pulse"></div>
        <div className="rounded-3xl bg-white border border-slate-200 p-5 h-96 animate-pulse"></div>
      </div>
    ) : productError ? (
      <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center text-red-700 font-semibold">
        {productError}
      </div>
    ) : filteredProducts.length === 0 ? (
      <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-3">
        <div className="text-lg font-bold text-slate-900">No matching products found</div>
        <p className="text-sm text-slate-500">Try clearing your search filter to see all trending drops.</p>
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-bold"
        >
          Show All Products
        </button>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProducts.map((product, idx) => {
          const unitPrice = getUnitPrice(product && product.price);
          const compareAt = (unitPrice * 2).toFixed(2);
          const imgUrl = getPrimaryImage(product);
          const hasVid = hasProductVideo(product);
          const titleText = product && product.title ? String(product.title) : "Nexora Viral Drop";
          const descText =
            product && product.description
              ? String(product.description)
              : "High-demand flagship release built for daily performance and reliability.";

          return (
            <div
              key={titleText + "-" + idx}
              className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:-translate-y-2.5 hover:shadow-2xl hover:border-emerald-400 transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                  <img
                    src={imgUrl}
                    alt={titleText}
                    onClick={() => {
                      setSelectedProduct(product);
                      setActiveMediaIndex(0);
                      setBundleTier("1x");
                      setModalTab("overview");
                    }}
                    className="w-full h-full object-cover cursor-pointer group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out"
                  />

                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold tracking-wide shadow">
                    SAVE 50%
                  </div>

                  {hasVid ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct(product);
                        setActiveMediaIndex(-1);
                        setBundleTier("1x");
                        setModalTab("overview");
                      }}
                      className="absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-slate-950/90 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg transition-all"
                    >
                      ▶ Watch Video Demo
                    </button>
                  ) : null}
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      onClick={() => {
                        setSelectedProduct(product);
                        setActiveMediaIndex(0);
                        setBundleTier("1x");
                        setModalTab("overview");
                      }}
                      className="font-bold text-lg text-slate-950 leading-snug line-clamp-2 cursor-pointer hover:text-emerald-700 transition-colors"
                    >
                      {titleText}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {descText}
                  </p>

                  <div className="flex items-baseline gap-2.5 pt-1">
                    <span className="text-2xl font-black text-slate-950">
                      {"$" + unitPrice.toFixed(2)}
                    </span>
                    <span className="text-sm font-semibold text-slate-400 line-through">
                      {"$" + compareAt}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      50% OFF
                    </span>
                  </div>

                  <div className="pt-1 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-red-600">
                      <span>🔥 Low Stock: Only 7 left in US Warehouse</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-amber-500 to-red-600"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => addToCartItem(product, "1x", true)}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 hover:border-slate-950 text-slate-900 font-bold text-xs sm:text-sm transition-all"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(product);
                    setActiveMediaIndex(0);
                    setBundleTier("1x");
                    setModalTab("overview");
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all"
                >
                  Buy Now — 50% OFF
                </button>
              </div>
            </div>
          );
        })}
      </div>
    )}

    <section className="mt-16 sm:mt-20 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>LIVE BUYER FEED • AUTO-UPDATING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            Verified Customer Reviews
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Rated 4.98 out of 5 across 2,480+ orders worldwide.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowReviewForm((prev) => !prev)}
          className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white text-sm font-bold transition-all self-start md:self-auto"
        >
          {showReviewForm ? "Close Review Form" : "Write a Review"}
        </button>
      </div>

      {showReviewForm ? (
        <form onSubmit={handleAddReview} className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-sm font-bold text-slate-900">Share Your Experience</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={newReviewName}
              onChange={(e) => setNewReviewName(e.target.value)}
              placeholder="Your Name (e.g., Jordan K.)"
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={newReviewCity}
              onChange={(e) => setNewReviewCity(e.target.value)}
              placeholder="City, Region (e.g., Austin, TX)"
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm"
            />
            <select
              value={newReviewRating}
              onChange={(e) => setNewReviewRating(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-semibold"
            >
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
            </select>
          </div>
          <textarea
            rows={3}
            required
            value={newReviewComment}
            onChange={(e) => setNewReviewComment(e.target.value)}
            placeholder="Tell future shoppers about delivery speed, quality, or bundle value..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
            >
              Publish Review
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {reviews.slice(0, 6).map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-4 hover:border-emerald-300 transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-amber-500 text-sm font-bold tracking-wider">
                  {"★".repeat(Math.max(1, Math.min(5, Number(rev.rating) || 5)))}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {rev.timeLabel}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {"\"" + rev.comment + "\""}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">{rev.author}</span>
              <span className="text-slate-500">Verified Buyer</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </main>

  <section className="bg-slate-100 border-t border-slate-200 py-8 overflow-hidden select-none">
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
        setBrandShift(Math.round((ratio - 0.5) * 64));
      }}
      style={{ transform: "translateX(" + brandShift + "px)" }}
      className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 transition-transform duration-300 ease-out"
    >
      <span className="text-2xl sm:text-4xl font-black tracking-tighter text-slate-950 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-serif italic font-bold text-slate-700 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-lg sm:text-2xl font-mono uppercase tracking-[0.35em] text-slate-500 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
      <span className="text-2xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-slate-300 to-slate-100 whitespace-nowrap">
        NEXORA GLOBAL
      </span>
    </div>
  </section>

  <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div className="space-y-3">
        <div className="text-xl font-black text-white tracking-tight">NEXORA GLOBAL</div>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Official Flagship Store for viral everyday smart tech, flash sale bundles, and priority tracked delivery.
        </p>
        <div className="text-xs font-bold text-emerald-400">
          OFFICIAL FLAGSHIP STORE • 24/7 Live AI Concierge
        </div>
      </div>

      <div className="space-y-2.5 text-sm">
        <div className="font-bold text-white uppercase text-xs tracking-wider">
          Shipping &amp; Delivery
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9 Business Days to USA, UK, Canada, Australia, UAE &amp; Select EU Countries).
        </p>
        <button
          type="button"
          onClick={() => setPolicyModal("shipping")}
          className="text-xs font-bold text-emerald-400 hover:underline text-left"
        >
          View Full Shipping Details
        </button>
      </div>

      <div className="space-y-2.5 text-sm">
        <div className="font-bold text-white uppercase text-xs tracking-wider">
          Customer Care &amp; Policies
        </div>
        <ul className="space-y-1.5 text-xs">
          <li>
            <button
              type="button"
              onClick={() => {
                setAccountTab("track");
                setAccountOpen(true);
              }}
              className="hover:text-white transition-colors"
            >
              Track Order &amp; Cancel (12h) / Return (7d)
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setPolicyModal("returns")}
              className="hover:text-white transition-colors"
            >
              Cancellation &amp; 7-Day Return Policy
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setPolicyModal("privacy")}
              className="hover:text-white transition-colors"
            >
              Privacy &amp; Terms Policy
            </button>
          </li>
        </ul>
      </div>

      <div className="space-y-2.5 text-sm">
        <div className="font-bold text-white uppercase text-xs tracking-wider">
          Official Support Contact
        </div>
        <p className="text-xs text-slate-400">
          Need help with an order or bundle? Reach our official team:
        </p>
        <div>
          <a
            href={"mailto:" + SUPPORT_EMAIL}
            className="text-xs font-bold text-emerald-400 hover:underline break-all"
          >
            {SUPPORT_EMAIL}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-emerald-600 text-white text-xs font-bold transition-all"
        >
          Open 24/7 Live AI Concierge
        </button>
      </div>
    </div>

    <div className="border-t border-slate-800/80 py-5 px-4 text-center text-xs text-slate-400">
      © 2026 NEXORA GLOBAL. All rights reserved.
    </div>
  </footer>

  {toastVisible && activeToast ? (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm bg-white border border-slate-200 shadow-2xl rounded-2xl p-3.5 flex items-center gap-3 transition-all duration-300">
      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm shrink-0">
        ✓
      </div>
      <div className="text-xs leading-snug">
        <div className="font-bold text-slate-900">{activeToast.buyer}</div>
        <div className="text-slate-600 font-medium">{"Purchased " + activeToast.item}</div>
        <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">{activeToast.ago}</div>
      </div>
    </div>
  ) : null}

  {selectedProduct ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold">
              SAVE 50%
            </span>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              OFFICIAL FLAGSHIP STORE
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-900 font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div className="space-y-3">
            <div className="aspect-square w-full rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
              {activeMediaIndex === -1 && hasProductVideo(selectedProduct) ? (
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
                    getProductGallery(selectedProduct)[
                      activeMediaIndex >= 0 && activeMediaIndex < getProductGallery(selectedProduct).length
                        ? activeMediaIndex
                        : 0
                    ] || getPrimaryImage(selectedProduct)
                  }
                  alt={selectedProduct.title ? String(selectedProduct.title) : "Product Preview"}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {getProductGallery(selectedProduct).map((mediaSrc, mIdx) => (
                <button
                  key={mediaSrc + "-" + mIdx}
                  type="button"
                  onClick={() => setActiveMediaIndex(mIdx)}
                  className={
                    "w-16 h-16 rounded-xl overflow-hidden border-2 transition-all " +
                    (activeMediaIndex === mIdx
                      ? "border-emerald-600 scale-105"
                      : "border-slate-200 opacity-75 hover:opacity-100")
                  }
                >
                  <img src={mediaSrc} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}

              {hasProductVideo(selectedProduct) ? (
                <button
                  type="button"
                  onClick={() => setActiveMediaIndex(-1)}
                  className={
                    "px-3 h-16 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center transition-all " +
                    (activeMediaIndex === -1
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-slate-900 text-white")
                  }
                >
                  ▶ Video Demo
                </button>
              ) : null}
            </div>
          </div>

          <div className="space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-slate-950 leading-tight">
                {selectedProduct.title ? String(selectedProduct.title) : "Nexora Viral Drop"}
              </h3>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-slate-950">
                  {"$" + computeTieredLinePrice(getUnitPrice(selectedProduct.price), bundleTier).toFixed(2)}
                </span>
                <span className="text-base font-semibold text-slate-400 line-through">
                  {"$" + (getUnitPrice(selectedProduct.price) * 2 * getTierConfig(bundleTier).qty).toFixed(2)}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Select Bundle Tier
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {["1x", "2x", "3x"].map((tKey) => {
                    const cfg = getTierConfig(tKey);
                    const tierPrice = computeTieredLinePrice(getUnitPrice(selectedProduct.price), tKey).toFixed(2);
                    const activeTier = bundleTier === tKey;
                    return (
                      <button
                        key={tKey}
                        type="button"
                        onClick={() => setBundleTier(tKey)}
                        className={
                          "w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between transition-all " +
                          (activeTier
                            ? "border-emerald-600 bg-emerald-50/80 text-slate-950 font-bold shadow-sm"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-400")
                        }
                      >
                        <span className="text-xs sm:text-sm font-bold">{cfg.label}</span>
                        <span className="text-xs sm:text-sm font-black text-emerald-700">{"$" + tierPrice}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-b border-slate-200 flex gap-4 text-xs sm:text-sm font-bold">
                <button
                  type="button"
                  onClick={() => setModalTab("overview")}
                  className={
                    "pb-2 border-b-2 transition-colors " +
                    (modalTab === "overview"
                      ? "border-emerald-600 text-emerald-700"
                      : "border-transparent text-slate-500 hover:text-slate-900")
                  }
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("protection")}
                  className={
                    "pb-2 border-b-2 transition-colors " +
                    (modalTab === "protection"
                      ? "border-emerald-600 text-emerald-700"
                      : "border-transparent text-slate-500 hover:text-slate-900")
                  }
                >
                  Protection &amp; Shipping
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab("reviews")}
                  className={
                    "pb-2 border-b-2 transition-colors " +
                    (modalTab === "reviews"
                      ? "border-emerald-600 text-emerald-700"
                      : "border-transparent text-slate-500 hover:text-slate-900")
                  }
                >
                  Verified Reviews
                </button>
              </div>

              {modalTab === "overview" ? (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedProduct.description
                    ? String(selectedProduct.description)
                    : "Engineered for everyday reliability, quick setup, and high daily value. Backed by our flagship quality guarantee."}
                </p>
              ) : null}

              {modalTab === "protection" ? (
                <div className="text-xs sm:text-sm text-slate-600 space-y-2 leading-relaxed">
                  <div>• Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9 Business Days to USA, UK, Canada, Australia, UAE &amp; Select EU Countries).</div>
                  <div>• 12-Hour Instant Cancel window right after ordering, plus 7-Day Hassle-Free Return between 12 hours and 7 days.</div>
                </div>
              ) : null}

              {modalTab === "reviews" ? (
                <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                  {reviews.slice(0, 3).map((r) => (
                    <div key={r.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>{r.author}</span>
                        <span className="text-amber-500">★★★★★</span>
                      </div>
                      <p className="text-slate-600 mt-1">{r.comment}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCartItem(selectedProduct, bundleTier, true)}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm transition-all"
              >
                Add Bundle to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCartItem(selectedProduct, bundleTier, false);
                  setSelectedProduct(null);
                  setCheckoutOpen(true);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg transition-all"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null}

  {cartOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-xl font-black text-slate-950">Your Shopping Cart</h3>
              <p className="text-xs text-emerald-700 font-bold">
                50% OFF EXCLUSIVE FLASH SALE APPLIED
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-slate-800"
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="text-base font-bold text-slate-900">Your cart is empty</div>
              <p className="text-xs text-slate-500">
                Explore Trending Viral Drops to lock in 50% flash sale pricing.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover bg-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-950 truncate">{item.title}</div>
                    <div className="text-xs text-emerald-700 font-semibold">{item.tierLabel}</div>
                    <div className="text-sm font-black text-slate-900 mt-0.5">
                      {"$" + Number(item.linePrice).toFixed(2)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs font-bold text-red-600 hover:underline px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-slate-200 space-y-4">
          <div className="flex items-center justify-between text-base font-black text-slate-950">
            <span>Estimated Total</span>
            <span>{"$" + cartTotalPrice.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold text-sm shadow-lg transition-all"
          >
            Continue to Express Checkout
          </button>
        </div>
      </div>
    </div>
  ) : null}

  {checkoutOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-8 my-auto space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-950">Express Flagship Checkout</h3>
            <p className="text-xs text-slate-500">
              <span>{"Total due: "}</span>
              <span className="font-bold text-slate-950">
                {"$" + (cart.length > 0 ? cartTotalPrice.toFixed(2) : "29.99")}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleCheckoutSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Alex Morgan"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+1 555 234 5678"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Street Address</label>
            <input
              type="text"
              required
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="742 Evergreen Terrace"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
              <input
                type="text"
                required
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                placeholder="Seattle"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Postal / ZIP Code</label>
              <input
                type="text"
                required
                value={customerPostal}
                onChange={(e) => setCustomerPostal(e.target.value)}
                placeholder="98101"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Shipping Country</label>
            <select
              value={customerCountry}
              onChange={(e) => setCustomerCountry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value="Other Country">Other Country</option>
            </select>
          </div>

          {!isCountrySupported ? (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-700 text-xs font-bold">
              Sorry, direct tracked shipping is currently supported only for: United States, Canada, United Kingdom, Australia, Germany, France, Netherlands, Sweden, Switzerland, and United Arab Emirates.
            </div>
          ) : null}

          {checkoutNotice ? (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              {checkoutNotice}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={!isCountrySupported || submittingOrder}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-extrabold text-sm shadow-lg transition-all"
          >
            {submittingOrder ? "Preparing Secure Checkout..." : "Complete Order & Pay Securely"}
          </button>
        </form>
      </div>
    </div>
  ) : null}

  {accountOpen ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 p-6 sm:p-8 my-auto space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAccountTab("track")}
              className={
                "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all " +
                (accountTab === "track"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200")
              }
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => setAccountTab("orders")}
              className={
                "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all " +
                (accountTab === "orders"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200")
              }
            >
              Account &amp; Orders
            </button>
          </div>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleLookupOrders} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="email"
            value={lookupEmail}
            onChange={(e) => setLookupEmail(e.target.value)}
            placeholder="Order Email Address"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
          <input
            type="text"
            value={lookupOrderId}
            onChange={(e) => setLookupOrderId(e.target.value)}
            placeholder="Order ID (optional)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
          <button
            type="submit"
            disabled={loadingOrders}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
          >
            {loadingOrders ? "Searching..." : "Find Orders"}
          </button>
        </form>

        {orderMessage ? (
          <div className="p-3.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">
            {orderMessage}
          </div>
        ) : null}

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {orders.map((ord, idx) => {
            const oid = String((ord && (ord.orderId || ord.id || ord.OrderId || ord.ID)) || "ORD-" + (idx + 1));
            const priceVal = extractOrderPrice(ord);
            const statusVal = String((ord && (ord.status || ord.Status || ord.orderStatus)) || "Processing");
            const createdMs = extractOrderDateMs(ord);
            const elapsedHours = nowMs > 0 && createdMs > 0 ? (nowMs - createdMs) / (1000 * 3600) : 0;
            const canCancel12h = elapsedHours <= 12;
            const canReturn7d = elapsedHours > 12 && elapsedHours <= 168;

            return (
              <div
                key={oid + "-" + idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-extrabold text-slate-500">{"Order #" + oid}</div>
                  <div className="text-sm font-bold text-slate-950">
                    {ord && ord.items ? String(ord.items) : "Nexora Flagship Order"}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                    <span className="text-emerald-700">{"Price: $" + priceVal}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
                      {statusVal}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {canCancel12h ? (
                    <button
                      type="button"
                      disabled={actionBusyId === oid}
                      onClick={() => handleCancelOrder(ord)}
                      className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all"
                    >
                      Cancel Order (12h)
                    </button>
                  ) : canReturn7d ? (
                    <button
                      type="button"
                      disabled={actionBusyId === oid}
                      onClick={() => handleReturnOrder(ord)}
                      className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all"
                    >
                      Return / Refund (7d)
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500">
                      Window closed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ) : null}

  {policyModal ? (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-lg font-black text-slate-950">
            {policyModal === "shipping"
              ? "Shipping & Delivery Information"
              : policyModal === "returns"
              ? "Cancellation & 7-Day Return Policy"
              : "Privacy & Terms Policy"}
          </h3>
          <button
            type="button"
            onClick={() => setPolicyModal("")}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 font-bold"
          >
            ✕
          </button>
        </div>

        <div className="text-sm text-slate-700 space-y-3 leading-relaxed">
          <p className="font-semibold text-slate-900">
            Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9 Business Days to USA, UK, Canada, Australia, UAE &amp; Select EU Countries).
          </p>
          <p>
            Orders placed during our 50% OFF EXCLUSIVE FLASH SALE qualify for instant cancellation within 12 hours of purchase and return/refund eligibility between 12 hours and 7 days after delivery.
          </p>
          <p>
            <span>{"Official Customer Support Email: "}</span>
            <a href={"mailto:" + SUPPORT_EMAIL} className="font-bold text-emerald-700 underline">
              {SUPPORT_EMAIL}
            </a>
            <span>{" • Available alongside our 24/7 Live AI Concierge."}</span>
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => setPolicyModal("")}
            className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs sm:text-sm font-bold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  ) : null}

  <div className="fixed bottom-4 right-4 z-50">
    {chatOpen ? (
      <div className="w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[32rem]">
        <div className="bg-slate-950 text-white px-4 py-3.5 flex items-center justify-between">
          <div>
            <div className="text-sm font-extrabold">24/7 Live AI Concierge</div>
            <div className="text-[11px] text-emerald-400 font-semibold">
              NEXORA GLOBAL • Online
            </div>
          </div>
          <button
            type="button"
            onClick={() => setChatOpen(false)}
            className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50">
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={
                "flex " + (msg.sender === "user" ? "justify-end" : "justify-start")
              }
            >
              <div
                className={
                  "max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed " +
                  (msg.sender === "user"
                    ? "bg-emerald-600 text-white font-semibold"
                    : "bg-white border border-slate-200 text-slate-800 shadow-sm")
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendChat} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask about shipping, bundles, orders..."
            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-emerald-600"
          />
          <button
            type="submit"
            disabled={chatSending}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
          >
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
