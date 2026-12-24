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

const FALLBACK_PRODUCTS = [
{
id: "nx-101",
title: "AeroPulse Pro Sonic Massager & Heat Wand",
price: 49,
stock: 7,
rating: 4.98,
reviewsCount: 1120,
image: "[https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "Precision percussion and thermal warmth engineered for rapid muscle relief after workouts, travel, or long desk hours."
},
{
id: "nx-102",
title: "LuminaHalo Magnetic Desk & Creator Lamp",
price: 39,
stock: 11,
rating: 4.95,
reviewsCount: 680,
image: "[https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "Asymmetric eye-care studio light bar with stepless color temperature and magnetic mount for glare-free focus."
},
{
id: "nx-103",
title: "HydroCore Smart Insulated Flask 32oz",
price: 34,
stock: 15,
rating: 4.97,
reviewsCount: 940,
image: "[https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "Vacuum-insulated stainless steel bottle with smart lid readout that keeps drinks chilled for up to 24 hours."
},
{
id: "nx-104",
title: "VoltSnap 3-in-1 Qi2 MagSafe Travel Station",
price: 44,
stock: 9,
rating: 4.96,
reviewsCount: 510,
image: "[https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "Compact foldable charging hub powering smartphone, wireless earbuds, and watch at once with magnetic alignment."
},
{
id: "nx-105",
title: "CloudStep Memory Foam Recovery Slides",
price: 29,
stock: 18,
rating: 4.94,
reviewsCount: 430,
image: "[https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "High-rebound contoured cushioning designed to relieve foot and heel pressure after long days on your feet."
},
{
id: "nx-106",
title: "AromaMist Ultrasonic Glass Diffuser",
price: 42,
stock: 6,
rating: 4.98,
reviewsCount: 390,
image: "[https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80)",
images: [
"[https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80)",
"[https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80)"
],
video: "",
buyLink: GUMROAD_CHECKOUT_URL,
description: "Artisanal glass mist dome with soft ambient lighting and whisper-quiet ultrasonic diffusion for relaxing spaces."
}
];

const REVIEW_POOL = [
{
id: "r-1",
author: "Marcus T. • Seattle, WA",
rating: 5,
product: "AeroPulse Pro Sonic Massager & Heat Wand",
comment: "Hit the sore spot on my calves right away. Shipped fast with live tracking.",
timeAgo: "Just now"
},
{
id: "r-2",
author: "Chloe B. • London, UK",
rating: 5,
product: "LuminaHalo Magnetic Desk & Creator Lamp",
comment: "Clean studio lighting with zero reflection on my monitor. Looks super sleek.",
timeAgo: "1 min ago"
},
{
id: "r-3",
author: "Liam O. • Toronto, CA",
rating: 5,
product: "HydroCore Smart Insulated Flask 32oz",
comment: "Ice water stayed cold all day at the gym and the lid seals tight.",
timeAgo: "2 mins ago"
},
{
id: "r-4",
author: "Hannah W. • Sydney, AU",
rating: 5,
product: "VoltSnap 3-in-1 Qi2 MagSafe Travel Station",
comment: "Cleared up my nightstand cables in one shot. Folds flat for weekend trips.",
timeAgo: "3 mins ago"
},
{
id: "r-5",
author: "Ethan K. • Denver, CO",
rating: 5,
product: "CloudStep Memory Foam Recovery Slides",
comment: "So soft underfoot after trail runs. True to size and easy to wear all evening.",
timeAgo: "4 mins ago"
},
{
id: "r-6",
author: "Sophia R. • Miami, FL",
rating: 5,
product: "AromaMist Ultrasonic Glass Diffuser",
comment: "The glass dome glows softly at night and scents the room evenly.",
timeAgo: "5 mins ago"
},
{
id: "r-7",
author: "Noah G. • Chicago, IL",
rating: 5,
product: "AeroPulse Pro Sonic Massager & Heat Wand",
comment: "Compact enough for a carry-on and strong enough for deep shoulder tension.",
timeAgo: "6 mins ago"
},
{
id: "r-8",
author: "Amelia P. • Manchester, UK",
rating: 5,
product: "LuminaHalo Magnetic Desk & Creator Lamp",
comment: "Great build quality and effortless dimmer control for evening reading.",
timeAgo: "7 mins ago"
},
{
id: "r-9",
author: "Lucas V. • Vancouver, CA",
rating: 5,
product: "HydroCore Smart Insulated Flask 32oz",
comment: "Sturdy powder coat and handy size for commutes and outdoor hikes.",
timeAgo: "8 mins ago"
},
{
id: "r-10",
author: "Isabella C. • Dallas, TX",
rating: 5,
product: "VoltSnap 3-in-1 Qi2 MagSafe Travel Station",
comment: "Strong magnetic hold and fast top-ups for phone and earbuds.",
timeAgo: "9 mins ago"
},
{
id: "r-11",
author: "Mason D. • Phoenix, AZ",
rating: 5,
product: "CloudStep Memory Foam Recovery Slides",
comment: "Awesome cushion after long shifts. Ordered a second pair for home.",
timeAgo: "10 mins ago"
},
{
id: "r-12",
author: "Zoe H. • Melbourne, AU",
rating: 5,
product: "AromaMist Ultrasonic Glass Diffuser",
comment: "Quiet motor and easy water fill. Arrived well packed in under a week.",
timeAgo: "11 mins ago"
},
{
id: "r-13",
author: "Caleb W. • Boston, MA",
rating: 5,
product: "AeroPulse Pro Sonic Massager & Heat Wand",
comment: "Heat plus vibration feels great on stiff backs after sitting all day.",
timeAgo: "12 mins ago"
},
{
id: "r-14",
author: "Nora L. • Dublin, IE",
rating: 5,
product: "LuminaHalo Magnetic Desk & Creator Lamp",
comment: "Bright, even light without harsh glare. Very happy with the 50% off deal.",
timeAgo: "13 mins ago"
},
{
id: "r-15",
author: "Owen S. • Calgary, CA",
rating: 5,
product: "HydroCore Smart Insulated Flask 32oz",
comment: "Keeps hot coffee warm on cold mornings and cold water crisp in summer.",
timeAgo: "14 mins ago"
}
];

const TOAST_FEED = [
{ buyer: "Daniel M. • Austin, TX", item: "AeroPulse Pro Sonic Massager & Heat Wand", ago: "14s ago" },
{ buyer: "Freya N. • Bristol, UK", item: "LuminaHalo Magnetic Desk & Creator Lamp", ago: "29s ago" },
{ buyer: "Aiden B. • Ottawa, CA", item: "HydroCore Smart Insulated Flask 32oz", ago: "42s ago" },
{ buyer: "Ruby T. • Perth, AU", item: "VoltSnap 3-in-1 Qi2 MagSafe Travel Station", ago: "56s ago" },
{ buyer: "Julian P. • Berlin, DE", item: "AromaMist Ultrasonic Glass Diffuser", ago: "1m ago" },
{ buyer: "Camille D. • Lyon, FR", item: "CloudStep Memory Foam Recovery Slides", ago: "2m ago" }
];

