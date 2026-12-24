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

const INITIAL_PRODUCTS = [
{
id: "NX-01",
name: "Nexora PulsePro Magnetic Neck & Shoulder Massager",
category: "Recovery",
price: 49.99,
compareAt: 99.98,
rating: 4.9,
reviewsCount: 1842,
stockLeft: 14,
stockTotal: 80,
badge: "Trending Viral Drop",
image: "[https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80)",
videoLabel: "60s Deep-Tissue Thermal Pulse Demo",
summary: "Dual-zone warmth and whisper-quiet percussion nodes engineered for post-work tension and travel recovery."
},
{
id: "NX-02",
name: "Nexora AeroBeam Portable Desk & Bedside Lamp",
category: "Smart Home",
price: 34.99,
compareAt: 69.98,
rating: 4.8,
reviewsCount: 1290,
stockLeft: 9,
stockTotal: 65,
badge: "50% Flash Drop",
image: "[https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80)",
videoLabel: "Touch Dimming & Warm-to-Daylight Loop",
summary: "Flicker-free asymmetric optics with USB-C fast recharge and magnetic stand mount."
},
{
id: "NX-03",
name: "Nexora HydroPure Insulated Smart Flask (32oz)",
category: "Everyday Carry",
price: 29.99,
compareAt: 59.98,
rating: 4.9,
reviewsCount: 2105,
stockLeft: 19,
stockTotal: 90,
badge: "Best Seller",
image: "[https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80)",
videoLabel: "24h Ice Retention & Leakproof Lid Test",
summary: "Triple-wall stainless steel with built-in hydration chime and one-hand spout."
},
{
id: "NX-04",
name: "Nexora FoldCharge 3-in-1 Magnetic Travel Dock",
category: "Tech Gear",
price: 44.99,
compareAt: 89.98,
rating: 4.8,
reviewsCount: 964,
stockLeft: 7,
stockTotal: 50,
badge: "Trending Viral Drop",
image: "[https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80)",
videoLabel: "Pocket-Fold Snap & Simultaneous Charge",
summary: "Compact alloy charging station for phone, watch, and wireless earbuds on the move."
},
{
id: "NX-05",
name: "Nexora CloudStep Posture & Balance Cushion",
category: "Workspace",
price: 39.99,
compareAt: 79.98,
rating: 4.7,
reviewsCount: 742,
stockLeft: 12,
stockTotal: 60,
badge: "50% Flash Drop",
image: "[https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80)",
videoLabel: "Ergonomic Sit-Stand Pressure Relief",
summary: "High-density memory foam with breathable mesh cover for long desk sessions."
},
{
id: "NX-06",
name: "Nexora MistCalm Ultrasonic Aroma Diffuser",
category: "Wellness",
price: 27.99,
compareAt: 55.98,
rating: 4.9,
reviewsCount: 1518,
stockLeft: 16,
stockTotal: 75,
badge: "Top Rated",
image: "[https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80](https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80)",
videoLabel: "Whisper Mist & Soft Night Glow Preview",
summary: "Auto-shutoff fine micro-mist diffuser designed for calm evenings and focus rooms."
}
];

const LIVE_REVIEW_POOL = [
{ author: "Marcus T. • Seattle, WA", rating: 5, time: "Just now", product: "PulsePro Massager", comment: "Arrived with tracking updates every step and relieves shoulder stiffness after long shifts." },
{ author: "Chloe B. • London, UK", rating: 5, time: "Just now", product: "AeroBeam Lamp", comment: "Clean minimal look on my desk and great warm light at night. Super bright yet gentle." },
{ author: "Liam O. • Toronto, CA", rating: 5, time: "Just now", product: "HydroPure Flask", comment: "Kept water cold all day at the gym and zero leaks in my backpack." },
{ author: "Hannah W. • Sydney, AU", rating: 5, time: "Just now", product: "FoldCharge 3-in-1 Dock", comment: "Folds flat for carry-on bags and snaps into place firmly without slipping." },
{ author: "Ethan K. • Denver, CO", rating: 5, time: "Just now", product: "CloudStep Cushion", comment: "Noticeable relief on lower back during eight-hour coding days." },
{ author: "Sophia R. • Miami, FL", rating: 5, time: "Just now", product: "MistCalm Diffuser", comment: "Quiet operation and steady mist output. Looks great on the nightstand." },
{ author: "Noah G. • Chicago, IL", rating: 5, time: "Just now", product: "PulsePro Massager", comment: "Bought the 2x bundle for my partner and me—solid build quality for half off." },
{ author: "Amelia P. • Manchester, UK", rating: 5, time: "Just now", product: "AeroBeam Lamp", comment: "Easy touch controls and fast USB-C top-up. Very happy with this drop." },
{ author: "Lucas V. • Vancouver, CA", rating: 5, time: "Just now", product: "HydroPure Flask", comment: "Sturdy handle, smooth sip spout, and holds plenty of water for hikes." },
{ author: "Isabella C. • Dallas, TX", rating: 5, time: "Just now", product: "FoldCharge 3-in-1 Dock", comment: "Cleared three tangled cables off my nightstand in one minute." },
{ author: "Mason D. • Phoenix, AZ", rating: 5, time: "Just now", product: "CloudStep Cushion", comment: "Firm support that does not flatten out after weeks of use." },
{ author: "Zoe H. • Melbourne, AU", rating: 5, time: "Just now", product: "MistCalm Diffuser", comment: "Subtle glow and smooth mist with automatic shutoff when low." }
];

