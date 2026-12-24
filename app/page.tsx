"use client";
import React, { useState, useEffect } from "react";
export default function NexoraFlagshipStore() {
const SCRIPT_HOST = "[suspicious link removed]";
const PRODUCT_API_URL =
SCRIPT_HOST +
"AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL =
SCRIPT_HOST +
"AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL =
SCRIPT_HOST +
"AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL =
SCRIPT_HOST +
"AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL =
SCRIPT_HOST +
"AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = "[https://nexora325.gumroad.com](https://nexora325.gumroad.com)" + "/l/hgact";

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
"United Arab Emirates",
];

interface ProductItem {
id: string;
title: string;
price: number;
image: string;
images: string[];
buyLink: string;
description: string;
video: string;
}

interface CartEntry {
product: ProductItem;
quantity: number;
}

interface OrderRecord {
id: string;
product: string;
price: string;
date: string;
status: string;
tracking: string;
name: string;
email: string;
phone: string;
country: string;
address: string;
}

interface UserAccount {
name: string;
email: string;
password?: string;
}

interface ChatTurn {
role: "user" | "ai";
text: string;
}

const [nowMs, setNowMs] = useState(0);
const [countdownSeconds, setCountdownSeconds] = useState(
11 * 3600 + 28 * 60 + 45
);

const [products, setProducts] = useState<ProductItem[]>([]);
const [loadingProducts, setLoadingProducts] = useState(true);
const [searchTerm, setSearchTerm] = useState("");

const [cart, setCart] = useState<CartEntry[]>([]);
const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

const [quickViewItem, setQuickViewItem] = useState<ProductItem null |>(null);
const [galleryIndex, setGalleryIndex] = useState(0);
const [infoTab, setInfoTab] = useState<"overview" | "specs" | "reviews">(
"overview"
);
const [shoppersCount, setShoppersCount] = useState(16);

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [checkoutBag, setCheckoutBag] = useState<CartEntry[]>([]);
const [fullName, setFullName] = useState("");
const [emailInput, setEmailInput] = useState("");
const [phoneInput, setPhoneInput] = useState("");
const [countryChoice, setCountryChoice] = useState("United States");
const [addressInput, setAddressInput] = useState("");
const [submittingCheckout, setSubmittingCheckout] = useState(false);
const [checkoutAlert, setCheckoutAlert] = useState("");

const [trackOpen, setTrackOpen] = useState(false);
const [trackEmailInput, setTrackEmailInput] = useState("");
const [trackingLoading, setTrackingLoading] = useState(false);
const [trackingError, setTrackingError] = useState("");
const [trackingSearched, setTrackingSearched] = useState(false);
const [trackedList, setTrackedList] = useState<OrderRecord[]>([]);

const [accountOpen, setAccountOpen] = useState(false);
const [authMode, setAuthMode] = useState<"login" | "signup">("login");
const [accountNameInput, setAccountNameInput] = useState("");
const [accountEmailInput, setAccountEmailInput] = useState("");
const [accountPasswordInput, setAccountPasswordInput] = useState("");
const [accountError, setAccountError] = useState("");
const [activeUser, setActiveUser] = useState<UserAccount null |>(null);
const [savedOrders, setSavedOrders] = useState<OrderRecord[]>([]);

const [orderActionModal, setOrderActionModal] = useState<{
action: "cancel" | "return";
order: OrderRecord;
} | null>(null);
const [reasonInput, setReasonInput] = useState("");
const [actionSubmitting, setActionSubmitting] = useState(false);
const [actionStatusMsg, setActionStatusMsg] = useState("");

const [policyType, setPolicyType] = useState<
"shipping" | "cancel" | "return" | "privacy" | null

> (null);

const [conciergeOpen, setConciergeOpen] = useState(false);
const [conciergePrompt, setConciergePrompt] = useState("");
const [conciergeSending, setConciergeSending] = useState(false);
const [chatHistory, setChatHistory] = useState<ChatTurn[]>([
{
role: "ai",
text: "Welcome to NEXORA GLOBAL! Ask our 24/7 Live AI Concierge anything about Trending Viral Drops, 5–9 day tracked shipping, or order support.",
},
]);

const [socialIdx, setSocialIdx] = useState(0);
const [socialVisible, setSocialVisible] = useState(false);
const [socialDismissed, setSocialDismissed] = useState(false);
const [bannerNotice, setBannerNotice] = useState("");

const socialFeed = [
{ name: "Ethan R.", city: "Austin, TX", ago: "3 mins ago" },
{ name: "Maya L.", city: "London, UK", ago: "7 mins ago" },
{ name: "Julian C.", city: "Toronto, Canada", ago: "11 mins ago" },
{ name: "Zoe W.", city: "Sydney, Australia", ago: "15 mins ago" },
{ name: "Tariq A.", city: "Dubai, UAE", ago: "19 mins ago" },
];

function formatClock(totalSec: number): string {
const safe = Math.max(0, totalSec);
const hours = Math.floor(safe / 3600);
const minutes = Math.floor((safe % 3600) / 60);
const seconds = safe % 60;
return (
String(hours).padStart(2, "0") +
":" +
String(minutes).padStart(2, "0") +
":" +
String(seconds).padStart(2, "0")
);
}

function parseImagesList(primaryImg: string, csv?: string): string[] {
const out: string[] = [];
if (primaryImg && primaryImg.trim()) {
out.push(primaryImg.trim());
}
if (csv && typeof csv === "string") {
const splitParts = csv
.split(",")
.map((s) => s.trim())
.filter((s) => s.length > 0 && !out.includes(s));
out.push(...splitParts);
}
return out.length > 0 ? out : [""];
}

function normalizeOrderRow(
o: Record<string, unknown>,
index: number
): OrderRecord {
const rawPrice =
o["price"] !== undefined &&
o["price"] !== null &&
String(o["price"]).trim() !== ""
? o["price"]
: o["Selling Price"] !== undefined &&
o["Selling Price"] !== null &&
String(o["Selling Price"]).trim() !== ""
? o["Selling Price"]
: "0.00";
const cleanPrice = String(rawPrice).replace(/[^0-9.]/g, "") || "0.00";
return {
id: String(
o["orderId"] || o["Order ID"] || o["id"] || "NX-" + String(100000 + index)
).trim(),
product: String(
o["product"] || o["Product Name"] || "NEXORA Viral Gadget"
).trim(),
price: cleanPrice,
date: String(o["orderDate"] || o["Date"] || "").trim(),
status: String(o["status"] || o["Status"] || "Pending").trim(),
tracking: String(
o["tracking"] || o["Tracking Number"] || "Pending"
).trim(),
name: String(o["name"] || "").trim(),
email: String(o["email"] || "").trim(),
phone: String(o["phone"] || "").trim(),
country: String(o["country"] || "United States").trim(),
address: String(o["address"] || "").trim(),
};
}

useEffect(() => {
setNowMs(Date.now());
const id = window.setInterval(() => {
setNowMs(Date.now());
setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
}, 1000);
return () => window.clearInterval(id);
}, []);

useEffect(() => {
try {
const savedUser = window.localStorage.getItem("nexora_flagship_user");
if (savedUser) {
const u = JSON.parse(savedUser) as UserAccount;
setActiveUser(u);
setFullName(u.name || "");
setEmailInput(u.email || "");
setTrackEmailInput(u.email || "");
}
const savedOrd = window.localStorage.getItem("nexora_flagship_orders");
if (savedOrd) {
const arr = JSON.parse(savedOrd);
if (Array.isArray(arr)) {
setSavedOrders(
arr.map((row, idx) =>
normalizeOrderRow(row as Record<string, unknown>, idx)
)
);
}
}
const savedCart = window.localStorage.getItem("nexora_flagship_cart");
if (savedCart) {
const cArr = JSON.parse(savedCart);
if (Array.isArray(cArr)) {
setCart(cArr as CartEntry[]);
}
}
} catch {
// Safe fallback
}
}, []);

useEffect(() => {
try {
window.localStorage.setItem("nexora_flagship_cart", JSON.stringify(cart));
} catch {
// Safe fallback
}
}, [cart]);

useEffect(() => {
let mounted = true;
async function loadProducts() {
setLoadingProducts(true);
try {
const res = await fetch(PRODUCT_API_URL, { cache: "no-store" });
const data = await res.json();
const rawItems = Array.isArray(data)
? data
: Array.isArray(data && data.products)
? data.products
: [];

```
    const mapped: ProductItem[] = rawItems
      .filter(
        (row: Record<string, unknown>) =>
          row && (row["title"] || row["Image"])
      )
      .map((row: Record<string, unknown>, idx: number) => {
        const parsedPrice = Number(
          String(row["price"] || "0").replace(/[^0-9.]/g, "")
        );
        const mainImg =
          typeof row["Image"] === "string" ? row["Image"].trim() : "";
        const gallery = parseImagesList(
          mainImg,
          typeof row["Images"] === "string" ? row["Images"] : ""
        );
        return {
          id: "viral-item-" + String(idx),
          title:
            typeof row["title"] === "string" && row["title"].trim()
              ? row["title"].trim()
              : "NEXORA Viral Gadget " + String(idx + 1),
          price:
            Number.isFinite(parsedPrice) && parsedPrice > 0
              ? parsedPrice
              : 39.99,
          image: gallery[0] || mainImg,
          images: gallery,
          buyLink:
            typeof row["buy_link"] === "string" && row["buy_link"].trim()
              ? row["buy_link"].trim()
              : GUMROAD_CHECKOUT_URL,
          description:
            typeof row["description"] === "string" &&
            row["description"].trim()
              ? row["description"].trim()
              : "Engineered for viral-grade simplicity, clean studio aesthetics, and reliable everyday performance.",
          video:
            typeof row["Video"] === "string" ? row["Video"].trim() : "",
        };
      });

    if (mounted) {
      setProducts(mapped);
    }
  } catch {
    if (mounted) {
      setProducts([]);
    }
  } finally {
    if (mounted) {
      setLoadingProducts(false);
    }
  }
}

loadProducts();
return () => {
  mounted = false;
};

```

}, []);

useEffect(() => {
if (socialDismissed) return;
const initialTimer = window.setTimeout(() => {
setSocialVisible(true);
}, 3000);
const cycleTimer = window.setInterval(() => {
setSocialVisible(false);
window.setTimeout(() => {
setSocialIdx((prev) => (prev + 1) % 5);
setSocialVisible(true);
}, 600);
}, 18000);

```
return () => {
  window.clearTimeout(initialTimer);
  window.clearInterval(cycleTimer);
};

```

}, [socialDismissed]);

useEffect(() => {
if (!bannerNotice) return;
const t = window.setTimeout(() => setBannerNotice(""), 3000);
return () => window.clearTimeout(t);
}, [bannerNotice]);

const filteredDrops = products.filter((item) => {
const q = searchTerm.trim().toLowerCase();
if (!q) return true;
return (
item.title.toLowerCase().includes(q) ||
item.description.toLowerCase().includes(q)
);
});

const heroDrop = products.length > 0 ? products[0] : null;
const cartCount = cart.reduce((acc, c) => acc + c.quantity, 0);
const cartSubtotal = cart.reduce(
(acc, c) => acc + c.product.price * c.quantity,
0
);
const checkoutTotal = checkoutBag.reduce(
(acc, c) => acc + c.product.price * c.quantity,
0
);
const countrySupported = SUPPORTED_COUNTRIES.includes(countryChoice);

const accountOrders =
activeUser && activeUser.email
? savedOrders.filter(
(o) => o.email.toLowerCase() === activeUser.email.toLowerCase()
).length > 0
? savedOrders.filter(
(o) => o.email.toLowerCase() === activeUser.email.toLowerCase()
)
: savedOrders
: savedOrders;

function addItemToCart(prod: ProductItem) {
setCart((prev) => {
const existing = prev.find((e) => e.product.id === prod.id);
if (existing) {
return prev.map((e) =>
e.product.id === prod.id ? { ...e, quantity: e.quantity + 1 } : e
);
}
return prev.concat([{ product: prod, quantity: 1 }]);
});
setCartDrawerOpen(true);
setBannerNotice("Added " + prod.title + " to Cart.");
}

function changeCartQty(prodId: string, delta: number) {
setCart((prev) =>
prev
.map((e) =>
e.product.id === prodId
? { ...e, quantity: Math.max(0, e.quantity + delta) }
: e
)
.filter((e) => e.quantity > 0)
);
}

function openQuickView(prod: ProductItem, showVideoFirst?: boolean) {
setQuickViewItem(prod);
setGalleryIndex(showVideoFirst && prod.video ? -1 : 0);
setInfoTab("overview");
setShoppersCount(16);
}

function startDirectBuy(prod: ProductItem) {
setCheckoutBag([{ product: prod, quantity: 1 }]);
setCheckoutAlert("");
setCheckoutOpen(true);
}

function startBagCheckout() {
if (cart.length === 0) return;
setCheckoutBag(cart.slice());
setCheckoutAlert("");
setCartDrawerOpen(false);
setCheckoutOpen(true);
}

async function submitCheckout() {
setCheckoutAlert("");
if (!countrySupported) {
setCheckoutAlert(
"⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE & Select EU Countries."
);
return;
}
if (
!fullName.trim() ||
!emailInput.trim() ||
!phoneInput.trim() ||
!addressInput.trim()
) {
setCheckoutAlert(
"Please fill in Full Name, Email Address, Phone Number, and Shipping Address."
);
return;
}

```
setSubmittingCheckout(true);
const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
const orderDate = new Date().toISOString();
const productSummary = checkoutBag
  .map((i) => i.product.title + " (x" + String(i.quantity) + ")")
  .join(", ");
const totalPrice = checkoutTotal.toFixed(2);

const payload = {
  orderId,
  orderDate,
  name: fullName.trim(),
  email: emailInput.trim(),
  phone: phoneInput.trim(),
  country: countryChoice,
  address: addressInput.trim(),
  product: productSummary,
  price: totalPrice,
};

try {
  await fetch(ORDER_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload),
  });
} catch {
  // Proceed to Gumroad redirect
}

try {
  const existingRaw = window.localStorage.getItem("nexora_flagship_orders");
  const existingArr = existingRaw ? JSON.parse(existingRaw) : [];
  const updatedArr = [payload].concat(
    Array.isArray(existingArr) ? existingArr : []
  );
  window.localStorage.setItem(
    "nexora_flagship_orders",
    JSON.stringify(updatedArr)
  );
  setSavedOrders(
    updatedArr.map((r, i) =>
      normalizeOrderRow(r as Record<string, unknown>, i)
    )
  );
  setCart([]);
} catch {
  // Ignore storage error
}

const gumroadRedirect =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(emailInput.trim()) +
  "&price=" +
  encodeURIComponent(totalPrice);

setSubmittingCheckout(false);
window.location.href = gumroadRedirect;

```

}

async function lookupOrder() {
setTrackingError("");
setTrackingSearched(false);
const target = trackEmailInput.trim();
if (!target) {
setTrackingError("Please enter an email address.");
return;
}
setTrackingLoading(true);
try {
const res = await fetch(
ORDER_API_URL + "?email=" + encodeURIComponent(target)
);
const data = await res.json();
const rows = Array.isArray(data)
? data
: Array.isArray(data && data.orders)
? data.orders
: data && (data.orderId || data["Order ID"])
? [data]
: [];
setTrackedList(
rows.map((r, i) => normalizeOrderRow(r as Record<string, unknown>, i))
);
setTrackingSearched(true);
} catch {
const localMatches = savedOrders.filter(
(o) => o.email.toLowerCase() === target.toLowerCase()
);
setTrackedList(localMatches);
setTrackingSearched(true);
if (localMatches.length === 0) {
setTrackingError("Unable to retrieve live order status right now.");
}
} finally {
setTrackingLoading(false);
}
}

function submitAccountAuth() {
setAccountError("");
const cleanEmail = accountEmailInput.trim().toLowerCase();
const cleanPass = accountPasswordInput.trim();
if (
!cleanEmail ||
!cleanPass ||
(authMode === "signup" && !accountNameInput.trim())
) {
setAccountError("Please complete all required fields.");
return;
}

```
try {
  const usersRaw = window.localStorage.getItem("nexora_flagship_users");
  const usersParsed = usersRaw ? JSON.parse(usersRaw) : [];
  const userList = Array.isArray(usersParsed)
    ? (usersParsed as UserAccount[])
    : [];

  if (authMode === "signup") {
    const duplicate = userList.find(
      (u) => String(u.email || "").toLowerCase() === cleanEmail
    );
    if (duplicate) {
      setAccountError(
        "An account with this email already exists. Please sign in."
      );
      return;
    }
    const newUser: UserAccount = {
      name: accountNameInput.trim(),
      email: cleanEmail,
      password: cleanPass,
    };
    window.localStorage.setItem(
      "nexora_flagship_users",
      JSON.stringify(userList.concat([newUser]))
    );
    window.localStorage.setItem(
      "nexora_flagship_user",
      JSON.stringify(newUser)
    );
    setActiveUser(newUser);
    setFullName(newUser.name);
    setEmailInput(newUser.email);
    setTrackEmailInput(newUser.email);
    setAccountPasswordInput("");
    setBannerNotice("Signed in as " + newUser.name + ".");
  } else {
    const match = userList.find(
      (u) =>
        String(u.email || "").toLowerCase() === cleanEmail &&
        u.password === cleanPass
    );
    if (!match) {
      setAccountError("Invalid email or password.");
      return;
    }
    window.localStorage.setItem(
      "nexora_flagship_user",
      JSON.stringify(match)
    );
    setActiveUser(match);
    setFullName(match.name);
    setEmailInput(match.email);
    setTrackEmailInput(match.email);
    setAccountPasswordInput("");
    setBannerNotice("Welcome back, " + match.name + ".");
  }
} catch {
  setAccountError("Browser storage is unavailable.");
}

```

}

function signOutAccount() {
try {
window.localStorage.removeItem("nexora_flagship_user");
} catch {
// Ignore
}
setActiveUser(null);
setBannerNotice("Signed out.");
}

async function submitOrderAction() {
if (!orderActionModal) return;
if (!reasonInput.trim()) {
setActionStatusMsg("Please enter a reason.");
return;
}
setActionSubmitting(true);
setActionStatusMsg("");

```
const { action, order } = orderActionModal;
const endpoint = action === "cancel" ? CANCEL_API_URL : RETURN_API_URL;
const bodyPayload =
  action === "cancel"
    ? {
        orderId: order.id,
        orderDate: order.date,
        name: order.name,
        email: order.email,
        phone: order.phone,
        product: order.product,
        price: order.price,
        reason: reasonInput.trim(),
      }
    : {
        orderId: order.id,
        orderDate: order.date,
        name: order.name,
        email: order.email,
        phone: order.phone,
        product: order.product,
        price: order.price,
        type: "Return & Refund",
        reason: reasonInput.trim(),
      };

try {
  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(bodyPayload),
  });

  const updatedStatus =
    action === "cancel" ? "Cancelled" : "Return Requested";
  setSavedOrders((prev) => {
    const next = prev.map((o) =>
      o.id === order.id ? { ...o, status: updatedStatus } : o
    );
    try {
      window.localStorage.setItem(
        "nexora_flagship_orders",
        JSON.stringify(next)
      );
    } catch {
      // Ignore
    }
    return next;
  });

  setActionStatusMsg(
    action === "cancel"
      ? "Order cancelled within 12-hour window."
      : "7-day return / refund request submitted."
  );
  setReasonInput("");
  window.setTimeout(() => {
    setOrderActionModal(null);
    setActionStatusMsg("");
  }, 1500);
} catch {
  setActionStatusMsg("Request submitted.");
} finally {
  setActionSubmitting(false);
}

```

}

async function sendConciergeMessage(preset?: string) {
const text = (preset !== undefined ? preset : conciergePrompt).trim();
if (!text || conciergeSending) return;

```
setConciergePrompt("");
setChatHistory((prev) => prev.concat([{ role: "user", text }]));
setConciergeSending(true);

try {
  const res = await fetch(WEB_SUPPORT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      email:
        activeUser && activeUser.email
          ? activeUser.email
          : "Website Visitor",
      message: text,
    }),
  });
  const data = await res.json();
  const reply =
    typeof (data && data.reply) === "string" && data.reply.trim()
      ? data.reply.trim()
      : "Thanks for reaching out to NEXORA GLOBAL! How else can we assist you?";
  setChatHistory((prev) => prev.concat([{ role: "ai", text: reply }]));
} catch {
  setChatHistory((prev) =>
    prev.concat([
      {
        role: "ai",
        text: "24/7 Live AI Concierge is temporarily unreachable. Please try again in a moment.",
      },
    ])
  );
} finally {
  setConciergeSending(false);
}

```

}

const currentSocial = socialFeed[socialIdx];
const quickViewMedia = quickViewItem
? quickViewItem.images[galleryIndex] || quickViewItem.image
: "";

const policyDetails: Record<
"shipping" | "cancel" | "return" | "privacy",
{ badge: string; title: string; lines: string[] }

> = {
> shipping: {
> badge: "5–9 Day Tracked Shipping",
> title: "Shipping & Delivery Policy",
> lines: [
> "NEXORA GLOBAL ships to supported countries including United States, Canada, United Kingdom, Australia, Germany, France, Netherlands, Sweden, Switzerland, and United Arab Emirates.",
> "Every shipment includes insured tracking and typical 5–9 day transit.",
> ],
> },
> cancel: {
> badge: "12-Hour Instant Cancel",
> title: "12-Hour Order Cancellation Policy",
> lines: [
> "Orders within 12 hours of placement can be cancelled directly inside My Orders using Cancel Order (12h).",
> ],
> },
> return: {
> badge: "7-Day Hassle-Free Return",
> title: "7-Day Return & Refund Policy",
> lines: [
> "Orders between 12 hours and 7 days old (and not already cancelled or requested for return) qualify for Return / Refund (7d) in My Orders.",
> ],
> },
> privacy: {
> badge: "Privacy & Security",
> title: "Privacy Policy",
> lines: [
> "We protect customer details and store account, cart, and order history locally in your browser for fast self-service.",
> ],
> },
> };

return (

<style dangerouslySetInnerHTML={{ __html: "@keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } } @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } .animate-floatSlow { animation: floatSlow 4s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.5s infinite; }" }} />

```
  {bannerNotice && (
    <div className="fixed top-28 right-5 z-[95] rounded-xl border border-slate-200 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
        <span>{bannerNotice}</span>
      </div>
    </div>
  )}

  <div className="sticky top-0 z-50">
    <div className="bg-slate-950 px-4 py-2 text-center text-[11px] sm:text-xs font-semibold tracking-wider text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>
          ⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING
        </span>
        <span className="rounded border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 font-mono text-amber-300">
          {formatClock(countdownSeconds)}
        </span>
      </div>
    </div>

    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5 shrink-0">
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)"
            aria-label="NEXORA GLOBAL"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            <rect width="36" height="36" rx="10" fill="#0F172A" />
            <path
              d="M11 24V12L25 24V12"
              stroke="#059669"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="25" cy="12" r="2.5" fill="#F59E0B" />
          </svg>
          <div className="leading-none">
            <div className="text-sm sm:text-base font-extrabold tracking-tight text-[#0F172A]">
              NEXORA <span className="text-[#059669]">GLOBAL</span>
            </div>
            <div className="mt-0.5 text-[9px] font-bold tracking-widest text-slate-400 uppercase">
              Official Flagship Store
            </div>
          </div>
        </a>

        <div className="hidden md:flex flex-1 max-w-md items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 focus-within:border-[#059669] focus-within:bg-white transition-all duration-300">
          <svg
            className="mr-2 h-4 w-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
            />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Trending Viral Drops..."
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTrackOpen(true)}
            className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
          >
            Account
          </button>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-all duration-300 cursor-pointer"
          >
            <span>Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#059669] px-1.5 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  </div>

  <main id="top">
    <section className="border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#059669] uppercase shadow-2xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
          </span>
          <span>LIVE IN US &amp; GLOBAL WAREHOUSES</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wide text-[#059669] uppercase">
              OFFICIAL FLAGSHIP STORE
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-[#0F172A]">
              Viral Smart Tech That Upgrades Your Everyday Life.
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
              High-demand gadgets engineered for fast daily impact with{" "}
              <span className="font-bold text-[#DC2626]">
                50% OFF EXCLUSIVE FLASH SALE
              </span>{" "}
              pricing and insured tracked shipping.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold text-amber-500">4.98 ★</span>
              <span className="font-medium text-slate-700">
                (2,480+ Verified US &amp; Global Buyers)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("trending-viral-drops");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative overflow-hidden rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span className="relative z-10">
                  Claim 50% OFF Flash Drops
                </span>
                <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </button>
              <button
                type="button"
                onClick={() => setTrackOpen(true)}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                Track Order
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="animate-floatSlow rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-[#DC2626] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  50% OFF FLASH SALE
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]" />
                  </span>
                  <span>In Stock</span>
                </span>
              </div>

              {loadingProducts || !heroDrop ? (
                <div className="space-y-3">
                  <div className="aspect-video w-full rounded-xl bg-slate-100 animate-pulse" />
                  <div className="h-5 w-2/3 rounded bg-slate-100 animate-pulse" />
                  <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
                </div>
              ) : (
                <>
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-950">
                    {heroDrop.video ? (
                      <video
                        src={heroDrop.video}
                        muted
                        autoPlay
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : heroDrop.image ? (
                      <img
                        src={heroDrop.image}
                        alt={heroDrop.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                        NEXORA Flagship
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[#0F172A] line-clamp-1">
                      {heroDrop.title}
                    </h2>
                    <div className="flex items-baseline gap-2 shrink-0">
                      <span className="text-xl font-extrabold text-[#059669]">
                        {"$" + heroDrop.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {"$" + (heroDrop.price * 2).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuickView(heroDrop, true)}
                    className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
                  >
                    <span className="relative z-10">
                      Watch Demo &amp; Buy
                    </span>
                    <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "50% OFF Flash Sale",
            "5–9 Day Tracked Shipping",
            "12-Hour Instant Cancel",
            "7-Day Hassle-Free Return",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-[#0F172A] shadow-2xs hover:border-emerald-300 transition-all duration-300"
            >
              <span className="h-2 w-2 rounded-full bg-[#059669] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section
      id="trending-viral-drops"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-amber-800 uppercase">
            50% OFF EXCLUSIVE FLASH SALE
          </span>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Trending Viral Drops
          </h2>
        </div>

        <div className="flex md:hidden items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Trending Viral Drops..."
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <div className="aspect-square w-full rounded-xl bg-slate-100 animate-pulse" />
              <div className="h-5 w-3/4 rounded bg-slate-100 animate-pulse" />
              <div className="h-4 w-1/3 rounded bg-slate-100 animate-pulse" />
              <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
            </div>
          ))}
        </div>
      ) : filteredDrops.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center">
          <p className="text-base font-semibold text-[#0F172A]">
            No viral drops matched your search.
          </p>
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="mt-4 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            Show All Drops
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDrops.map((prod) => (
            <article
              key={prod.id}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
            >
              <div
                onClick={() => openQuickView(prod, false)}
                className="relative aspect-square w-full overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC] cursor-pointer"
              >
                {prod.image ? (
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    NEXORA Gadget
                  </div>
                )}

                <span className="absolute top-2.5 left-2.5 rounded-md bg-[#DC2626] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase">
                  SAVE 50%
                </span>

                {prod.video && (
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-bold text-white">
                    ▶ Video Demo
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                    <span className="h-2 w-2 rounded-full bg-[#059669]" />
                    In Stock
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] line-clamp-2">
                    {prod.title}
                  </h3>
                  <div className="flex items-baseline gap-2 pt-0.5">
                    <span className="text-xl font-extrabold text-[#0F172A]">
                      {"$" + prod.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      {"$" + (prod.price * 2).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openQuickView(prod, false)}
                      className="rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => addItemToCart(prod)}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition-all duration-300 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => startDirectBuy(prod)}
                    className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
                  >
                    <span className="relative z-10">
                      Buy Now — 50% OFF
                    </span>
                    <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>

    <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <div className="text-xs font-extrabold tracking-wider text-[#059669] uppercase">
            Verified Reviews
          </div>
          <h2 className="mt-1 text-3xl font-extrabold text-[#0F172A]">
            Trusted By Everyday Buyers
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              buyer: "Hannah D.",
              place: "Seattle, WA",
              title: "Crisp finish and works right out of the box.",
              quote:
                "Ordered during the 50% OFF EXCLUSIVE FLASH SALE and received tracked delivery smoothly.",
            },
            {
              buyer: "Daniel K.",
              place: "Manchester, UK",
              title: "Fast 24/7 Live AI Concierge response.",
              quote:
                "Checked shipping details in seconds and got my order right on schedule.",
            },
            {
              buyer: "Elena M.",
              place: "Amsterdam, Netherlands",
              title: "Great viral value at half price.",
              quote:
                "Looks identical to the video demo and feels great in daily use.",
            },
          ].map((rev) => (
            <div
              key={rev.buyer}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:-translate-y-1 hover:shadow-lg transition-all duration-300 space-y-4"
            >
              <div className="space-y-2">
                <div className="text-sm text-amber-500">★★★★★</div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {rev.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {rev.quote}
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 text-xs">
                <span className="font-bold text-[#0F172A]">
                  {rev.buyer}
                </span>
                <span className="text-slate-400">{" • " + rev.place}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>

  <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="text-base font-extrabold text-[#0F172A]">
            NEXORA <span className="text-[#059669]">GLOBAL</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            nexora-shop-us.vercel.app • Official Flagship Store
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs font-semibold text-slate-600">
          <button
            type="button"
            onClick={() => setPolicyType("shipping")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            Shipping Policy
          </button>
          <button
            type="button"
            onClick={() => setPolicyType("cancel")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            12-Hour Cancel
          </button>
          <button
            type="button"
            onClick={() => setPolicyType("return")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            7-Day Return
          </button>
          <button
            type="button"
            onClick={() => setPolicyType("privacy")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-100 pt-6 text-center sm:text-left text-xs text-slate-400">
        © 2026 NEXORA GLOBAL
      </div>
    </div>
  </footer>

  {quickViewItem && (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xl transition-all duration-300">
        <button
          type="button"
          onClick={() => setQuickViewItem(null)}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="aspect-square w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
              {quickViewItem.video && galleryIndex === -1 ? (
                <video
                  src={quickViewItem.video}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={quickViewMedia}
                  alt={quickViewItem.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {quickViewItem.video && (
                <button
                  type="button"
                  onClick={() => setGalleryIndex(-1)}
                  className={
                    "h-14 w-16 rounded-xl border text-[11px] font-bold cursor-pointer " +
                    (galleryIndex === -1
                      ? "border-[#059669] bg-emerald-50 text-[#059669]"
                      : "border-slate-200 bg-[#F8FAFC] text-slate-700")
                  }
                >
                  ▶ Video
                </button>
              )}
              {quickViewItem.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl + "-" + String(idx)}
                  type="button"
                  onClick={() => setGalleryIndex(idx)}
                  className={
                    "h-14 w-14 overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer " +
                    (galleryIndex === idx
                      ? "border-[#059669] scale-105"
                      : "border-slate-200 opacity-75 hover:opacity-100")
                  }
                >
                  <img
                    src={imgUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                </span>
                <span>
                  {String(shoppersCount) +
                    " shoppers viewing this right now"}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-[#0F172A]">
                {quickViewItem.title}
              </h3>

              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold text-[#059669]">
                  {"$" + quickViewItem.price.toFixed(2)}
                </span>
                <span className="text-base text-slate-400 line-through">
                  {"$" + (quickViewItem.price * 2).toFixed(2)}
                </span>
                <span className="rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-bold text-[#DC2626]">
                  50% OFF EXCLUSIVE FLASH SALE
                </span>
              </div>

              <div className="flex gap-4 border-b border-slate-200 pt-2">
                <button
                  type="button"
                  onClick={() => setInfoTab("overview")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (infoTab === "overview"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setInfoTab("specs")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (infoTab === "specs"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Specs
                </button>
                <button
                  type="button"
                  onClick={() => setInfoTab("reviews")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (infoTab === "reviews"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Verified Reviews
                </button>
              </div>

              <div className="min-h-[115px] pt-1 text-sm text-slate-600 leading-relaxed">
                {infoTab === "overview" && <p>{quickViewItem.description}</p>}
                {infoTab === "specs" && (
                  <ul className="list-disc space-y-1.5 pl-4">
                    <li>Studio-tested build &amp; fast setup</li>
                    <li>5–9 Day Tracked Shipping on supported countries</li>
                    <li>12-Hour Instant Cancel &amp; 7-Day Hassle-Free Return</li>
                  </ul>
                )}
                {infoTab === "reviews" && (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                    <div className="text-xs text-amber-500">★★★★★</div>
                    <p className="mt-1 text-xs text-slate-700">
                      &ldquo;Delivered cleanly and works as shown in the demo.&rdquo;
                    </p>
                    <div className="mt-1 text-[10px] text-slate-400">
                      Jordan P. • Verified Buyer
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const targetProd = quickViewItem;
                  setQuickViewItem(null);
                  startDirectBuy(targetProd);
                }}
                className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
              >
                <span className="relative z-10">
                  {"Buy Now — 50% OFF ($" +
                    quickViewItem.price.toFixed(2) +
                    ")"}
                </span>
                <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetProd = quickViewItem;
                  setQuickViewItem(null);
                  addItemToCart(targetProd);
                }}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3 text-sm font-bold text-slate-800 hover:bg-slate-100 transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )}

  {cartDrawerOpen && (
    <div className="fixed inset-0 z-[75] flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-extrabold text-[#0F172A]">
            {"Your Cart (" + String(cartCount) + ")"}
          </h3>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="border-b border-emerald-200 bg-emerald-50 px-5 py-2.5 text-center text-xs font-bold text-[#059669]">
          🎉 50% OFF EXCLUSIVE FLASH SALE + Tracked Shipping Included!
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400">
              Your cart is empty.
            </div>
          ) : (
            cart.map((entry) => (
              <div
                key={entry.product.id}
                className="flex gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
              >
                <img
                  src={entry.product.image}
                  alt={entry.product.title}
                  className="h-16 w-16 rounded-lg bg-white object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="text-sm font-bold text-[#0F172A] line-clamp-1">
                      {entry.product.title}
                    </div>
                    <div className="text-xs font-extrabold text-[#059669]">
                      {"$" + entry.product.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => changeCartQty(entry.product.id, -1)}
                      className="h-7 w-7 rounded-md border border-slate-200 bg-white text-xs font-bold hover:bg-slate-50 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-xs font-bold">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeCartQty(entry.product.id, 1)}
                      className="h-7 w-7 rounded-md border border-slate-200 bg-white text-xs font-bold hover:bg-slate-50 cursor-pointer"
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
          <div className="border-t border-slate-200 bg-[#F8FAFC] p-5 space-y-3">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Flash Sale Savings</span>
              <span className="font-bold text-[#059669]">
                {"−$" + cartSubtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#0F172A]">
              <span>Total</span>
              <span>{"$" + cartSubtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={startBagCheckout}
              className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
            >
              <span className="relative z-10">
                Proceed to Express Checkout
              </span>
              <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </button>
          </div>
        )}
      </div>
    </div>
  )}

  {checkoutOpen && (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
        <button
          type="button"
          onClick={() => setCheckoutOpen(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          ✕
        </button>

        <div>
          <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
            Express Checkout
          </div>
          <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
            Shipping &amp; Order Details
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
          <div className="flex items-center justify-between font-bold text-[#0F172A]">
            <span className="truncate pr-2">
              {checkoutBag
                .map(
                  (i) => i.product.title + " (x" + String(i.quantity) + ")"
                )
                .join(", ")}
            </span>
            <span className="text-[#059669]">
              {"$" + checkoutTotal.toFixed(2)}
            </span>
          </div>
          <div className="mt-1 text-slate-500">
            5–9 Day Tracked Shipping • 50% OFF Applied
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address *"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Phone Number *"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <select
            value={countryChoice}
            onChange={(e) => setCountryChoice(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          >
            {SUPPORTED_COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Other Country">Other Country</option>
          </select>

          {!countrySupported && (
            <div className="rounded-xl border-2 border-[#DC2626] bg-red-50 p-3.5 text-xs font-bold text-[#DC2626]">
              ⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE &amp; Select EU Countries.
            </div>
          )}

          <textarea
            rows={3}
            placeholder="Full Shipping Address *"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
        </div>

        {checkoutAlert && (
          <p className="text-xs font-semibold text-[#DC2626]">
            {checkoutAlert}
          </p>
        )}

        <button
          type="button"
          disabled={!countrySupported || submittingCheckout}
          onClick={submitCheckout}
          className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
        >
          <span className="relative z-10">
            {submittingCheckout
              ? "Submitting Order..."
              : "Continue to Checkout — $" + checkoutTotal.toFixed(2)}
          </span>
          <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        </button>
      </div>
    </div>
  )}

  {trackOpen && (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-2xl">
        <button
          type="button"
          onClick={() => setTrackOpen(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          ✕
        </button>

        <div>
          <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
            Order Lookup
          </div>
          <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
            Track Order
          </h3>
        </div>

        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Enter order email..."
            value={trackEmailInput}
            onChange={(e) => setTrackEmailInput(e.target.value)}
            className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            disabled={trackingLoading}
            onClick={lookupOrder}
            className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {trackingLoading ? "Loading..." : "Track"}
          </button>
        </div>

        {trackingError && (
          <p className="text-xs font-semibold text-[#DC2626]">
            {trackingError}
          </p>
        )}

        {trackingSearched && trackedList.length === 0 && !trackingError && (
          <p className="text-sm text-slate-500">
            No orders found for that email address.
          </p>
        )}

        <div className="space-y-3">
          {trackedList.map((ord, idx) => (
            <div
              key={ord.id + "-" + String(idx)}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs space-y-1.5"
            >
              <div className="flex items-center justify-between font-bold">
                <span className="text-[#0F172A]">{"Order: " + ord.id}</span>
                <span className="text-[#059669]">{ord.status}</span>
              </div>
              <div className="font-semibold text-slate-800">
                {ord.product}
              </div>
              <div className="text-slate-600">
                {"Price: $" + ord.price + " • Tracking: " + ord.tracking}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )}

  {accountOpen && (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-2xl">
        <button
          type="button"
          onClick={() => setAccountOpen(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          ✕
        </button>

        {!activeUser ? (
          <div className="space-y-4">
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
                Account
              </div>
              <h3 className="mt-0.5 text-2xl font-extrabold text-[#0F172A]">
                {authMode === "login" ? "Sign In" : "Create Account"}
              </h3>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setAccountError("");
                }}
                className={
                  "flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer " +
                  (authMode === "login"
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 text-slate-600")
                }
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setAccountError("");
                }}
                className={
                  "flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer " +
                  (authMode === "signup"
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 text-slate-600")
                }
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-3">
              {authMode === "signup" && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={accountNameInput}
                  onChange={(e) => setAccountNameInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
                />
              )}
              <input
                type="email"
                placeholder="Email Address"
                value={accountEmailInput}
                onChange={(e) => setAccountEmailInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
              />
              <input
                type="password"
                placeholder="Password"
                value={accountPasswordInput}
                onChange={(e) => setAccountPasswordInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
              />
            </div>

            {accountError && (
              <p className="text-xs font-semibold text-[#DC2626]">
                {accountError}
              </p>
            )}

            <button
              type="button"
              onClick={submitAccountAuth}
              className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <span className="relative z-10">
                {authMode === "login" ? "Sign In" : "Create Account"}
              </span>
              <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">
                  {"My Orders — " + activeUser.name}
                </h3>
                <p className="text-xs text-slate-500">{activeUser.email}</p>
              </div>
              <button
                type="button"
                onClick={signOutAccount}
                className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            {accountOrders.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No orders found yet.
              </p>
            ) : (
              <div className="space-y-3">
                {accountOrders.map((ord) => {
                  const activeOrderStatus =
                    ord.status !== "Cancelled" &&
                    ord.status !== "Return Requested";
                  const orderMs = new Date(ord.date).getTime();
                  const elapsedMs =
                    nowMs > 0 && Number.isFinite(orderMs)
                      ? nowMs - orderMs
                      : -1;

                  const allowCancel12h =
                    activeOrderStatus &&
                    elapsedMs >= 0 &&
                    elapsedMs <= 12 * 3600 * 1000;

                  const allowReturn7d =
                    activeOrderStatus &&
                    elapsedMs > 12 * 3600 * 1000 &&
                    elapsedMs <= 7 * 86400 * 1000;

                  return (
                    <div
                      key={ord.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-[#0F172A]">
                          {ord.id}
                        </span>
                        <span className="font-bold text-[#059669]">
                          {ord.status}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        {ord.product}
                      </div>
                      <div className="text-xs text-slate-600">
                        {"Price: $" +
                          ord.price +
                          " • Tracking: " +
                          ord.tracking}
                      </div>

                      {allowCancel12h && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setReasonInput("");
                              setActionStatusMsg("");
                              setOrderActionModal({
                                action: "cancel",
                                order: ord,
                              });
                            }}
                            className="rounded-lg bg-[#DC2626] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                          >
                            Cancel Order (12h)
                          </button>
                        </div>
                      )}

                      {allowReturn7d && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setReasonInput("");
                              setActionStatusMsg("");
                              setOrderActionModal({
                                action: "return",
                                order: ord,
                              });
                            }}
                            className="rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                          >
                            Return / Refund (7d)
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )}

  {orderActionModal && (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
        <h4 className="text-lg font-extrabold text-[#0F172A]">
          {orderActionModal.action === "cancel"
            ? "Cancel Order (12h)"
            : "Return / Refund (7d)"}
        </h4>
        <p className="text-xs text-slate-500">
          {"Order " +
            orderActionModal.order.id +
            " — " +
            orderActionModal.order.product}
        </p>
        <textarea
          rows={3}
          placeholder="Enter reason..."
          value={reasonInput}
          onChange={(e) => setReasonInput(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
        />
        {actionStatusMsg && (
          <p className="text-xs font-bold text-[#059669]">
            {actionStatusMsg}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOrderActionModal(null)}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            disabled={actionSubmitting}
            onClick={submitOrderAction}
            className="rounded-xl bg-[#059669] px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            {actionSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  )}

  {policyType && (
    <div className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
        <button
          type="button"
          onClick={() => setPolicyType(null)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          ✕
        </button>
        <div>
          <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
            {policyDetails[policyType].badge}
          </div>
          <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
            {policyDetails[policyType].title}
          </h3>
        </div>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          {policyDetails[policyType].lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  )}

  {!socialDismissed && socialVisible && currentSocial && (
    <div className="fixed bottom-5 left-5 z-[60] max-w-xs rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl transition-all duration-500">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#0F172A]">
            <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
            <span>{currentSocial.name + " • " + currentSocial.city}</span>
          </div>
          <div className="mt-0.5 text-slate-500">
            {"Purchased " + currentSocial.ago}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSocialVisible(false);
            setSocialDismissed(true);
          }}
          aria-label="Close popup"
          className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  )}

  <div className="fixed bottom-5 right-5 z-[65]">
    {conciergeOpen && (
      <div className="mb-3 flex h-[420px] w-[320px] sm:w-[350px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between bg-[#0F172A] px-4 py-3 text-white">
          <div>
            <div className="text-xs font-extrabold">
              24/7 Live AI Concierge
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Online</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConciergeOpen(false)}
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-3.5 space-y-2.5 text-xs">
          {chatHistory.map((turn, i) => (
            <div
              key={i}
              className={
                "flex " + (turn.role === "user" ? "justify-end" : "justify-start")
              }
            >
              <div
                className={
                  "max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed " +
                  (turn.role === "user"
                    ? "bg-[#059669] text-white font-medium"
                    : "border border-slate-200 bg-white text-[#0F172A]")
                }
              >
                {turn.text}
              </div>
            </div>
          ))}
          {conciergeSending && (
            <div className="text-[11px] text-slate-400">Thinking...</div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 py-2">
          {[
            "5–9 day shipping info?",
            "12h Cancel & 7d Return",
            "Track my order",
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendConciergeMessage(q)}
              className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:border-[#059669] hover:text-[#059669] transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex gap-2 border-t border-slate-200 bg-white p-2.5">
          <input
            type="text"
            placeholder="Ask 24/7 Live AI Concierge..."
            value={conciergePrompt}
            onChange={(e) => setConciergePrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendConciergeMessage();
            }}
            className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            disabled={conciergeSending}
            onClick={() => sendConciergeMessage()}
            className="rounded-xl bg-[#059669] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    )}

    <button
      type="button"
      onClick={() => setConciergeOpen((prev) => !prev)}
      className="relative overflow-hidden ml-auto flex items-center gap-2 rounded-full bg-[#059669] px-5 py-3.5 text-xs font-bold text-white shadow-lg shadow-emerald-700/30 hover:bg-emerald-700 hover:scale-105 transition-all duration-300 cursor-pointer"
    >
      <span className="relative z-10">24/7 Live AI Concierge</span>
      <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
    </button>
  </div>
</div>

```

);
}