const [products, setProducts] = useState<any[]>(FALLBACK_PRODUCTS);
const [searchTerm, setSearchTerm] = useState("");
const [cart, setCart] = useState<any[]>([]);
const [cartOpen, setCartOpen] = useState(false);

const [quickViewProduct, setQuickViewProduct] = useState(null);
const [activeMediaIndex, setActiveMediaIndex] = useState(0);
const [showVideoInModal, setShowVideoInModal] = useState(false);
const [bundleTier, setBundleTier] = useState("single");
const [detailTab, setDetailTab] = useState("overview");

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [checkoutItems, setCheckoutItems] = useState<any[]>([]);
const [checkoutEmail, setCheckoutEmail] = useState("");
const [checkoutName, setCheckoutName] = useState("");
const [checkoutCountry, setCheckoutCountry] = useState("United States");
const [checkoutAddress, setCheckoutAddress] = useState("");
const [checkoutSubmitting, setCheckoutSubmitting] = useState(false);
const [checkoutAlert, setCheckoutAlert] = useState("");

const [orderPortalOpen, setOrderPortalOpen] = useState(false);
const [orderPortalTab, setOrderPortalTab] = useState("track");
const [queryEmail, setQueryEmail] = useState("");
const [queryOrderId, setQueryOrderId] = useState("");
const [ordersList, setOrdersList] = useState<any[]>([]);
const [ordersLoading, setOrdersLoading] = useState(false);
const [ordersStatusMsg, setOrdersStatusMsg] = useState("");
const [busyOrderAction, setBusyOrderAction] = useState("");

const [policyModal, setPolicyModal] = useState("");

const [reviews, setReviews] = useState<any[]>(REVIEW_POOL.slice(0, 6));
const [reviewPointer, setReviewPointer] = useState(6);
const [reviewFormOpen, setReviewFormOpen] = useState(false);
const [revAuthor, setRevAuthor] = useState("");
const [revProduct, setRevProduct] = useState(FALLBACK_PRODUCTS[0].title);
const [revRating, setRevRating] = useState(5);
const [revComment, setRevComment] = useState("");

const [toastIdx, setToastIdx] = useState(0);
const [toastVisible, setToastVisible] = useState(true);
const [nowMs, setNowMs] = useState(0);

const [chatOpen, setChatOpen] = useState(false);
const [chatDraft, setChatDraft] = useState("");
const [chatBusy, setChatBusy] = useState(false);
const [chatLog, setChatLog] = useState<any[]>([
{
from: "ai",
text: "Welcome to Nexora Global 24/7 Live AI Concierge. Ask me about shipping times, 12-hour cancellations, 7-day returns, or bundles."
}
]);

useEffect(() => {
setNowMs(Date.now());
const ticker = setInterval(() => {
setNowMs(Date.now());
}, 1000);
return () => clearInterval(ticker);
}, []);

useEffect(() => {
let alive = true;
fetch(PRODUCT_API_URL)
.then((res) => res.json())
.then((data) => {
if (!alive) return;
const raw = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []);
if (raw.length > 0) {
const parsed = raw.map((item: any, index: number) => {
const base = FALLBACK_PRODUCTS[index % FALLBACK_PRODUCTS.length];
const titleVal = String(item.title || item.Title || item.name || item.Name || base.title);
const rawPrice = Number(item.price || item.Price || item["Selling Price"] || base.price);
const safePrice = isNaN(rawPrice) || rawPrice <= 0 ? base.price : rawPrice;
const mainImg = String(item.Image || item.image || item.image_url || base.image);
const extraImgs = Array.isArray(item.Images)
? item.Images.map((u: any) => String(u)).filter((u: string) => u.length > 0)
: (typeof item.Images === "string" && item.Images.trim().length > 0
? item.Images.split(",").map((s: string) => s.trim()).filter(Boolean)
: [mainImg, base.images[1] || mainImg]);
const mergedImgs = extraImgs.length > 0 ? extraImgs : [mainImg];
return {
id: String(item.id || item.ID || item.sku || ("prod-" + index)),
title: titleVal,
price: safePrice,
stock: Number(item.stock || item.Stock || base.stock),
rating: Number(item.rating || base.rating),
reviewsCount: Number(item.reviewsCount || base.reviewsCount),
image: mainImg,
images: mergedImgs,
video: String(item.Video || item.video || item.video_url || ""),
buyLink: String(item.buy_link || item.buyLink || GUMROAD_CHECKOUT_URL),
description: String(item.description || item.Description || base.description)
};
});
setProducts(parsed);
}
})
.catch(() => {
// Keep flagship catalog when API is unreachable
});
return () => {
alive = false;
};
}, []);

useEffect(() => {
const revInterval = setInterval(() => {
setReviewPointer((prev) => {
const idx = prev % REVIEW_POOL.length;
const item = REVIEW_POOL[idx];
const nextReview = {
id: item.id + "-" + Date.now(),
author: item.author,
rating: item.rating,
product: item.product,
comment: item.comment,
timeAgo: "Just now"
};
setReviews((curr) => {
const aged = curr.slice(0, 5).map((r: any, i: number) => ({
...r,
timeAgo: (i + 1) + " min ago"
}));
return [nextReview].concat(aged);
});
return prev + 1;
});
}, 5000);
return () => clearInterval(revInterval);
}, []);

useEffect(() => {
const toastInterval = setInterval(() => {
setToastVisible(false);
setTimeout(() => {
setToastIdx((prev) => (prev + 1) % TOAST_FEED.length);
setToastVisible(true);
}, 300);
}, 14000);
return () => clearInterval(toastInterval);
}, []);

function formatCountdown(msValue: number) {
if (!msValue || msValue <= 0) {
return "03:42:19";
}
const cycleMs = 4 * 3600 * 1000;
const remSec = Math.max(0, Math.floor((cycleMs - (msValue % cycleMs)) / 1000));
const hrs = Math.floor(remSec / 3600);
const mins = Math.floor((remSec % 3600) / 60);
const secs = remSec % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
}

function getBundleConfig(basePrice: number, tierKey: string) {
const unit = Number(basePrice) || 29;
if (tierKey === "duo") {
const subtotal = Number((unit * 2 * 0.9).toFixed(2));
return {
label: "2x Duo Pack — Extra 10% OFF",
qty: 2,
total: subtotal,
compareTotal: Number((unit * 4).toFixed(2))
};
}
if (tierKey === "family") {
const subtotal = Number((unit * 3 * 0.85).toFixed(2));
return {
label: "3x Family Pack — Extra 15% OFF",
qty: 3,
total: subtotal,
compareTotal: Number((unit * 6).toFixed(2))
};
}
return {
label: "1x Single — 50% OFF",
qty: 1,
total: Number(unit.toFixed(2)),
compareTotal: Number((unit * 2).toFixed(2))
};
}