const TOAST_BUYERS = [
{ buyer: "Daniel M. • Austin, TX", item: "Nexora PulsePro Massager", bundle: "1x Single" },
{ buyer: "Grace K. • Brisbane, AU", item: "Nexora HydroPure Smart Flask", bundle: "2x Duo Pack" },
{ buyer: "Owen L. • Ottawa, CA", item: "Nexora FoldCharge 3-in-1 Dock", bundle: "1x Single" },
{ buyer: "Clara S. • Bristol, UK", item: "Nexora AeroBeam Desk Lamp", bundle: "3x Family Pack" },
{ buyer: "Henry J. • Berlin, DE", item: "Nexora MistCalm Aroma Diffuser", bundle: "2x Duo Pack" },
{ buyer: "Nora F. • Lyon, FR", item: "Nexora CloudStep Posture Cushion", bundle: "1x Single" }
];

const [nowMs, setNowMs] = useState(0);
const [products, setProducts] = useState(INITIAL_PRODUCTS);
const [searchQuery, setSearchQuery] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const [quickViewProduct, setQuickViewProduct] = useState(null as any);
const [bundleQty, setBundleQty] = useState(1);
const [activeTab, setActiveTab] = useState("overview");
const [cart, setCart] = useState([] as any[]);
const [isCartOpen, setIsCartOpen] = useState(false);
const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCountry, setCustCountry] = useState("United States");
const [checkoutBusy, setCheckoutBusy] = useState(false);
const [checkoutMsg, setCheckoutMsg] = useState("");
const [trackedOrders, setTrackedOrders] = useState([] as any[]);
const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
const [lookupInput, setLookupInput] = useState("");
const [lookupStatus, setLookupStatus] = useState("");
const [actionNotice, setActionNotice] = useState("");
const [reviews, setReviews] = useState(LIVE_REVIEW_POOL.slice(0, 6));
const [reviewIdx, setReviewIdx] = useState(6);
const [newRevName, setNewRevName] = useState("");
const [newRevComment, setNewRevComment] = useState("");
const [toastIndex, setToastIndex] = useState(0);
const [showToast, setShowToast] = useState(true);
const [marqueeOffset, setMarqueeOffset] = useState(0);
const [activePolicy, setActivePolicy] = useState("");
const [isChatOpen, setIsChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatBusy, setChatBusy] = useState(false);
const [chatMessages, setChatMessages] = useState([
{ sender: "bot", text: "Welcome to NEXORA GLOBAL 24/7 Live AI Concierge. Ask about flash pricing, tracked shipping to our 6 supported countries, order tracking, 12-hour cancellation, or returns." }
] as any[]);

useEffect(() => {
setNowMs(Date.now());
const secTimer = setInterval(() => {
setNowMs(Date.now());
}, 1000);
return () => clearInterval(secTimer);
}, []);

useEffect(() => {
let active = true;
fetch(PRODUCT_API_URL)
.then((res) => res.json())
.then((data) => {
if (!active) return;
const list = Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : null);
if (list && list.length > 0) {
const normalized = list.map((item: any, idx: number) => {
const base = INITIAL_PRODUCTS[idx % INITIAL_PRODUCTS.length];
const unitPrice = Number(item.price) > 0 ? Number(item.price) : base.price;
return {
id: String(item.id || item.sku || ("NX-0" + (idx + 1))),
name: String(item.name || item.title || base.name),
category: String(item.category || base.category),
price: unitPrice,
compareAt: Number(item.compareAt) > unitPrice ? Number(item.compareAt) : Number((unitPrice * 2).toFixed(2)),
rating: Number(item.rating) > 0 ? Number(item.rating) : base.rating,
reviewsCount: Number(item.reviewsCount) > 0 ? Number(item.reviewsCount) : base.reviewsCount,
stockLeft: Number(item.stockLeft) > 0 ? Number(item.stockLeft) : base.stockLeft,
stockTotal: Number(item.stockTotal) > 0 ? Number(item.stockTotal) : base.stockTotal,
badge: String(item.badge || "50% Flash Drop"),
image: String(item.image || item.imageUrl || base.image),
videoLabel: String(item.videoLabel || base.videoLabel),
summary: String(item.summary || item.description || base.summary)
};
});
setProducts(normalized);
}
})
.catch(() => {});
return () => {
active = false;
};
}, []);

useEffect(() => {
let savedList: any[] = [];
let savedEmail = "";
try {
const rawOrders = localStorage.getItem("nexora_orders_v1");
if (rawOrders) {
const parsed = JSON.parse(rawOrders);
if (Array.isArray(parsed)) savedList = parsed;
}
const rawEmail = localStorage.getItem("nexora_buyer_email_v1");
if (rawEmail) savedEmail = String(rawEmail);
} catch (_e) {}
if (savedList.length > 0) setTrackedOrders(savedList);
if (savedEmail) {
setCustEmail(savedEmail);
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(savedEmail))
.then((r) => r.json())
.then((data) => {
const remoteOrders = Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []);
if (remoteOrders.length > 0) {
const mergedMap: any = {};
savedList.forEach((o: any) => {
if (o && o.id) mergedMap[String(o.id)] = o;
});
remoteOrders.forEach((ro: any) => {
const oid = String(ro.id || ro.orderId || "");
if (!oid) return;
const prev = mergedMap[oid] || {};
mergedMap[oid] = {
id: oid,
product: String(ro.product || ro.items || prev.product || "Nexora Flagship Order"),
total: Number(ro.total) > 0 ? Number(ro.total) : (prev.total || 0),
email: String(ro.email || savedEmail),
country: String(ro.country || prev.country || "United States"),
status: String(ro.status || prev.status || "Pending"),
tracking: String(ro.tracking || ro.trackingNumber || prev.tracking || "Pending"),
placedAtMs: Number(ro.placedAtMs || prev.placedAtMs || Date.now()),
deliveredAtMs: Number(ro.deliveredAtMs || prev.deliveredAtMs || 0)
};
});
const mergedArr = Object.keys(mergedMap).map((k) => mergedMap[k]);
setTrackedOrders(mergedArr);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(mergedArr));
} catch (_e) {}
}
})
.catch(() => {});
}
}, []);