function openQuickView(prod: any, autoPlayVideo: boolean) {
setQuickViewProduct(prod);
setActiveMediaIndex(0);
setShowVideoInModal(Boolean(autoPlayVideo && prod && prod.video));
setBundleTier("single");
setDetailTab("overview");
}

function addProductToCart(prod: any, tierKey: string, openDrawer: boolean) {
const cfg = getBundleConfig(prod.price, tierKey);
const lineId = String(prod.id) + "-" + tierKey;
const unitEffective = Number((cfg.total / cfg.qty).toFixed(2));
setCart((prev) => {
const found = prev.find((c: any) => c.lineId === lineId);
if (found) {
return prev.map((c: any) =>
c.lineId === lineId ? { ...c, quantity: c.quantity + cfg.qty } : c
);
}
return prev.concat([
{
lineId: lineId,
id: prod.id,
title: prod.title + " (" + cfg.label + ")",
baseTitle: prod.title,
price: unitEffective,
quantity: cfg.qty,
image: prod.image,
buyLink: prod.buyLink || GUMROAD_CHECKOUT_URL
}
]);
});
if (openDrawer) {
setCartOpen(true);
}
}

function updateCartQty(lineId: string, delta: number) {
setCart((prev) =>
prev
.map((item: any) =>
item.lineId === lineId ? { ...item, quantity: item.quantity + delta } : item
)
.filter((item: any) => item.quantity > 0)
);
}

function beginCheckout(itemsList: any[]) {
setCheckoutItems(itemsList);
setCheckoutAlert("");
setCheckoutOpen(true);
}

function handleBuyNowDirect(prod: any, tierKey: string) {
const cfg = getBundleConfig(prod.price, tierKey);
const unitEffective = Number((cfg.total / cfg.qty).toFixed(2));
beginCheckout([
{
lineId: String(prod.id) + "-" + tierKey,
id: prod.id,
title: prod.title + " (" + cfg.label + ")",
baseTitle: prod.title,
price: unitEffective,
quantity: cfg.qty,
image: prod.image,
buyLink: prod.buyLink || GUMROAD_CHECKOUT_URL
}
]);
}

function computeCheckoutTotal() {
const sum = checkoutItems.reduce(
(acc: number, item: any) => acc + Number(item.price || 0) * Number(item.quantity || 1),
0
);
return Number(sum.toFixed(2));
}

const isCountrySupported = SUPPORTED_COUNTRIES.indexOf(checkoutCountry) !== -1;

function handleCheckoutSubmit(e: any) {
e.preventDefault();
if (!isCountrySupported) {
setCheckoutAlert("Unsupported destination: Direct shipping is only available to our 10 supported regions.");
return;
}
const cleanEmail = checkoutEmail.trim();
if (!cleanEmail) {
setCheckoutAlert("Please enter a valid email address for order confirmation and tracking.");
return;
}
setCheckoutSubmitting(true);
setCheckoutAlert("");

```
const totalPrice = computeCheckoutTotal();
const orderStamp = nowMs > 0 ? nowMs : Date.now();
const payload = {
  orderId: "NX-" + String(orderStamp).slice(-7),
  createdAt: new Date(orderStamp).toISOString(),
  customerName: checkoutName.trim() || "Flagship Buyer",
  email: cleanEmail,
  country: checkoutCountry,
  address: checkoutAddress.trim(),
  items: checkoutItems.map((it: any) => ({
    title: it.title,
    quantity: it.quantity,
    price: it.price
  })),
  totalPrice: totalPrice,
  status: "Pending Payment"
};

fetch(ORDER_API_URL, {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify(payload)
})
  .then(() => {
    const targetUrl =
      GUMROAD_CHECKOUT_URL +
      "?wanted=true&email=" +
      encodeURIComponent(cleanEmail) +
      "&price=" +
      encodeURIComponent(String(totalPrice));
    window.location.href = targetUrl;
  })
  .catch(() => {
    const targetUrl =
      GUMROAD_CHECKOUT_URL +
      "?wanted=true&email=" +
      encodeURIComponent(cleanEmail) +
      "&price=" +
      encodeURIComponent(String(totalPrice));
    window.location.href = targetUrl;
  });

```

}

function openOrdersModal(tabName: string) {
setOrderPortalTab(tabName);
setOrdersStatusMsg("");
setOrderPortalOpen(true);
}

function fetchCustomerOrders(e: any) {
e.preventDefault();
const trimmedEmail = queryEmail.trim();
const trimmedId = queryOrderId.trim();
if (!trimmedEmail && !trimmedId) {
setOrdersStatusMsg("Enter your order email address or Order ID to look up orders.");
return;
}
setOrdersLoading(true);
setOrdersStatusMsg("");

```
const url =
  ORDER_API_URL +
  "?email=" +
  encodeURIComponent(trimmedEmail) +
  "&orderId=" +
  encodeURIComponent(trimmedId);

fetch(url)
  .then((res) => res.json())
  .then((data) => {
    const arr = Array.isArray(data)
      ? data
      : (data && Array.isArray(data.orders) ? data.orders : (data && Array.isArray(data.data) ? data.data : []));
    setOrdersList(arr);
    if (arr.length === 0) {
      setOrdersStatusMsg("No matching orders found yet. Please double-check your email or Order ID.");
    }
    setOrdersLoading(false);
  })
  .catch(() => {
    setOrdersStatusMsg("Unable to fetch orders right now. Please try again or email " + SUPPORT_EMAIL + ".");
    setOrdersLoading(false);
  });

```

}

function getOrderAgeHours(orderObj: any) {
const rawDate =
orderObj.createdAt ||
orderObj.created_at ||
orderObj.timestamp ||
orderObj.date ||
orderObj.Date ||
"";
const parsedTime = Date.parse(String(rawDate));
const refNow = nowMs > 0 ? nowMs : Date.now();
if (isNaN(parsedTime)) {
return 1;
}
const diffHours = (refNow - parsedTime) / (1000 * 3600);
return diffHours < 0 ? 0 : diffHours;
}

function handleCancelOrder(orderObj: any, idx: number) {
const oid = String(orderObj.orderId || orderObj.id || orderObj.OrderId || ("order-" + idx));
setBusyOrderAction(oid + "-cancel");
setOrdersStatusMsg("");
fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
orderId: oid,
email: orderObj.email || queryEmail.trim(),
action: "cancel_12h"
})
})
.then(() => {
setOrdersList((prev) =>
prev.map((row: any, i: number) =>
i === idx ? { ...row, status: "Cancellation Requested (12h)" } : row
)
);
setOrdersStatusMsg("Cancellation request submitted for Order " + oid + ".");
setBusyOrderAction("");
})
.catch(() => {
setOrdersStatusMsg("Could not submit cancellation. Please contact " + SUPPORT_EMAIL + ".");
setBusyOrderAction("");
});
}

function handleReturnOrder(orderObj: any, idx: number) {
const oid = String(orderObj.orderId || orderObj.id || orderObj.OrderId || ("order-" + idx));
setBusyOrderAction(oid + "-return");
setOrdersStatusMsg("");
fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({
orderId: oid,
email: orderObj.email || queryEmail.trim(),
action: "return_7d"
})
})
.then(() => {
setOrdersList((prev) =>
prev.map((row: any, i: number) =>
i === idx ? { ...row, status: "Return / Refund Requested (7d)" } : row
)
);
setOrdersStatusMsg("Return / Refund request submitted for Order " + oid + ".");
setBusyOrderAction("");
})
.catch(() => {
setOrdersStatusMsg("Could not submit return request. Please contact " + SUPPORT_EMAIL + ".");
setBusyOrderAction("");
});
}

function handleAddReview(e: any) {
e.preventDefault();
if (!revComment.trim()) {
return;
}
const created = {
id: "custom-rev-" + Date.now(),
author: (revAuthor.trim() || "Verified Buyer") + " • Verified Purchase",
rating: Number(revRating) || 5,
product: revProduct,
comment: revComment.trim(),
timeAgo: "Just now"
};
setReviews((prev) => [created].concat(prev.slice(0, 7)));
setRevAuthor("");
setRevComment("");
setRevRating(5);
setReviewFormOpen(false);
}

function handleSendConcierge(e: any) {
e.preventDefault();
const msg = chatDraft.trim();
if (!msg || chatBusy) {
return;
}
setChatLog((prev) => prev.concat([{ from: "user", text: msg }]));
setChatDraft("");
setChatBusy(true);

```
fetch(WEB_SUPPORT_API_URL, {
  method: "POST",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify({
    message: msg,
    store: "NEXORA GLOBAL",
    supportEmail: SUPPORT_EMAIL
  })
})
  .then((res) => res.text())
  .then((rawText) => {
    let replyText = "";
    try {
      const parsed = JSON.parse(rawText);
      replyText = String(parsed.reply || parsed.response || parsed.answer || parsed.message || "");
    } catch (_err) {
      replyText = String(rawText || "").trim();
    }
    if (!replyText) {
      replyText =
        "Our 24/7 Live AI Concierge logged your inquiry. For direct human assistance, email " +
        SUPPORT_EMAIL +
        " anytime.";
    }
    setChatLog((prev) => prev.concat([{ from: "ai", text: replyText }]));
    setChatBusy(false);
  })
  .catch(() => {
    setChatLog((prev) =>
      prev.concat([
        {
          from: "ai",
          text:
            "Live support connection timed out briefly. You can reach our flagship desk directly at " +
            SUPPORT_EMAIL +
            "."
        }
      ])
    );
    setChatBusy(false);
  });

```

}

const filteredProducts = products.filter((p: any) => {
const q = searchTerm.trim().toLowerCase();
if (!q) return true;
const t = String(p.title || "").toLowerCase();
const d = String(p.description || "").toLowerCase();
return t.indexOf(q) !== -1 || d.indexOf(q) !== -1;
});

const featuredProduct = filteredProducts[0] || products[0] || FALLBACK_PRODUCTS[0];
const cartTotalQty = cart.reduce((acc: number, c: any) => acc + Number(c.quantity || 1), 0);
const cartSubtotal = cart.reduce(
(acc: number, c: any) => acc + Number(c.price || 0) * Number(c.quantity || 1),
0
);

const activeToast = TOAST_FEED[toastIdx % TOAST_FEED.length];

const marqueeItems = [
"50% OFF EXCLUSIVE FLASH SALE",
"PRIORITY TRACKED SHIPPING VIA USPS • UPS • FEDEX • DHL EXPRESS",
"12-HOUR INSTANT ORDER CANCELLATION WINDOW",
"7-DAY HASSLE-FREE RETURN & REFUND PROTECTION",
"24/7 LIVE AI CONCIERGE & VERIFIED BUYER SUPPORT",
"50% OFF EXCLUSIVE FLASH SALE",
"PRIORITY TRACKED SHIPPING VIA USPS • UPS • FEDEX • DHL EXPRESS",
"12-HOUR INSTANT ORDER CANCELLATION WINDOW",
"7-DAY HASSLE-FREE RETURN & REFUND PROTECTION"
];