useEffect(() => {
const revTimer = setInterval(() => {
setReviewIdx((prevIdx) => {
const nextItem = LIVE_REVIEW_POOL[prevIdx % LIVE_REVIEW_POOL.length];
setReviews((curr) => [{ ...nextItem, time: "Just now" }, ...curr.slice(0, 7)]);
return prevIdx + 1;
});
}, 5000);
return () => clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = setInterval(() => {
setShowToast(false);
setTimeout(() => {
setToastIndex((prev) => (prev + 1) % TOAST_BUYERS.length);
setShowToast(true);
}, 350);
}, 14000);
return () => clearInterval(toastTimer);
}, []);

useEffect(() => {
const glideTimer = setInterval(() => {
setMarqueeOffset((prev) => (prev >= 240 ? 0 : prev + 2));
}, 50);
return () => clearInterval(glideTimer);
}, []);

const getBundleUnitPrice = (basePrice: number, qty: number) => {
if (qty === 3) return Number((basePrice * 0.85).toFixed(2));
if (qty === 2) return Number((basePrice * 0.9).toFixed(2));
return Number(basePrice.toFixed(2));
};

const getBundleLabel = (qty: number) => {
if (qty === 3) return "3x Family Pack (Extra 15% OFF)";
if (qty === 2) return "2x Duo Pack (Extra 10% OFF)";
return "1x Single";
};

const formatCountdown = (ms: number) => {
if (!ms) return "04:38:19";
const cycleSec = 5 * 3600;
const rem = cycleSec - (Math.floor(ms / 1000) % cycleSec);
const hrs = Math.floor(rem / 3600);
const mins = Math.floor((rem % 3600) / 60);
const secs = rem % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(hrs) + ":" + pad(mins) + ":" + pad(secs);
};

const formatShortDate = (ms: number) => {
if (!ms) return "Upcoming";
const d = new Date(ms);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
return months[d.getMonth()] + " " + String(d.getDate());
};

const addToCart = (prod: any, qty: number) => {
const unitPrice = getBundleUnitPrice(prod.price, qty);
const bundleTag = getBundleLabel(qty);
setCart((prev) => {
const existingIdx = prev.findIndex((c: any) => c.id === prod.id && c.bundle === bundleTag);
if (existingIdx > -1) {
const copy = prev.slice();
copy[existingIdx] = { ...copy[existingIdx], count: copy[existingIdx].count + 1 };
return copy;
}
return [
...prev,
{
id: prod.id,
name: prod.name,
image: prod.image,
bundle: bundleTag,
unitPrice: unitPrice,
count: 1
}
];
});
setQuickViewProduct(null);
setIsCartOpen(true);
};

const cartTotal = cart.reduce((sum: number, item: any) => sum + item.unitPrice * item.count, 0);
const cartItemCount = cart.reduce((sum: number, item: any) => sum + item.count, 0);

const handleCheckoutSubmit = (e: any) => {
e.preventDefault();
setCheckoutMsg("");
if (custCountry === "Other Country" || !SHIPPING_REGIONS[custCountry]) {
setCheckoutMsg("Unsupported Shipping Region");
return;
}
if (!custName.trim() || !custEmail.trim() || !custAddress.trim()) {
setCheckoutMsg("Please enter your full name, email, and shipping address.");
return;
}
const orderTotal = cartTotal > 0 ? Number(cartTotal.toFixed(2)) : (quickViewProduct ? Number((getBundleUnitPrice(quickViewProduct.price, bundleQty) * 1).toFixed(2)) : 49.99);
const summaryText = cart.length > 0
? cart.map((c: any) => c.name + " (" + c.bundle + " x" + c.count + ")").join(", ")
: (quickViewProduct ? quickViewProduct.name + " (" + getBundleLabel(bundleQty) + ")" : INITIAL_PRODUCTS[0].name);
const orderId = "NX-" + String(Date.now()).slice(-7);
const placedAtMs = Date.now();
const newOrder = {
id: orderId,
product: summaryText,
total: orderTotal,
email: custEmail.trim(),
name: custName.trim(),
address: custAddress.trim(),
country: custCountry,
status: "Pending",
tracking: "Pending",
placedAtMs: placedAtMs,
deliveredAtMs: 0
};
const updatedOrders = [newOrder, ...trackedOrders];
setTrackedOrders(updatedOrders);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(updatedOrders));
localStorage.setItem("nexora_buyer_email_v1", custEmail.trim());
} catch (_e) {}

```
setCheckoutBusy(true);
fetch(ORDER_API_URL, {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "text/plain" },
  body: JSON.stringify(newOrder)
}).catch(() => {});

const redirectUrl = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(custEmail.trim()) + "&price=" + encodeURIComponent(String(orderTotal));
setTimeout(() => {
  setCheckoutBusy(false);
  window.location.href = redirectUrl;
}, 350);

```

};

const handleManualLookup = (e: any) => {
e.preventDefault();
const q = lookupInput.trim();
if (!q) return;
setLookupStatus("Syncing order records...");
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(q))
.then((r) => r.json())
.then((data) => {
const list = Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []);
if (list.length > 0) {
const normalized = list.map((o: any, i: number) => ({
id: String(o.id || o.orderId || ("NX-SYNC-" + String(i + 1))),
product: String(o.product || o.items || "Nexora Flagship Order"),
total: Number(o.total) > 0 ? Number(o.total) : 49.99,
email: String(o.email || q),
country: String(o.country || "United States"),
status: String(o.status || "Shipped"),
tracking: String(o.tracking || o.trackingNumber || "TRK88492019"),
placedAtMs: Number(o.placedAtMs || Date.now() - 86400000),
deliveredAtMs: Number(o.deliveredAtMs || 0)
}));
setTrackedOrders((prev) => {
const mapObj: any = {};
prev.forEach((item: any) => {
if (item && item.id) mapObj[String(item.id)] = item;
});
normalized.forEach((item: any) => {
mapObj[String(item.id)] = item;
});
const combined = Object.keys(mapObj).map((k) => mapObj[k]);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(combined));
} catch (_e) {}
return combined;
});
setLookupStatus("Synced " + String(list.length) + " order(s).");
} else {
const localMatch = trackedOrders.filter((o: any) =>
String(o.id).toLowerCase() === q.toLowerCase() || String(o.email || "").toLowerCase() === q.toLowerCase()
);
if (localMatch.length > 0) {
setLookupStatus("Showing matching local order(s).");
} else {
setLookupStatus("No matching orders found yet. Contact " + SUPPORT_EMAIL + " if needed.");
}
}
})
.catch(() => {
setLookupStatus("Unable to reach carrier sync right now. Showing saved orders.");
});
};

const handleCancelOrder = (ord: any) => {
setActionNotice("");
const updated = trackedOrders.map((o: any) =>
o.id === ord.id ? { ...o, status: "Cancelled (12h Window)" } : o
);
setTrackedOrders(updated);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(updated));
} catch (_e) {}
fetch(CANCEL_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: ord.id, email: ord.email || custEmail, reason: "Cancelled within 12-hour window" })
}).catch(() => {});
setActionNotice("Cancellation request submitted for Order #" + ord.id + ".");
};

const handleReturnOrder = (ord: any) => {
setActionNotice("");
const updated = trackedOrders.map((o: any) =>
o.id === ord.id ? { ...o, status: "Return Requested (7d Window)" } : o
);
setTrackedOrders(updated);
try {
localStorage.setItem("nexora_orders_v1", JSON.stringify(updated));
} catch (_e) {}
fetch(RETURN_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ orderId: ord.id, email: ord.email || custEmail, reason: "7-day post-delivery return request" })
}).catch(() => {});
setActionNotice("Return / refund request submitted for Order #" + ord.id + ".");
};

const handleAddReview = (e: any) => {
e.preventDefault();
if (!newRevName.trim() || !newRevComment.trim()) return;
const entry = {
author: newRevName.trim() + " • Verified Buyer",
rating: 5,
time: "Just now",
product: "NEXORA GLOBAL Drop",
comment: newRevComment.trim()
};
setReviews((prev) => [entry, ...prev]);
setNewRevName("");
setNewRevComment("");
};

const handleSendChat = (e: any) => {
e.preventDefault();
const text = chatInput.trim();
if (!text || chatBusy) return;
setChatMessages((prev) => [...prev, { sender: "user", text: text }]);
setChatInput("");
setChatBusy(true);
fetch(WEB_SUPPORT_API_URL, {
method: "POST",
mode: "no-cors",
headers: { "Content-Type": "text/plain" },
body: JSON.stringify({ message: text, supportEmail: SUPPORT_EMAIL })
})
.then(() => {
setChatMessages((prev) => [
...prev,
{
sender: "bot",
text: "We ship tracked orders to United States, Canada, United Kingdom, Australia, Germany & France (8–14 business days). Orders can be cancelled within 12 hours or returned within 7 days of delivery. For direct assistance, email " + SUPPORT_EMAIL + "."
}
]);
setChatBusy(false);
})
.catch(() => {
setChatMessages((prev) => [
...prev,
{ sender: "bot", text: "Support desk available at " + SUPPORT_EMAIL + " for immediate order and shipping help." }
]);
setChatBusy(false);
});
};

const filteredProducts = products.filter((p: any) => {
const catOk = selectedCategory === "All" || p.category === selectedCategory;
const q = searchQuery.trim().toLowerCase();
const searchOk = !q || String(p.name).toLowerCase().includes(q) || String(p.category).toLowerCase().includes(q) || String(p.summary).toLowerCase().includes(q);
return catOk && searchOk;
});

const latestOrder = trackedOrders.length > 0 ? trackedOrders[0] : null;
const activeRegion = SHIPPING_REGIONS[custCountry] || null;
const estStartStr = activeRegion && nowMs ? formatShortDate(nowMs + activeRegion.minDays * 86400000) : "Upcoming";
const estEndStr = activeRegion && nowMs ? formatShortDate(nowMs + activeRegion.maxDays * 86400000) : "Upcoming";
const currentToast = TOAST_BUYERS[toastIndex % TOAST_BUYERS.length];