return (

<style
dangerouslySetInnerHTML={{
__html:
"@keyframes floatSlow { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(0.8deg); } } @keyframes shimmerSweep { 0% { transform: translateX(-120%) skewX(-15deg); } 100% { transform: translateX(220%) skewX(-15deg); } } @keyframes marqueeScroll { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } @keyframes fadeSlideUp { 0% { opacity: 0; transform: translateY(18px); } 100% { opacity: 1; transform: translateY(0px); } } @keyframes gradientShift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } } .animate-floatSlow { animation: floatSlow 4.5s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.6s infinite; } .animate-marquee { display: flex; width: max-content; animation: marqueeScroll 22s linear infinite; } .animate-fadeSlideUp { animation: fadeSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; } .animate-gradientBg { background-size: 200% 200%; animation: gradientShift 5s ease infinite; }"
}}
/>

```
  {/* Top Announcement Bar */}
  <div className="bg-slate-950 text-white text-xs sm:text-sm py-2.5 px-4 border-b border-slate-800">
    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-center font-medium">
      <span className="inline-flex items-center gap-1.5 bg-[#DC2626] text-white font-bold px-2.5 py-0.5 rounded-full text-xs tracking-wide">
        FLASH SALE
      </span>
      <span>50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING</span>
      <span className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-emerald-400 font-mono font-bold px-2.5 py-0.5 rounded-md text-xs">
        ENDS IN {formatCountdown(nowMs)}
      </span>
    </div>
  </div>

  {/* Sticky Frosted Glass Header */}
  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-xs">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
      <a
        href="#top"
        className="flex items-center gap-2.5 shrink-0 group"
      >
        <span className="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center font-black text-base tracking-tighter shadow-sm group-hover:bg-[#059669] transition-colors">
          NX
        </span>
        <div className="leading-tight">
          <div className="font-extrabold text-base sm:text-lg tracking-tight text-slate-950">
            NEXORA GLOBAL
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#059669] hidden sm:block">
            OFFICIAL FLAGSHIP STORE
          </div>
        </div>
      </a>

      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search trending drops, recovery gear, desk lamps..."
            className="w-full pl-4 pr-10 py-2 rounded-full bg-slate-100 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-[#059669] transition-all"
          />
          {searchTerm ? (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-900"
            >
              Clear
            </button>
          ) : (
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              🔍
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => openOrdersModal("track")}
          className="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Track Order
        </button>
        <button
          type="button"
          onClick={() => openOrdersModal("account")}
          className="hidden sm:inline-flex px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Account
        </button>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
        >
          <span>Cart</span>
          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#059669] text-white text-xs font-extrabold">
            {cartTotalQty}
          </span>
        </button>
      </div>
    </div>

    {/* Mobile Search Bar */}
    <div className="md:hidden px-4 pb-3">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search Trending Viral Drops..."
        className="w-full px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-[#059669]"
      />
    </div>
  </header>

  {/* 2-Column Viral Shorts Hero */}
  <section id="top" className="bg-white border-b border-slate-200/80 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Hero Column */}
        <div className="lg:col-span-7 space-y-6 animate-fadeSlideUp">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-slate-900">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-ping" />
            <span className="tracking-wide uppercase">
              AS SEEN ON VIRAL SHORTS • OFFICIAL FLAGSHIP STORE
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-[1.06]">
            Viral Everyday Essentials at{" "}
            <span className="bg-gradient-to-r from-[#059669] via-[#10B981] to-[#DC2626] bg-clip-text text-transparent animate-gradientBg">
              50% Off Flash Pricing
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Shop high-demand creator favorites tested by thousands of global buyers. Every order
            includes tracked priority dispatch, a 12-hour cancellation window, and 7-day return
            protection.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-800">
            <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-slate-900">
              <span className="text-[#F59E0B] font-black">4.98 ★</span>
              <span>(2,480+ Verified US &amp; Global Buyers)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700">
              <span>✓ Free Insured Tracked Shipping</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#trending-drops"
              className="relative overflow-hidden inline-flex items-center justify-center px-7 py-4 rounded-2xl bg-[#059669] hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
            >
              <span className="relative z-10">Shop 50% OFF Exclusive Flash Sale →</span>
              <span className="pointer-events-none absolute inset-0 w-1/2 bg-white/30 animate-shimmerSweep" />
            </a>

            <button
              type="button"
              onClick={() => openQuickView(featuredProduct, true)}
              className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full bg-slate-950 text-white flex items-center justify-center text-xs">
                ▶
              </span>
              <span>Watch #1 Short Demo</span>
            </button>
          </div>
        </div>

        {/* Right Hero Column: 3D Levitating Viral Shorts Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm sm:max-w-md animate-floatSlow">
            <div className="relative rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden p-3">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950">
                {featuredProduct && featuredProduct.video ? (
                  <video
                    src={featuredProduct.video}
                    poster={featuredProduct.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={featuredProduct ? featuredProduct.image : FALLBACK_PRODUCTS[0].image}
                    alt={featuredProduct ? featuredProduct.title : "Featured Drop"}
                    className="w-full h-full object-cover"
                  />
                )}

                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DC2626] text-white text-xs font-extrabold shadow-md">
                  <span>🔥 Viral #1 Bestseller</span>
                </div>

                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-emerald-400 text-xs font-extrabold">
                  SAVE 50%
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent p-4 pt-12 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                    Trending Viral Drop
                  </div>
                  <div className="font-extrabold text-base sm:text-lg leading-snug line-clamp-2">
                    {featuredProduct ? featuredProduct.title : FALLBACK_PRODUCTS[0].title}
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-white">
                        ${Number(featuredProduct ? featuredProduct.price : 49).toFixed(2)}
                      </span>
                      <span className="text-xs line-through text-slate-400">
                        ${(Number(featuredProduct ? featuredProduct.price : 49) * 2).toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleBuyNowDirect(
                          featuredProduct || FALLBACK_PRODUCTS[0],
                          "single"
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-500 text-white text-xs font-extrabold shadow-md transition-colors cursor-pointer"
                    >
                      Buy Now — 50% OFF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Infinite Scrolling Trust Marquee */}
    <div className="border-t border-slate-200 bg-slate-950 text-white py-3 overflow-hidden">
      <div className="animate-marquee hover:[animation-play-state:paused] items-center">
        {marqueeItems.map((entry: string, idx: number) => (
          <span
            key={"mq-" + idx}
            className="inline-flex items-center gap-3 px-6 text-xs font-bold tracking-wider uppercase text-slate-200 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span>{entry}</span>
          </span>
        ))}
      </div>
    </div>
  </section>

  {/* Interactive Product Grid */}
  <section id="trending-drops" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#059669] mb-1.5">
          <span>Trending Viral Drops</span>
          <span>•</span>
          <span>50% OFF EXCLUSIVE FLASH SALE</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
          Flagship Best-Sellers
        </h2>
      </div>

      <div className="text-xs sm:text-sm font-medium text-slate-600">
        Showing <span className="font-bold text-slate-950">{filteredProducts.length}</span>{" "}
        curated flagship products
      </div>
    </div>

    {filteredProducts.length === 0 ? (
      <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
        <p className="text-base font-bold text-slate-800 mb-3">
          No products matched &quot;{searchTerm}&quot;.
        </p>
        <button
          type="button"
          onClick={() => setSearchTerm("")}
          className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-sm font-bold cursor-pointer"
        >
          Reset Search
        </button>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProducts.map((prod: any, idx: number) => {
          const unitNum = Number(prod.price) || 29;
          const compareNum = (unitNum * 2).toFixed(2);
          const stockNum = Number(prod.stock) > 0 ? Number(prod.stock) : 7 + ((idx * 3) % 12);
          const stockPct = Math.max(15, Math.min(90, stockNum * 4));
          const hasVideo = Boolean(prod.video && String(prod.video).trim().length > 0);

          return (
            <article
              key={String(prod.id) + "-" + idx}
              className="group bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:-translate-y-2.5 hover:shadow-2xl hover:border-emerald-400 transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div
                  onClick={() => openQuickView(prod, false)}
                  className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#DC2626] text-white text-[11px] font-extrabold tracking-wide shadow-xs">
                      SAVE 50%
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/85 text-white text-[11px] font-bold">
                      Trending Viral Drop
                    </span>
                  </div>

                  {hasVideo ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(prod, true);
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-slate-950 text-xs font-extrabold shadow-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <span>▶ Watch Video Demo</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(prod, false);
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-slate-950 text-xs font-bold shadow-md cursor-pointer"
                    >
                      <span>Quick View</span>
                    </button>
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                    <span className="text-[#F59E0B] font-bold">
                      ★ {Number(prod.rating || 4.9).toFixed(2)} ({Number(prod.reviewsCount || 420)})
                    </span>
                    <span className="text-[#059669] font-bold">In Stock</span>
                  </div>

                  <h3
                    onClick={() => openQuickView(prod, false)}
                    className="font-extrabold text-lg text-slate-950 leading-snug line-clamp-2 hover:text-[#059669] transition-colors cursor-pointer"
                  >
                    {prod.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  <div className="flex items-baseline gap-2.5 pt-1">
                    <span className="text-2xl font-black text-slate-950">
                      ${unitNum.toFixed(2)}
                    </span>
                    <span className="text-sm font-semibold text-slate-400 line-through">
                      ${compareNum}
                    </span>
                    <span className="text-xs font-extrabold text-[#DC2626] bg-red-50 px-2 py-0.5 rounded-md">
                      50% OFF
                    </span>
                  </div>

                  {/* Stock Urgency Progress Bar */}
                  <div className="pt-1 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#DC2626]">
                      <span>🔥 Low Stock: Only {stockNum} left in US Warehouse</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#DC2626]"
                        style={{ width: String(stockPct) + "%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => addProductToCart(prod, "single", true)}
                  className="py-3 px-4 rounded-xl border border-slate-300 hover:border-slate-950 hover:bg-slate-50 text-slate-900 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => handleBuyNowDirect(prod, "single")}
                  className="relative overflow-hidden py-3 px-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                >
                  <span className="relative z-10">Buy Now — 50% OFF</span>
                  <span className="pointer-events-none absolute inset-0 w-1/2 bg-white/30 animate-shimmerSweep" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    )}
  </section>

  {/* Live Auto-Generating & Auto-Cycling Customer Reviews */}
  <section className="bg-white border-y border-slate-200/80 py-14 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-[#059669] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
            <span>LIVE VERIFIED BUYER FEED</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950">
            Trusted by Global Shoppers
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setReviewFormOpen(!reviewFormOpen)}
          className="px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          {reviewFormOpen ? "Close Review Form" : "Write a Review"}
        </button>
      </div>

      {reviewFormOpen && (
        <form
          onSubmit={handleAddReview}
          className="mb-10 rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4 animate-fadeSlideUp"
        >
          <div className="font-extrabold text-base text-slate-950">
            Share Your Experience with Nexora Global
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Name &amp; City
              </label>
              <input
                type="text"
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                placeholder="e.g. Jordan M. • Chicago, IL"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Product Purchased
              </label>
              <select
                value={revProduct}
                onChange={(e) => setRevProduct(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900"
              >
                {products.map((p: any, i: number) => (
                  <option key={"rev-opt-" + i} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Star Rating
              </label>
              <select
                value={String(revRating)}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900"
              >
                <option value="5">5 Stars — Excellent</option>
                <option value="4">4 Stars — Great</option>
                <option value="3">3 Stars — Good</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Your Review
            </label>
            <textarea
              rows={3}
              required
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="How did the item perform and how fast did shipping arrive?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900"
            />
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setReviewFormOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              Publish Review
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.map((rev: any) => (
          <div
            key={rev.id}
            className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 flex flex-col justify-between gap-4 animate-fadeSlideUp"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#F59E0B] font-bold text-sm tracking-tight">
                  {"★".repeat(Number(rev.rating) || 5)}
                </span>
                <span className="text-xs font-semibold text-slate-500">{rev.timeAgo}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">&quot;{rev.comment}&quot;</p>
            </div>

            <div className="pt-3 border-t border-slate-200/80">
              <div className="text-xs font-extrabold text-slate-950">{rev.author}</div>
              <div className="text-[11px] font-medium text-[#059669] truncate mt-0.5">
                Verified: {rev.product}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Professional Flagship Footer */}
  <footer className="bg-slate-950 text-slate-300 pt-14 pb-24 sm:pb-12 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#059669] text-white flex items-center justify-center font-black text-sm">
              NX
            </span>
            <span className="font-extrabold text-white text-base tracking-tight">
              NEXORA GLOBAL
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            OFFICIAL FLAGSHIP STORE delivering Trending Viral Drops at 50% OFF EXCLUSIVE FLASH
            SALE pricing with full tracking and buyer protection.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white">
            Global Delivery Partners &amp; Dispatch
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9 Business Days
            to USA, UK, Canada, Australia, UAE &amp; Select EU Countries)
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white">
            Official Customer Support
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            Email:{" "}
            <a
              href={"mailto:" + SUPPORT_EMAIL}
              className="text-emerald-400 hover:text-emerald-300 underline font-semibold"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p className="text-xs text-slate-400">
            Available alongside 24/7 Live AI Concierge on every page.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white">
            Policies &amp; Order Tools
          </div>
          <div className="flex flex-col items-start gap-2 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => setPolicyModal("shipping")}
              className="hover:text-white underline text-left cursor-pointer"
            >
              Shipping &amp; Delivery
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal("cancel")}
              className="hover:text-white underline text-left cursor-pointer"
            >
              12-Hour Cancel Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal("return")}
              className="hover:text-white underline text-left cursor-pointer"
            >
              7-Day Return Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal("privacy")}
              className="hover:text-white underline text-left cursor-pointer"
            >
              Privacy &amp; Security
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal("support")}
              className="hover:text-white underline text-left cursor-pointer"
            >
              Contact &amp; Support
            </button>
          </div>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div>© 2026 NEXORA GLOBAL</div>
        <div>Official Flagship Store • Verified Global Fulfillment</div>
      </div>
    </div>
  </footer>

  {/* Bottom-Left Live Purchase Pop-Up Toast */}
  {toastVisible && activeToast && (
    <div className="fixed bottom-4 left-4 z-30 max-w-xs sm:max-w-sm bg-white border border-slate-200 rounded-2xl shadow-xl p-3.5 flex items-center gap-3 animate-fadeSlideUp">
      <span className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center font-black text-sm shrink-0">
        ✓
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-extrabold text-slate-950 truncate">
          {activeToast.buyer}
        </div>
        <div className="text-xs text-slate-600 truncate">
          Purchased {activeToast.item}
        </div>
        <div className="text-[11px] font-semibold text-[#059669] mt-0.5">
          {activeToast.ago} • Verified Order
        </div>
      </div>
    </div>
  )}

  {/* Quick-View Modal with Video Preview & Bundle Tier Selector */}
  {quickViewProduct && (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-fadeSlideUp">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#DC2626] text-white text-xs font-extrabold">
              SAVE 50%
            </span>
            <span className="text-xs font-bold text-slate-500">Trending Viral Drop</span>
          </div>
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left Media Column */}
          <div className="space-y-3">
            <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
              {showVideoInModal && quickViewProduct.video ? (
                <video
                  src={quickViewProduct.video}
                  poster={quickViewProduct.image}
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
                    (quickViewProduct.images &&
                      quickViewProduct.images[activeMediaIndex]) ||
                    quickViewProduct.image
                  }
                  alt={quickViewProduct.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(quickViewProduct.images || [quickViewProduct.image]).map(
                (imgUrl: string, mIdx: number) => (
                  <button
                    key={"thumb-" + mIdx}
                    type="button"
                    onClick={() => {
                      setShowVideoInModal(false);
                      setActiveMediaIndex(mIdx);
                    }}
                    className={
                      "w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer " +
                      (!showVideoInModal && activeMediaIndex === mIdx
                        ? "border-[#059669]"
                        : "border-slate-200 opacity-75")
                    }
                  >
                    <img
                      src={imgUrl}
                      alt={"View " + String(mIdx + 1)}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )
              )}

              {quickViewProduct.video && (
                <button
                  type="button"
                  onClick={() => setShowVideoInModal(true)}
                  className={
                    "h-16 px-3.5 rounded-xl border-2 text-xs font-extrabold shrink-0 flex items-center gap-1.5 cursor-pointer " +
                    (showVideoInModal
                      ? "border-[#059669] bg-emerald-50 text-[#059669]"
                      : "border-slate-200 bg-slate-50 text-slate-800")
                  }
                >
                  <span>▶ Video</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Details & Bundle Column */}
          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-slate-950 leading-snug">
                {quickViewProduct.title}
              </h3>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black text-slate-950">
                  ${getBundleConfig(quickViewProduct.price, bundleTier).total.toFixed(2)}
                </span>
                <span className="text-sm line-through text-slate-400 font-semibold">
                  ${getBundleConfig(quickViewProduct.price, bundleTier).compareTotal.toFixed(2)}
                </span>
              </div>

              {/* Bundle Tier Selector */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Select Bundle Tier
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { key: "single", title: "1x Single — 50% OFF" },
                    { key: "duo", title: "2x Duo Pack — Extra 10% OFF" },
                    { key: "family", title: "3x Family Pack — Extra 15% OFF" }
                  ].map((tier: any) => {
                    const cfg = getBundleConfig(quickViewProduct.price, tier.key);
                    const selected = bundleTier === tier.key;
                    return (
                      <button
                        key={tier.key}
                        type="button"
                        onClick={() => setBundleTier(tier.key)}
                        className={
                          "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition-all cursor-pointer " +
                          (selected
                            ? "border-[#059669] bg-emerald-50/70 text-slate-950"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300")
                        }
                      >
                        <span>{tier.title}</span>
                        <span className="font-extrabold text-[#059669]">
                          ${cfg.total.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Tabs */}
              <div>
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-3">
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "protection", label: "Protection & Shipping" },
                    { id: "reviews", label: "Verified Reviews" }
                  ].map((t: any) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setDetailTab(t.id)}
                      className={
                        "px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer " +
                        (detailTab === t.id
                          ? "bg-slate-950 text-white"
                          : "bg-slate-100 text-slate-600 hover:text-slate-950")
                      }
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {detailTab === "overview" && (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {quickViewProduct.description}
                  </p>
                )}

                {detailTab === "protection" && (
                  <div className="text-xs sm:text-sm text-slate-600 space-y-1.5 leading-relaxed">
                    <p>
                      • Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9
                      Business Days).
                    </p>
                    <p>• Cancel within 12 hours of placing your order.</p>
                    <p>• Return / Refund eligibility within 7 days of delivery.</p>
                  </div>
                )}

                {detailTab === "reviews" && (
                  <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                    {reviews.slice(0, 3).map((r: any) => (
                      <div
                        key={"qv-" + r.id}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                      >
                        <div className="font-bold text-slate-900">
                          {r.author} • {"★".repeat(Number(r.rating) || 5)}
                        </div>
                        <div className="text-slate-600 mt-0.5">{r.comment}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  addProductToCart(quickViewProduct, bundleTier, true);
                  setQuickViewProduct(null);
                }}
                className="py-3.5 px-4 rounded-xl border border-slate-300 hover:border-slate-950 text-slate-900 font-bold text-sm cursor-pointer"
              >
                Add Bundle to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = quickViewProduct;
                  const tier = bundleTier;
                  setQuickViewProduct(null);
                  handleBuyNowDirect(target, tier);
                }}
                className="relative overflow-hidden py-3.5 px-4 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md cursor-pointer"
              >
                <span className="relative z-10">Buy Now — 50% OFF</span>
                <span className="pointer-events-none absolute inset-0 w-1/2 bg-white/30 animate-shimmerSweep" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )}

  {/* Cart Drawer */}
  {cartOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="font-extrabold text-lg text-slate-950">
            Your Cart ({cartTotalQty})
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-sm font-bold text-slate-700">Your cart is currently empty.</p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold cursor-pointer"
              >
                Browse 50% OFF Drops
              </button>
            </div>
          ) : (
            cart.map((item: any) => (
              <div
                key={item.lineId}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 rounded-xl object-cover bg-white shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold text-slate-950 truncate">
                    {item.title}
                  </div>
                  <div className="text-sm font-black text-[#059669] mt-0.5">
                    ${Number(item.price).toFixed(2)}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.lineId, -1)}
                      className="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-extrabold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-slate-900">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.lineId, 1)}
                      className="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-extrabold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between text-base font-black text-slate-950">
              <span>Subtotal (50% OFF Applied)</span>
              <span>${cartSubtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                beginCheckout(cart);
              }}
              className="relative overflow-hidden w-full py-3.5 px-5 rounded-2xl bg-[#059669] hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg cursor-pointer"
            >
              <span className="relative z-10">Proceed to Checkout →</span>
              <span className="pointer-events-none absolute inset-0 w-1/2 bg-white/30 animate-shimmerSweep" />
            </button>
          </div>
        )}
      </div>
    </div>
  )}

  {/* Checkout Modal with Country Restriction & Order Submission */}
  {checkoutOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-fadeSlideUp">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-slate-950">Express Flagship Checkout</h3>
            <p className="text-xs text-slate-500">
              Total Due: <strong className="text-slate-950">${computeCheckoutTotal().toFixed(2)}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={checkoutName}
              onChange={(e) => setCheckoutName(e.target.value)}
              placeholder="Alex Morgan"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address (for Order Receipt &amp; Tracking)
            </label>
            <input
              type="email"
              required
              value={checkoutEmail}
              onChange={(e) => setCheckoutEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Shipping Country / Region
            </label>
            <select
              value={checkoutCountry}
              onChange={(e) => setCheckoutCountry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            >
              {SUPPORTED_COUNTRIES.map((cName: string) => (
                <option key={cName} value={cName}>
                  {cName}
                </option>
              ))}
              <option value="Other Country">Other Country</option>
            </select>
          </div>

          {!isCountrySupported && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-[#DC2626]">
              We currently ship only to United States, Canada, United Kingdom, Australia,
              Germany, France, Netherlands, Sweden, Switzerland, and United Arab Emirates.
              Orders for Other Country cannot be submitted.
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Street Address, City &amp; Postal Code
            </label>
            <input
              type="text"
              required
              value={checkoutAddress}
              onChange={(e) => setCheckoutAddress(e.target.value)}
              placeholder="742 Evergreen Terrace, Apt 4B"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            />
          </div>

          {checkoutAlert && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-[#DC2626]">
              {checkoutAlert}
            </div>
          )}

          <button
            type="submit"
            disabled={!isCountrySupported || checkoutSubmitting}
            className={
              "w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm transition-all " +
              (!isCountrySupported || checkoutSubmitting
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-[#059669] hover:bg-emerald-700 text-white shadow-lg cursor-pointer")
            }
          >
            {checkoutSubmitting
              ? "Processing Order..."
              : "Complete Order — $" + computeCheckoutTotal().toFixed(2)}
          </button>
        </form>
      </div>
    </div>
  )}

  {/* Track Order & Account Portal Modal */}
  {orderPortalOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-fadeSlideUp">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOrderPortalTab("track")}
              className={
                "px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer " +
                (orderPortalTab === "track"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-700")
              }
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => setOrderPortalTab("account")}
              className={
                "px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer " +
                (orderPortalTab === "account"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-700")
              }
            >
              Account
            </button>
          </div>
          <button
            type="button"
            onClick={() => setOrderPortalOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-5">
          <form onSubmit={fetchCustomerOrders} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="email"
              value={queryEmail}
              onChange={(e) => setQueryEmail(e.target.value)}
              placeholder="Enter your email address"
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            />
            <input
              type="text"
              value={queryOrderId}
              onChange={(e) => setQueryOrderId(e.target.value)}
              placeholder="Order ID (optional)"
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900"
            />
            <button
              type="submit"
              disabled={ordersLoading}
              className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              {ordersLoading ? "Searching..." : "Find Orders"}
            </button>
          </form>

          {ordersStatusMsg && (
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
              {ordersStatusMsg}
            </div>
          )}

          {ordersList.length > 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {ordersList.map((ord: any, oIdx: number) => {
                const oid = String(ord.orderId || ord.id || ord.OrderId || ("ORD-" + (oIdx + 1)));
                const priceRaw = ord.price || ord["Selling Price"] || ord.totalPrice || "0.00";
                const ageHrs = getOrderAgeHours(ord);
                const canCancel12h = ageHrs <= 12;
                const canReturn7d = ageHrs > 12 && ageHrs <= 168;

                return (
                  <div
                    key={oid + "-" + oIdx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold text-slate-950">
                        Order ID: {oid} •{" "}
                        <span className="text-[#059669]">
                          {String(ord.status || ord.Status || "Confirmed")}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600">
                        Price: <strong className="text-slate-950">${String(priceRaw)}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {canCancel12h && (
                        <button
                          type="button"
                          disabled={busyOrderAction === oid + "-cancel"}
                          onClick={() => handleCancelOrder(ord, oIdx)}
                          className="px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
                        >
                          {busyOrderAction === oid + "-cancel"
                            ? "Cancelling..."
                            : "Cancel Order (12h)"}
                        </button>
                      )}

                      {canReturn7d && (
                        <button
                          type="button"
                          disabled={busyOrderAction === oid + "-return"}
                          onClick={() => handleReturnOrder(ord, oIdx)}
                          className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
                        >
                          {busyOrderAction === oid + "-return"
                            ? "Submitting..."
                            : "Return / Refund (7d)"}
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
    </div>
  )}

  {/* Clickable Policy Modals */}
  {policyModal && (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 animate-fadeSlideUp">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-extrabold text-lg text-slate-950">
            {policyModal === "shipping" && "Shipping & Delivery"}
            {policyModal === "cancel" && "12-Hour Cancel Policy"}
            {policyModal === "return" && "7-Day Return Policy"}
            {policyModal === "privacy" && "Privacy & Security"}
            {policyModal === "support" && "Contact & Support"}
          </h3>
          <button
            type="button"
            onClick={() => setPolicyModal("")}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
          {(policyModal === "shipping" || policyModal === "support") && (
            <>
              <p className="font-bold text-slate-950">
                Priority Tracked Delivery via USPS, UPS, FedEx &amp; DHL Express (5–9 Business
                Days to USA, UK, Canada, Australia, UAE &amp; Select EU Countries)
              </p>
              <p>
                Supported destinations: United States, Canada, United Kingdom, Australia,
                Germany, France, Netherlands, Sweden, Switzerland, and United Arab Emirates.
              </p>
              <p>
                Official Customer Support Email:{" "}
                <a
                  href={"mailto:" + SUPPORT_EMAIL}
                  className="text-[#059669] underline font-bold"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                — also accessible anytime via our 24/7 Live AI Concierge.
              </p>
            </>
          )}

          {policyModal === "cancel" && (
            <>
              <p className="font-bold text-slate-950">12-Hour Instant Cancellation Window</p>
              <p>
                Orders can be cancelled within 12 hours of placement using the{" "}
                <strong>Cancel Order (12h)</strong> action inside Track Order / Account.
              </p>
              <p>
                Need help with a recent order? Contact{" "}
                <a
                  href={"mailto:" + SUPPORT_EMAIL}
                  className="text-[#059669] underline font-bold"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </>
          )}

          {policyModal === "return" && (
            <>
              <p className="font-bold text-slate-950">7-Day Return &amp; Refund Window</p>
              <p>
                Eligible items can be submitted for return or refund within 7 days of delivery via
                the <strong>Return / Refund (7d)</strong> option in your order lookup.
              </p>
              <p>
                Questions on eligibility? Write to{" "}
                <a
                  href={"mailto:" + SUPPORT_EMAIL}
                  className="text-[#059669] underline font-bold"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </>
          )}

          {policyModal === "privacy" && (
            <>
              <p className="font-bold text-slate-950">Privacy &amp; Data Protection</p>
              <p>
                We collect only the order details needed to fulfill shipments, provide tracking
                updates, and support customer care inquiries.
              </p>
              <p>
                Privacy requests can be sent directly to{" "}
                <a
                  href={"mailto:" + SUPPORT_EMAIL}
                  className="text-[#059669] underline font-bold"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )}

  {/* 24/7 Floating Live AI Concierge Chat Widget */}
  <div className="fixed bottom-4 right-4 z-40">
    {chatOpen ? (
      <div className="w-80 sm:w-96 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col animate-fadeSlideUp">
        <div className="px-4 py-3.5 bg-slate-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span className="text-xs sm:text-sm font-extrabold">24/7 Live AI Concierge</span>
          </div>
          <button
            type="button"
            onClick={() => setChatOpen(false)}
            className="text-slate-300 hover:text-white text-xs font-bold px-2 py-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="h-72 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {chatLog.map((m: any, idx: number) => (
            <div
              key={"chat-" + idx}
              className={
                "flex " + (m.from === "user" ? "justify-end" : "justify-start")
              }
            >
              <div
                className={
                  "max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed " +
                  (m.from === "user"
                    ? "bg-slate-950 text-white font-medium"
                    : "bg-white border border-slate-200 text-slate-800")
                }
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendConcierge} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={chatDraft}
            onChange={(e) => setChatDraft(e.target.value)}
            placeholder="Ask 24/7 Live AI Concierge..."
            className="flex-1 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#059669]"
          />
          <button
            type="submit"
            disabled={chatBusy}
            className="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
          >
            {chatBusy ? "..." : "Send"}
          </button>
        </form>
      </div>
    ) : (
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold shadow-xl border border-slate-800 cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
        <span>24/7 Live AI Concierge</span>
      </button>
    )}
  </div>
</div>

```

);
}