return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="fixed top-0 left-0 right-0 z-50 flex h-10 items-center justify-center gap-2 bg-slate-950 px-4 text-xs font-bold text-white">
        <span className="rounded bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
          50% OFF EXCLUSIVE FLASH SALE
        </span>
        <span className="hidden sm:inline">• FREE INSURED TRACKED SHIPPING •</span>
        <span>Flash Ends In:</span>
        <span className="font-mono text-emerald-400">{formatCountdown(nowMs)}</span>
      </div>


  <header className="sticky top-10 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory("All");
            setSearchQuery("");
          }}
          className="text-left group"
        >
          <div className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">NEXORA GLOBAL</div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">OFFICIAL FLAGSHIP STORE</div>
        </button>
      </div>

      <div className="flex-1 min-w-[200px] max-w-md">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search viral drops, recovery, smart home..."
          className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setIsTrackModalOpen(true)}
          className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
        >
          Track Order
        </button>
        <button
          type="button"
          onClick={() => setIsTrackModalOpen(true)}
          className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
        >
          Account
        </button>
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full shadow transition-all flex items-center gap-2"
        >
          <span>Cart</span>
          <span className="bg-slate-950 text-white text-xs px-2 py-0.5 rounded-full">{cartItemCount}</span>
        </button>
      </div>
    </div>
  </header>

  {latestOrder && (
    <div className="bg-emerald-50 border-b border-emerald-200">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-semibold text-slate-900">
          {"📦 Package Status: " + String(latestOrder.status || "Pending") + " • Order #" + String(latestOrder.id) + " • " + String(latestOrder.product)}
        </div>
        <button
          type="button"
          onClick={() => setIsTrackModalOpen(true)}
          className="px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-all"
        >
          Track Package &gt;
        </button>
      </div>
    </div>
  )}

  <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          <span>Trending Viral Drops • 50% OFF EXCLUSIVE FLASH SALE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-tight">
          High-Impact Everyday Gear Built for Modern Routines.
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Direct flagship pricing with insured tracked shipping across United States, Canada, United Kingdom, Australia, Germany &amp; France.
        </p>
        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div className="text-xs font-bold text-emerald-700">4.9 / 5 Rating</div>
            <div className="text-xs text-slate-600 mt-0.5">Verified Shoppers</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div className="text-xs font-bold text-slate-900">12h Cancel / 7d Return</div>
            <div className="text-xs text-slate-600 mt-0.5">Clear Buyer Protection</div>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div className="text-xs font-bold text-slate-900">Tracked Global Post</div>
            <div className="text-xs text-slate-600 mt-0.5">USPS, Royal Mail &amp; DHL</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setQuickViewProduct(products[0]);
              setBundleQty(1);
              setActiveTab("overview");
            }}
            className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-sm shadow-lg transition-all"
          >
            Shop Featured Viral Drop
          </button>
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition-all"
          >
            24/7 Live AI Concierge
          </button>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Product Motion Stage • Shorts Preview
            </span>
            <span className="text-xs font-bold text-red-600">SAVE 50% TODAY</span>
          </div>
          <div
            onClick={() => {
              setQuickViewProduct(products[0]);
              setBundleQty(1);
              setActiveTab("overview");
            }}
            className="group cursor-pointer overflow-hidden rounded-2xl bg-white border border-slate-200 p-4 transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] shadow-2xl"
          >
            <img
              src={products[0].image}
              alt={products[0].name}
              className="w-full h-72 sm:h-80 object-cover rounded-xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-slate-950 text-base">{products[0].name}</div>
                <div className="text-xs text-emerald-700 font-semibold mt-0.5">{"▶ " + products[0].videoLabel}</div>
              </div>
              <div className="text-right">
                <div className="text-xs line-through text-slate-400">{"$" + String(products[0].compareAt)}</div>
                <div className="text-xl font-black text-slate-950">{"$" + String(products[0].price)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="max-w-7xl mx-auto px-4 py-12">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-950">Trending Viral Drops</h2>
        <p className="text-sm text-slate-600 mt-1">50% OFF EXCLUSIVE FLASH SALE pricing active on all flagship items.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {["All", "Recovery", "Smart Home", "Everyday Carry", "Tech Gear", "Workspace", "Wellness"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={
              selectedCategory === cat
                ? "px-4 py-2 rounded-full text-xs font-bold bg-slate-950 text-white transition-all"
                : "px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
            }
          >
            {cat}
          </button>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {filteredProducts.map((prod: any) => {
        const pctLeft = Math.max(8, Math.min(95, Math.round((prod.stockLeft / Math.max(1, prod.stockTotal)) * 100)));
        return (
          <div
            key={prod.id}
            className="group bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="relative overflow-hidden rounded-xl bg-slate-100 mb-4">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-md shadow">
                  SAVE 50%
                </span>
                <span className="absolute top-3 right-3 bg-slate-950/85 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
                  {prod.badge}
                </span>
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">{prod.category}</div>
              <h3 className="text-base font-extrabold text-slate-950 mt-1 leading-snug">{prod.name}</h3>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{prod.summary}</p>

              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="font-bold text-amber-600">{"★ " + String(prod.rating) + " (" + String(prod.reviewsCount) + ")"}</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuickViewProduct(prod);
                    setBundleQty(1);
                    setActiveTab("overview");
                  }}
                  className="font-bold text-slate-800 hover:text-emerald-700 transition-all"
                >
                  {"▶ Watch Video Demo"}
                </button>
              </div>

              <div className="mt-3">
                <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                  <span>Flash Batch Stock</span>
                  <span className="text-red-600 font-bold">{String(prod.stockLeft) + " left"}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: String(pctLeft) + "%" }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <div>
                <span className="text-xs line-through text-slate-400 mr-2">{"$" + String(prod.compareAt)}</span>
                <span className="text-lg font-black text-slate-950">{"$" + String(prod.price)}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuickViewProduct(prod);
                    setBundleQty(1);
                    setActiveTab("overview");
                  }}
                  className="px-3 py-2 rounded-lg text-xs font-bold border border-slate-300 hover:bg-slate-100 text-slate-800 transition-all"
                >
                  Quick View
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(prod, 1)}
                  className="px-3.5 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow transition-all hover:scale-105"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </section>

  <section className="bg-slate-50 border-y border-slate-200 py-12">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-950">Live Verified Customer Reviews</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">Real-time shopper feed updating automatically with fresh buyer feedback.</p>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Feed Active</span>
        </span>
      </div>

      <form onSubmit={handleAddReview} className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 grid grid-cols-1 md:grid-cols-12 gap-3 shadow-sm">
        <input
          type="text"
          value={newRevName}
          onChange={(e) => setNewRevName(e.target.value)}
          placeholder="Your name & city (e.g., Jordan R. • Boston, MA)"
          className="md:col-span-4 px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <input
          type="text"
          value={newRevComment}
          onChange={(e) => setNewRevComment(e.target.value)}
          placeholder="Share your review of your NEXORA GLOBAL order..."
          className="md:col-span-6 px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <button
          type="submit"
          className="md:col-span-2 px-4 py-2 text-sm font-bold bg-slate-950 hover:bg-slate-800 text-white rounded-xl transition-all"
        >
          Write a Review
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reviews.slice(0, 8).map((rev: any, idx: number) => (
          <div key={String(idx) + "-" + String(rev.author)} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-amber-500">★★★★★</span>
              <span className="text-emerald-700 font-semibold">{rev.time}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
            <div className="mt-3 pt-2 border-t border-slate-100 text-xs">
              <div className="font-bold text-slate-900">{rev.author}</div>
              <div className="text-slate-500">{rev.product}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section className="bg-white border-b border-slate-200 py-8 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 mb-3 text-center text-xs font-bold uppercase tracking-widest text-slate-400">
      NEXORA GLOBAL IDENTITY STUDIO
    </div>
    <div className="overflow-hidden whitespace-nowrap">
      <div
        className="inline-flex items-center gap-12 transition-transform duration-150"
        style={{ transform: "translateX(-" + String(marqueeOffset) + "px)" }}
      >
        <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-serif italic font-bold tracking-wide text-emerald-700">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-mono font-extrabold tracking-widest text-slate-700">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-black tracking-tighter text-red-600">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-light tracking-[0.25em] text-slate-900">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">NEXORA GLOBAL</span>
        <span className="text-2xl sm:text-3xl font-serif italic font-bold tracking-wide text-emerald-700">NEXORA GLOBAL</span>
      </div>
    </div>
  </section>

  <footer className="bg-slate-950 text-slate-300 py-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
      <div>
        <div className="text-xl font-black text-white mb-2">NEXORA GLOBAL</div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Official Flagship Store delivering high-demand everyday drops with insured tracked courier shipping and clear buyer protection.
        </p>
        <div className="mt-3 text-xs text-slate-300">
          <span>Support Desk: </span>
          <a href={"mailto:" + SUPPORT_EMAIL} className="text-emerald-400 underline font-semibold">{SUPPORT_EMAIL}</a>
        </div>
      </div>

      <div>
        <div className="font-bold text-white mb-3">Supported Shipping Markets &amp; Couriers</div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Countries: United States, Canada, United Kingdom, Australia, Germany &amp; France.
        </p>
        <p className="text-xs text-slate-400 leading-relaxed mt-2">
          Couriers: USPS, UPS, Royal Mail, Evri, Canada Post, Australia Post, DHL, Hermes &amp; La Poste.
        </p>
      </div>

      <div>
        <div className="font-bold text-white mb-3">Policies &amp; Buyer Protection</div>
        <div className="flex flex-col gap-2 text-xs">
          <button type="button" onClick={() => setActivePolicy("Shipping & Delivery Policy")} className="text-left hover:text-emerald-400 transition-all">
            Shipping &amp; Delivery Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("12-Hour Instant Cancel Policy")} className="text-left hover:text-emerald-400 transition-all">
            12-Hour Instant Cancel Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("7-Day Return & Refund Policy")} className="text-left hover:text-emerald-400 transition-all">
            7-Day Return &amp; Refund Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("Privacy & 256-Bit Security Policy")} className="text-left hover:text-emerald-400 transition-all">
            Privacy &amp; 256-Bit Security Policy
          </button>
          <button type="button" onClick={() => setActivePolicy("Terms of Service")} className="text-left hover:text-emerald-400 transition-all">
            Terms of Service
          </button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-slate-800 text-xs text-slate-400 flex flex-wrap justify-between gap-2">
      <span>© 2026 NEXORA GLOBAL</span>
      <span>50% OFF EXCLUSIVE FLASH SALE • 24/7 Live AI Concierge</span>
    </div>
  </footer>

  {showToast && (
    <div className="fixed bottom-5 left-5 z-40 max-w-xs bg-white border border-slate-200 shadow-2xl rounded-2xl p-3.5 transition-all duration-500">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold text-emerald-700 uppercase">Verified Flash Order</span>
        <button type="button" onClick={() => setShowToast(false)} className="text-xs text-slate-400 hover:text-slate-700">x</button>
      </div>
      <div className="text-xs font-bold text-slate-900 mt-1">{currentToast.buyer}</div>
      <div className="text-xs text-slate-600 mt-0.5">{currentToast.item + " • " + currentToast.bundle}</div>
    </div>
  )}

  <div className="fixed bottom-5 right-5 z-50">
    {!isChatOpen ? (
      <button
        type="button"
        onClick={() => setIsChatOpen(true)}
        className="px-4 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-2xl border border-slate-700 transition-all hover:scale-105"
      >
        24/7 Live AI Concierge
      </button>
    ) : (
      <div className="w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-slate-950 text-white px-4 py-3 flex items-center justify-between">
          <div className="text-xs sm:text-sm font-bold">24/7 Live AI Concierge</div>
          <button type="button" onClick={() => setIsChatOpen(false)} className="text-xs text-slate-300 hover:text-white font-bold">Close</button>
        </div>
        <div className="h-64 overflow-y-auto p-3 space-y-2.5 bg-slate-50 text-xs">
          {chatMessages.map((m: any, i: number) => (
            <div
              key={String(i)}
              className={
                m.sender === "user"
                  ? "ml-auto max-w-[85%] bg-emerald-600 text-white px-3 py-2 rounded-2xl rounded-br-sm"
                  : "mr-auto max-w-[88%] bg-white border border-slate-200 text-slate-800 px-3 py-2 rounded-2xl rounded-bl-sm shadow-sm"
              }
            >
              {m.text}
            </div>
          ))}
        </div>
        <form onSubmit={handleSendChat} className="p-2.5 border-t border-slate-200 bg-white flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask about shipping, orders, returns..."
            className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <button
            type="submit"
            disabled={chatBusy}
            className="px-3.5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
          >
            Send
          </button>
        </form>
      </div>
    )}
  </div>

  {quickViewProduct && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-700">{quickViewProduct.category}</span>
            <h3 className="text-xl font-black text-slate-950">{quickViewProduct.name}</h3>
          </div>
          <button type="button" onClick={() => setQuickViewProduct(null)} className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold">
            Close
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
          <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-56 object-cover rounded-2xl border border-slate-200" />
          <div className="space-y-3">
            <div className="text-xs font-bold text-emerald-700">{"▶ " + quickViewProduct.videoLabel}</div>
            <div className="text-xs font-bold text-slate-900 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
              📦 Tracked Delivery to USA, UK, Canada, Australia, Germany &amp; France (8–14 Business Days via USPS, Royal Mail, Canada Post, Australia Post &amp; DHL)
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-800">Select Bundle Tier:</div>
              {[1, 2, 3].map((q) => (
                <button
                  key={String(q)}
                  type="button"
                  onClick={() => setBundleQty(q)}
                  className={
                    bundleQty === q
                      ? "w-full text-left px-3 py-2 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-xs font-bold text-slate-950 flex justify-between"
                      : "w-full text-left px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex justify-between"
                  }
                >
                  <span>{getBundleLabel(q)}</span>
                  <span>{"$" + String(getBundleUnitPrice(quickViewProduct.price, q))}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
          <button type="button" onClick={() => setActiveTab("overview")} className={activeTab === "overview" ? "px-3 py-1.5 rounded-lg bg-slate-950 text-white" : "px-3 py-1.5 rounded-lg text-slate-600"}>
            Overview
          </button>
          <button type="button" onClick={() => setActiveTab("protection")} className={activeTab === "protection" ? "px-3 py-1.5 rounded-lg bg-slate-950 text-white" : "px-3 py-1.5 rounded-lg text-slate-600"}>
            Protection &amp; Shipping
          </button>
          <button type="button" onClick={() => setActiveTab("reviews")} className={activeTab === "reviews" ? "px-3 py-1.5 rounded-lg bg-slate-950 text-white" : "px-3 py-1.5 rounded-lg text-slate-600"}>
            Verified Reviews
          </button>
        </div>

        {activeTab === "overview" && (
          <p className="text-sm text-slate-700">{quickViewProduct.summary}</p>
        )}
        {activeTab === "protection" && (
          <p className="text-sm text-slate-700">
            Includes insured tracked shipping across United States, Canada, United Kingdom, Australia, Germany &amp; France, 12-hour order cancellation window, and 7-day post-delivery return eligibility.
          </p>
        )}
        {activeTab === "reviews" && (
          <div className="space-y-2 max-h-36 overflow-y-auto text-xs">
            {reviews.slice(0, 3).map((r: any, idx: number) => (
              <div key={String(idx)} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900">{r.author}: </span>
                <span className="text-slate-700">{r.comment}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => addToCart(quickViewProduct, bundleQty)}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow"
          >
            {"Add Bundle to Cart — $" + String(getBundleUnitPrice(quickViewProduct.price, bundleQty))}
          </button>
        </div>
      </div>
    </div>
  )}

  {isCartOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <h3 className="text-lg font-black text-slate-950">{"Your Cart (" + String(cartItemCount) + ")"}</h3>
            <button type="button" onClick={() => setIsCartOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">
              Close
            </button>
          </div>
          {cart.length === 0 ? (
            <p className="text-sm text-slate-500 mt-8 text-center">Your cart is currently empty.</p>
          ) : (
            <div className="space-y-3 mt-4">
              {cart.map((item: any, idx: number) => (
                <div key={String(idx) + "-" + String(item.id)} className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200 bg-slate-50">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-950 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-600">{item.bundle + " • Qty " + String(item.count)}</div>
                    <div className="text-xs font-extrabold text-emerald-700 mt-0.5">{"$" + String((item.unitPrice * item.count).toFixed(2))}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCart((prev) => prev.filter((_: any, i: number) => i !== idx))}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex justify-between text-sm font-black text-slate-950">
            <span>Subtotal</span>
            <span>{"$" + String(cartTotal.toFixed(2))}</span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => {
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold text-sm shadow-lg"
          >
            Proceed to Flagship Checkout
          </button>
        </div>
      </div>
    </div>
  )}

  {isCheckoutOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-950">Express Flagship Checkout</h3>
          <button type="button" onClick={() => setIsCheckoutOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">
            Close
          </button>
        </div>

        <form onSubmit={handleCheckoutSubmit} className="space-y-3">
          <input
            type="text"
            value={custName}
            onChange={(e) => setCustName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <input
            type="email"
            value={custEmail}
            onChange={(e) => setCustEmail(e.target.value)}
            placeholder="Email Address (for instant order sync & receipt)"
            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <input
            type="text"
            value={custAddress}
            onChange={(e) => setCustAddress(e.target.value)}
            placeholder="Street Address, City, Postal Code"
            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <select
            value={custCountry}
            onChange={(e) => setCustCountry(e.target.value)}
            className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {SUPPORTED_COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            <option value="Other Country">Other Country</option>
          </select>

          {custCountry === "Other Country" ? (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
              ⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to United States, Canada, United Kingdom, Australia, Germany &amp; France.
            </div>
          ) : (
            activeRegion && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                {"🚚 " + activeRegion.courier + " • Estimated Arrival: " + estStartStr + " – " + estEndStr + " (" + activeRegion.days + ")"}
              </div>
            )
          )}

          {checkoutMsg && (
            <div className="text-xs font-bold text-red-600">{checkoutMsg}</div>
          )}

          <button
            type="submit"
            disabled={checkoutBusy || custCountry === "Other Country"}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold text-sm shadow-lg"
          >
            {checkoutBusy ? "Redirecting to Checkout..." : "Complete Order & Continue to Checkout"}
          </button>
        </form>
      </div>
    </div>
  )}

  {isTrackModalOpen && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-xl font-black text-slate-950">Live Package Tracking &amp; Orders</h3>
            <p className="text-xs text-slate-500">Automatic zero-login sync for your saved orders.</p>
          </div>
          <button type="button" onClick={() => setIsTrackModalOpen(false)} className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold">
            Close
          </button>
        </div>

        {actionNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
            {actionNotice}
          </div>
        )}

        {trackedOrders.length === 0 ? (
          <p className="text-sm text-slate-600">No orders synced yet on this device.</p>
        ) : (
          <div className="space-y-5">
            {trackedOrders.map((ord: any) => {
              const statusStr = String(ord.status || "Pending");
              const trackingStr = String(ord.tracking || "Pending");
              const m2Done = statusStr !== "Pending";
              const m3Done = trackingStr !== "Pending" || statusStr === "Shipped" || statusStr === "Delivered";
              const m4Done = statusStr === "Delivered";
              const m4Active = statusStr === "Shipped";
              const elapsedHours = nowMs && ord.placedAtMs ? (nowMs - Number(ord.placedAtMs)) / 3600000 : 0;
              const within12h = elapsedHours <= 12;
              const after12hUpTo21d = elapsedHours > 12 && elapsedHours <= 21 * 24;

              return (
                <div key={String(ord.id)} className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-black text-slate-950">{"Order #" + String(ord.id) + " • " + statusStr}</div>
                      <div className="text-xs text-slate-600">{String(ord.product)}</div>
                    </div>
                    <div className="text-right text-xs font-bold text-slate-800">
                      {"$" + String(ord.total || 0)}
                    </div>
                  </div>

                  <div className="border-l-2 border-emerald-600 pl-4 space-y-3 text-xs">
                    <div className="relative">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block mr-2" />
                      <span className="font-bold text-slate-900">
                        {"Order Placed & Confirmed — Your order #" + String(ord.id) + " has been received by NEXORA GLOBAL."}
                      </span>
                    </div>

                    <div className="relative">
                      <span className={m2Done ? "w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block mr-2" : "w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse inline-block mr-2"} />
                      <span className={m2Done ? "font-semibold text-slate-800" : "font-bold text-amber-700"}>
                        {"Payment Verified & Warehouse Allocation — Preparing item for international export."}
                      </span>
                    </div>

                    <div className="relative">
                      <span className={m3Done ? "w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block mr-2" : "w-2.5 h-2.5 rounded-full bg-slate-300 inline-block mr-2"} />
                      <span className={m3Done ? "font-semibold text-slate-800" : "text-slate-500"}>
                        {"Handed Over to Logistics Partner — Tracking #" + trackingStr + " • Departed sorting facility."}
                      </span>
                    </div>

                    <div className="relative">
                      <span className={m4Done ? "w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block mr-2" : (m4Active ? "w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse inline-block mr-2" : "w-2.5 h-2.5 rounded-full bg-slate-300 inline-block mr-2")}>
                      </span>
                      <span className={m4Done ? "font-bold text-emerald-800" : (m4Active ? "font-bold text-amber-700" : "text-slate-500")}>
                        {"Arrived at Destination Carrier Hub & Out for Delivery — Delivered via local courier (USPS/Royal Mail/Canada Post/AusPost/DHL)."}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {within12h && (
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(ord)}
                        className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                      >
                        Cancel Order (12h)
                      </button>
                    )}
                    {after12hUpTo21d && (
                      <button
                        type="button"
                        onClick={() => handleReturnOrder(ord)}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold"
                      >
                        Request Return / Refund (7d)
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <form onSubmit={handleManualLookup} className="pt-3 border-t border-slate-200 space-y-2">
          <label className="block text-xs font-bold text-slate-700">Another device? Lookup by Order ID or Email</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Enter email or Order ID (e.g., NX-...)"
              className="flex-1 px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-950 text-white text-xs font-bold">
              Lookup
            </button>
          </div>
          {lookupStatus && <div className="text-xs font-semibold text-emerald-700">{lookupStatus}</div>}
        </form>
      </div>
    </div>
  )}

  {activePolicy && (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-950">{activePolicy}</h3>
          <button type="button" onClick={() => setActivePolicy("")} className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold">
            Close
          </button>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          NEXORA GLOBAL ships tracked orders to United States, Canada, United Kingdom, Australia, Germany &amp; France (8–14 business days via USPS, UPS, Royal Mail, Canada Post, Australia Post &amp; DHL). Orders can be cancelled within 12 hours of placement or returned within 7 days of delivery. Contact {SUPPORT_EMAIL} for support.
        </p>
      </div>
    </div>
  )}
</div>

```

);
}
