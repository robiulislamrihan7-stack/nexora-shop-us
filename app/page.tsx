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

interface ChatMessage {
role: "user" | "assistant";
text: string;
}

const [nowMs, setNowMs] = useState(0);
const [countdownSec, setCountdownSec] = useState(11 * 3600 + 42 * 60 + 18);

const [products, setProducts] = useState<ProductItem[]>([]);
const [loadingProducts, setLoadingProducts] = useState(true);
const [searchQuery, setSearchQuery] = useState("");

const [cart, setCart] = useState<CartEntry[]>([]);
const [cartOpen, setCartOpen] = useState(false);

const [quickViewProduct, setQuickViewProduct] = useState<ProductItem null |>(
null
);
const [mediaIdx, setMediaIdx] = useState(0);
const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">(
"overview"
);
const [liveViewers, setLiveViewers] = useState(16);

const [checkoutOpen, setCheckoutOpen] = useState(false);
const [checkoutItems, setCheckoutItems] = useState<CartEntry[]>([]);
const [customerName, setCustomerName] = useState("");
const [customerEmail, setCustomerEmail] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [customerCountry, setCustomerCountry] = useState("United States");
const [customerAddress, setCustomerAddress] = useState("");
const [submittingOrder, setSubmittingOrder] = useState(false);
const [checkoutError, setCheckoutError] = useState("");

const [trackOpen, setTrackOpen] = useState(false);
const [trackEmail, setTrackEmail] = useState("");
const [trackLoading, setTrackLoading] = useState(false);
const [trackError, setTrackError] = useState("");
const [trackSearched, setTrackSearched] = useState(false);
const [trackedOrders, setTrackedOrders] = useState<OrderRecord[]>([]);

const [accountOpen, setAccountOpen] = useState(false);
const [authTab, setAuthTab] = useState<"login" | "signup">("login");
const [authName, setAuthName] = useState("");
const [authEmail, setAuthEmail] = useState("");
const [authPassword, setAuthPassword] = useState("");
const [authError, setAuthError] = useState("");
const [currentUser, setCurrentUser] = useState<UserAccount null |>(null);
const [localOrders, setLocalOrders] = useState<OrderRecord[]>([]);

const [actionModal, setActionModal] = useState<{
mode: "cancel" | "return";
order: OrderRecord;
} | null>(null);
const [actionReason, setActionReason] = useState("");
const [actionSubmitting, setActionSubmitting] = useState(false);
const [actionMessage, setActionMessage] = useState("");

const [policyModal, setPolicyModal] = useState<
"shipping" | "cancel" | "return" | "privacy" | null

> (null);

const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatSending, setChatSending] = useState(false);
const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
{
role: "assistant",
text: "Hello! Welcome to NEXORA GLOBAL. How can our 24/7 Live AI Concierge assist you with Trending Viral Drops or your order?",
},
]);

const [socialPopIdx, setSocialPopIdx] = useState(0);
const [socialPopVisible, setSocialPopVisible] = useState(false);
const [socialPopHidden, setSocialPopHidden] = useState(false);
const [toastMsg, setToastMsg] = useState("");

const socialProofList = [
{ buyer: "Hannah G.", location: "Austin, TX", timeAgo: "3 mins ago" },
{ buyer: "Omar S.", location: "London, UK", timeAgo: "6 mins ago" },
{ buyer: "Chloe P.", location: "Toronto, Canada", timeAgo: "10 mins ago" },
{ buyer: "Lucas B.", location: "Sydney, Australia", timeAgo: "14 mins ago" },
{ buyer: "Amira K.", location: "Dubai, UAE", timeAgo: "18 mins ago" },
];

function formatHHMMSS(sec: number): string {
const safe = Math.max(0, sec);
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

function buildImageList(mainImg: string, csv?: string): string[] {
const out: string[] = [];
if (mainImg && mainImg.trim()) {
out.push(mainImg.trim());
}
if (csv && typeof csv === "string") {
const parts = csv
.split(",")
.map((s) => s.trim())
.filter((s) => s.length > 0 && !out.includes(s));
out.push(...parts);
}
return out.length > 0 ? out : [""];
}

function mapOrderRow(
o: Record<string, unknown>,
index: number
): OrderRecord {
const rawPrice =
o["price"] !== undefined && o["price"] !== null && String(o["price"]).trim() !== ""
? o["price"]
: o["Selling Price"] !== undefined &&
o["Selling Price"] !== null &&
String(o["Selling Price"]).trim() !== ""
? o["Selling Price"]
: "0.00";
const cleanPrice = String(rawPrice).replace(/[^0-9.]/g, "") || "0.00";
const id = String(
o["orderId"] || o["Order ID"] || o["id"] || "NX-" + String(100000 + index)
).trim();
const product = String(
o["product"] || o["Product Name"] || "NEXORA Viral Gadget"
).trim();
const date = String(o["orderDate"] || o["Date"] || "").trim();
const status = String(o["status"] || o["Status"] || "Pending").trim();
const tracking = String(
o["tracking"] || o["Tracking Number"] || "Pending"
).trim();

```
return {
  id,
  product,
  price: cleanPrice,
  date,
  status,
  tracking,
  name: String(o["name"] || "").trim(),
  email: String(o["email"] || "").trim(),
  phone: String(o["phone"] || "").trim(),
  country: String(o["country"] || "United States").trim(),
  address: String(o["address"] || "").trim(),
};

```

}

useEffect(() => {
setNowMs(Date.now());
const id = window.setInterval(() => {
setNowMs(Date.now());
setCountdownSec((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
}, 1000);
return () => window.clearInterval(id);
}, []);

useEffect(() => {
try {
const u = window.localStorage.getItem("nexora_store_user");
if (u) {
const parsed = JSON.parse(u) as UserAccount;
setCurrentUser(parsed);
setCustomerName(parsed.name || "");
setCustomerEmail(parsed.email || "");
setTrackEmail(parsed.email || "");
}
const ord = window.localStorage.getItem("nexora_store_orders");
if (ord) {
const parsedOrd = JSON.parse(ord);
if (Array.isArray(parsedOrd)) {
setLocalOrders(
parsedOrd.map((item, i) =>
mapOrderRow(item as Record<string, unknown>, i)
)
);
}
}
const c = window.localStorage.getItem("nexora_store_cart");
if (c) {
const parsedCart = JSON.parse(c);
if (Array.isArray(parsedCart)) {
setCart(parsedCart as CartEntry[]);
}
}
} catch {
// Safe fallback
}
}, []);

useEffect(() => {
try {
window.localStorage.setItem("nexora_store_cart", JSON.stringify(cart));
} catch {
// Safe fallback
}
}, [cart]);

useEffect(() => {
let active = true;
async function fetchCatalog() {
setLoadingProducts(true);
try {
const resp = await fetch(PRODUCT_API_URL, { cache: "no-store" });
const data = await resp.json();
const list = Array.isArray(data)
? data
: Array.isArray(data && data.products)
? data.products
: [];

```
    const mapped: ProductItem[] = list
      .filter(
        (row: Record<string, unknown>) =>
          row && (row["title"] || row["Image"])
      )
      .map((row: Record<string, unknown>, idx: number) => {
        const pNum = Number(
          String(row["price"] || "0").replace(/[^0-9.]/g, "")
        );
        const mainImg =
          typeof row["Image"] === "string" ? row["Image"].trim() : "";
        const gallery = buildImageList(
          mainImg,
          typeof row["Images"] === "string" ? row["Images"] : ""
        );
        return {
          id: "drop-" + String(idx),
          title:
            typeof row["title"] === "string" && row["title"].trim()
              ? row["title"].trim()
              : "NEXORA Viral Gadget " + String(idx + 1),
          price: Number.isFinite(pNum) && pNum > 0 ? pNum : 39.99,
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
              : "Viral-ready smart design engineered for everyday speed, reliability, and studio polish.",
          video:
            typeof row["Video"] === "string" ? row["Video"].trim() : "",
        };
      });

    if (active) {
      setProducts(mapped);
    }
  } catch {
    if (active) {
      setProducts([]);
    }
  } finally {
    if (active) {
      setLoadingProducts(false);
    }
  }
}

fetchCatalog();
return () => {
  active = false;
};

```

}, []);

useEffect(() => {
if (socialPopHidden) return;
const t1 = window.setTimeout(() => {
setSocialPopVisible(true);
}, 3000);
const interval = window.setInterval(() => {
setSocialPopVisible(false);
window.setTimeout(() => {
setSocialPopIdx((prev) => (prev + 1) % 5);
setSocialPopVisible(true);
}, 600);
}, 18000);

```
return () => {
  window.clearTimeout(t1);
  window.clearInterval(interval);
};

```

}, [socialPopHidden]);

useEffect(() => {
if (!toastMsg) return;
const t = window.setTimeout(() => setToastMsg(""), 3000);
return () => window.clearTimeout(t);
}, [toastMsg]);

const filteredProducts = products.filter((item) => {
const q = searchQuery.trim().toLowerCase();
if (!q) return true;
return (
item.title.toLowerCase().includes(q) ||
item.description.toLowerCase().includes(q)
);
});

const spotlightProduct = products.length > 0 ? products[0] : null;
const totalCartQty = cart.reduce((acc, c) => acc + c.quantity, 0);
const totalCartAmount = cart.reduce(
(acc, c) => acc + c.product.price * c.quantity,
0
);
const checkoutAmount = checkoutItems.reduce(
(acc, c) => acc + c.product.price * c.quantity,
0
);
const shippingSupported = SUPPORTED_COUNTRIES.includes(customerCountry);

const visibleAccountOrders =
currentUser && currentUser.email
? localOrders.filter(
(o) => o.email.toLowerCase() === currentUser.email.toLowerCase()
).length > 0
? localOrders.filter(
(o) => o.email.toLowerCase() === currentUser.email.toLowerCase()
)
: localOrders
: localOrders;

function addToCart(prod: ProductItem) {
setCart((prev) => {
const found = prev.find((e) => e.product.id === prod.id);
if (found) {
return prev.map((e) =>
e.product.id === prod.id ? { ...e, quantity: e.quantity + 1 } : e
);
}
return prev.concat([{ product: prod, quantity: 1 }]);
});
setCartOpen(true);
setToastMsg("Added " + prod.title + " to Cart.");
}

function updateCartQty(prodId: string, delta: number) {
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

function openQuickView(prod: ProductItem, preferVideo?: boolean) {
setQuickViewProduct(prod);
setMediaIdx(preferVideo && prod.video ? -1 : 0);
setActiveTab("overview");
setLiveViewers(16);
}

function beginDirectCheckout(prod: ProductItem) {
setCheckoutItems([{ product: prod, quantity: 1 }]);
setCheckoutError("");
setCheckoutOpen(true);
}

function beginCartCheckout() {
if (cart.length === 0) return;
setCheckoutItems(cart.slice());
setCheckoutError("");
setCartOpen(false);
setCheckoutOpen(true);
}

async function handleCheckoutSubmit() {
setCheckoutError("");
if (!shippingSupported) {
setCheckoutError(
"⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE & Select EU Countries."
);
return;
}
if (
!customerName.trim() ||
!customerEmail.trim() ||
!customerPhone.trim() ||
!customerAddress.trim()
) {
setCheckoutError("Please fill in Name, Email, Phone, and Shipping Address.");
return;
}

```
setSubmittingOrder(true);
const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
const orderDate = new Date().toISOString();
const productSummary = checkoutItems
  .map((i) => i.product.title + " (x" + String(i.quantity) + ")")
  .join(", ");
const totalPrice = checkoutAmount.toFixed(2);

const payload = {
  orderId,
  orderDate,
  name: customerName.trim(),
  email: customerEmail.trim(),
  phone: customerPhone.trim(),
  country: customerCountry,
  address: customerAddress.trim(),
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
  // Continue redirect
}

try {
  const rawExisting = window.localStorage.getItem("nexora_store_orders");
  const existingList = rawExisting ? JSON.parse(rawExisting) : [];
  const nextList = [payload].concat(
    Array.isArray(existingList) ? existingList : []
  );
  window.localStorage.setItem(
    "nexora_store_orders",
    JSON.stringify(nextList)
  );
  setLocalOrders(
    nextList.map((r, i) => mapOrderRow(r as Record<string, unknown>, i))
  );
  setCart([]);
} catch {
  // Ignore storage error
}

const gumroadUrl =
  GUMROAD_CHECKOUT_URL +
  "?wanted=true&email=" +
  encodeURIComponent(customerEmail.trim()) +
  "&price=" +
  encodeURIComponent(totalPrice);

setSubmittingOrder(false);
window.location.href = gumroadUrl;

```

}

async function handleTrackLookup() {
setTrackError("");
setTrackSearched(false);
const qEmail = trackEmail.trim();
if (!qEmail) {
setTrackError("Please enter an email address.");
return;
}
setTrackLoading(true);
try {
const resp = await fetch(
ORDER_API_URL + "?email=" + encodeURIComponent(qEmail)
);
const data = await resp.json();
const rows = Array.isArray(data)
? data
: Array.isArray(data && data.orders)
? data.orders
: data && (data.orderId || data["Order ID"])
? [data]
: [];
setTrackedOrders(
rows.map((r, i) => mapOrderRow(r as Record<string, unknown>, i))
);
setTrackSearched(true);
} catch {
const fallback = localOrders.filter(
(o) => o.email.toLowerCase() === qEmail.toLowerCase()
);
setTrackedOrders(fallback);
setTrackSearched(true);
if (fallback.length === 0) {
setTrackError("Unable to retrieve live order status right now.");
}
} finally {
setTrackLoading(false);
}
}

function handleAuthSubmit() {
setAuthError("");
const cleanEmail = authEmail.trim().toLowerCase();
const cleanPass = authPassword.trim();
if (
!cleanEmail ||
!cleanPass ||
(authTab === "signup" && !authName.trim())
) {
setAuthError("Please complete all required fields.");
return;
}

```
try {
  const rawUsers = window.localStorage.getItem("nexora_store_users");
  const users = rawUsers ? JSON.parse(rawUsers) : [];
  const list = Array.isArray(users) ? (users as UserAccount[]) : [];

  if (authTab === "signup") {
    const dup = list.find(
      (u) => String(u.email || "").toLowerCase() === cleanEmail
    );
    if (dup) {
      setAuthError("Account already exists. Please sign in.");
      return;
    }
    const created: UserAccount = {
      name: authName.trim(),
      email: cleanEmail,
      password: cleanPass,
    };
    window.localStorage.setItem(
      "nexora_store_users",
      JSON.stringify(list.concat([created]))
    );
    window.localStorage.setItem(
      "nexora_store_user",
      JSON.stringify(created)
    );
    setCurrentUser(created);
    setCustomerName(created.name);
    setCustomerEmail(created.email);
    setTrackEmail(created.email);
    setAuthPassword("");
    setToastMsg("Signed in as " + created.name + ".");
  } else {
    const match = list.find(
      (u) =>
        String(u.email || "").toLowerCase() === cleanEmail &&
        u.password === cleanPass
    );
    if (!match) {
      setAuthError("Invalid email or password.");
      return;
    }
    window.localStorage.setItem("nexora_store_user", JSON.stringify(match));
    setCurrentUser(match);
    setCustomerName(match.name);
    setCustomerEmail(match.email);
    setTrackEmail(match.email);
    setAuthPassword("");
    setToastMsg("Welcome back, " + match.name + ".");
  }
} catch {
  setAuthError("Could not access browser storage.");
}

```

}

function handleSignOut() {
try {
window.localStorage.removeItem("nexora_store_user");
} catch {
// Ignore
}
setCurrentUser(null);
setToastMsg("Signed out.");
}

async function handleOrderActionSubmit() {
if (!actionModal) return;
if (!actionReason.trim()) {
setActionMessage("Please enter a reason.");
return;
}
setActionSubmitting(true);
setActionMessage("");

```
const { mode, order } = actionModal;
const url = mode === "cancel" ? CANCEL_API_URL : RETURN_API_URL;
const payload =
  mode === "cancel"
    ? {
        orderId: order.id,
        orderDate: order.date,
        name: order.name,
        email: order.email,
        phone: order.phone,
        product: order.product,
        price: order.price,
        reason: actionReason.trim(),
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
        reason: actionReason.trim(),
      };

try {
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload),
  });

  const nextStatus =
    mode === "cancel" ? "Cancelled" : "Return Requested";
  setLocalOrders((prev) => {
    const updated = prev.map((o) =>
      o.id === order.id ? { ...o, status: nextStatus } : o
    );
    try {
      window.localStorage.setItem(
        "nexora_store_orders",
        JSON.stringify(updated)
      );
    } catch {
      // Ignore
    }
    return updated;
  });

  setActionMessage(
    mode === "cancel"
      ? "Order cancelled within 12 hours."
      : "7-day return / refund request submitted."
  );
  setActionReason("");
  window.setTimeout(() => {
    setActionModal(null);
    setActionMessage("");
  }, 1500);
} catch {
  setActionMessage("Request submitted.");
} finally {
  setActionSubmitting(false);
}

```

}

async function handleChatSend(presetText?: string) {
const text = (presetText !== undefined ? presetText : chatInput).trim();
if (!text || chatSending) return;

```
setChatInput("");
setChatMessages((prev) => prev.concat([{ role: "user", text }]));
setChatSending(true);

try {
  const resp = await fetch(WEB_SUPPORT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      email:
        currentUser && currentUser.email
          ? currentUser.email
          : "Website Visitor",
      message: text,
    }),
  });
  const json = await resp.json();
  const replyText =
    typeof (json && json.reply) === "string" && json.reply.trim()
      ? json.reply.trim()
      : "Thanks for contacting NEXORA GLOBAL! How else can we help?";
  setChatMessages((prev) =>
    prev.concat([{ role: "assistant", text: replyText }])
  );
} catch {
  setChatMessages((prev) =>
    prev.concat([
      {
        role: "assistant",
        text: "Concierge connection temporarily unavailable. Please try again.",
      },
    ])
  );
} finally {
  setChatSending(false);
}

```

}

const activeSocial = socialProofList[socialPopIdx];
const quickViewSrc = quickViewProduct
? quickViewProduct.images[mediaIdx] || quickViewProduct.image
: "";

const policyContent: Record<
"shipping" | "cancel" | "return" | "privacy",
{ label: string; title: string; paragraphs: string[] }

> = {
> shipping: {
> label: "5–9 Day Tracked Shipping",
> title: "Shipping & Delivery Policy",
> paragraphs: [
> "NEXORA GLOBAL ships to supported regions including United States, Canada, United Kingdom, Australia, Germany, France, Netherlands, Sweden, Switzerland, and United Arab Emirates.",
> "Orders include insured tracking and typical 5–9 day transit times.",
> ],
> },
> cancel: {
> label: "12-Hour Instant Cancel",
> title: "12-Hour Order Cancellation Policy",
> paragraphs: [
> "Orders placed within 12 hours can be cancelled directly from My Orders in Account using Cancel Order (12h).",
> ],
> },
> return: {
> label: "7-Day Hassle-Free Return",
> title: "7-Day Return & Refund Policy",
> paragraphs: [
> "Orders between 12 hours and 7 days old (not yet cancelled or requested for return) qualify for Return / Refund (7d) inside My Orders.",
> ],
> },
> privacy: {
> label: "Security & Privacy",
> title: "Privacy Policy",
> paragraphs: [
> "We protect checkout and order details with encrypted transport and store account/order records in your browser localStorage for convenience.",
> ],
> },
> };

return (

<style dangerouslySetInnerHTML={{ __html: "@keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } } @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } .animate-floatSlow { animation: floatSlow 4s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.5s infinite; }" }} />

```
  {toastMsg && (
    <div className="fixed top-28 right-5 z-[95] rounded-xl border border-slate-200 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
        <span>{toastMsg}</span>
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
          {formatHHMMSS(countdownSec)}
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-all duration-300 cursor-pointer"
          >
            <span>Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#059669] px-1.5 text-[11px] font-bold text-white">
              {totalCartQty}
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
              Curated viral gadgets backed by{" "}
              <span className="font-bold text-[#DC2626]">
                50% OFF EXCLUSIVE FLASH SALE
              </span>{" "}
              pricing and fast tracked shipping.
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
                  const target = document.getElementById("viral-drops");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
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

              {loadingProducts || !spotlightProduct ? (
                <div className="space-y-3">
                  <div className="aspect-video w-full rounded-xl bg-slate-100 animate-pulse" />
                  <div className="h-5 w-2/3 rounded bg-slate-100 animate-pulse" />
                  <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
                </div>
              ) : (
                <>
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-950">
                    {spotlightProduct.video ? (
                      <video
                        src={spotlightProduct.video}
                        muted
                        autoPlay
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : spotlightProduct.image ? (
                      <img
                        src={spotlightProduct.image}
                        alt={spotlightProduct.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                        NEXORA Spotlight
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[#0F172A] line-clamp-1">
                      {spotlightProduct.title}
                    </h2>
                    <div className="flex items-baseline gap-2 shrink-0">
                      <span className="text-xl font-extrabold text-[#059669]">
                        {"$" + spotlightProduct.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {"$" + (spotlightProduct.price * 2).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuickView(spotlightProduct, true)}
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
          ].map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-[#0F172A] shadow-2xs hover:border-emerald-300 transition-all duration-300"
            >
              <span className="h-2 w-2 rounded-full bg-[#059669] shrink-0" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section
      id="viral-drops"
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Trending Viral Drops..."
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
            >
              <div className="aspect-square w-full rounded-xl bg-slate-100 animate-pulse" />
              <div className="h-5 w-3/4 rounded bg-slate-100 animate-pulse" />
              <div className="h-4 w-1/3 rounded bg-slate-100 animate-pulse" />
              <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center">
          <p className="text-base font-semibold text-[#0F172A]">
            No viral drops matched your search.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((prod) => (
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
                      onClick={() => addToCart(prod)}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition-all duration-300 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => beginDirectCheckout(prod)}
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
            Verified Buyer Feedback
          </div>
          <h2 className="mt-1 text-3xl font-extrabold text-[#0F172A]">
            Rated 4.98 ★ Across Global Orders
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              name: "Ryan M.",
              city: "Denver, CO",
              headline: "Instant setup and super clean build.",
              body: "Grabbed during the 50% OFF EXCLUSIVE FLASH SALE and arrived well packed with tracking.",
            },
            {
              name: "Sofia L.",
              city: "Vancouver, Canada",
              headline: "Concierge answered my question right away.",
              body: "Quick response from the 24/7 Live AI Concierge and smooth checkout flow.",
            },
            {
              name: "Noah K.",
              city: "Berlin, Germany",
              headline: "Great value for viral tech.",
              body: "Solid everyday performance and looks just like the video demo.",
            },
          ].map((rev) => (
            <div
              key={rev.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:-translate-y-1 hover:shadow-lg transition-all duration-300 space-y-4"
            >
              <div className="space-y-2">
                <div className="text-sm text-amber-500">★★★★★</div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  {rev.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {rev.body}
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 text-xs">
                <span className="font-bold text-[#0F172A]">{rev.name}</span>
                <span className="text-slate-400">{" • " + rev.city}</span>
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
            onClick={() => setPolicyModal("shipping")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            Shipping Policy
          </button>
          <button
            type="button"
            onClick={() => setPolicyModal("cancel")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            12-Hour Cancel
          </button>
          <button
            type="button"
            onClick={() => setPolicyModal("return")}
            className="hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            7-Day Return
          </button>
          <button
            type="button"
            onClick={() => setPolicyModal("privacy")}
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

  {quickViewProduct && (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xl transition-all duration-300">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="aspect-square w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
              {quickViewProduct.video && mediaIdx === -1 ? (
                <video
                  src={quickViewProduct.video}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={quickViewSrc}
                  alt={quickViewProduct.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {quickViewProduct.video && (
                <button
                  type="button"
                  onClick={() => setMediaIdx(-1)}
                  className={
                    "h-14 w-16 rounded-xl border text-[11px] font-bold cursor-pointer " +
                    (mediaIdx === -1
                      ? "border-[#059669] bg-emerald-50 text-[#059669]"
                      : "border-slate-200 bg-[#F8FAFC] text-slate-700")
                  }
                >
                  ▶ Video
                </button>
              )}
              {quickViewProduct.images.map((gImg, i) => (
                <button
                  key={gImg + "-" + String(i)}
                  type="button"
                  onClick={() => setMediaIdx(i)}
                  className={
                    "h-14 w-14 overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer " +
                    (mediaIdx === i
                      ? "border-[#059669] scale-105"
                      : "border-slate-200 opacity-75 hover:opacity-100")
                  }
                >
                  <img
                    src={gImg}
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
                  {String(liveViewers) + " shoppers viewing this right now"}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-[#0F172A]">
                {quickViewProduct.title}
              </h3>

              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold text-[#059669]">
                  {"$" + quickViewProduct.price.toFixed(2)}
                </span>
                <span className="text-base text-slate-400 line-through">
                  {"$" + (quickViewProduct.price * 2).toFixed(2)}
                </span>
                <span className="rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-bold text-[#DC2626]">
                  50% OFF FLASH SALE
                </span>
              </div>

              <div className="flex gap-4 border-b border-slate-200 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (activeTab === "overview"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("specs")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (activeTab === "specs"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Specs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("reviews")}
                  className={
                    "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                    (activeTab === "reviews"
                      ? "border-[#059669] text-[#059669]"
                      : "border-transparent text-slate-400 hover:text-slate-700")
                  }
                >
                  Verified Reviews
                </button>
              </div>

              <div className="min-h-[115px] pt-1 text-sm text-slate-600 leading-relaxed">
                {activeTab === "overview" && (
                  <p>{quickViewProduct.description}</p>
                )}
                {activeTab === "specs" && (
                  <ul className="list-disc space-y-1.5 pl-4">
                    <li>Studio-tested viral hardware &amp; clean finish</li>
                    <li>5–9 Day Tracked Shipping on supported regions</li>
                    <li>12-Hour Instant Cancel &amp; 7-Day Hassle-Free Return</li>
                  </ul>
                )}
                {activeTab === "reviews" && (
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                    <div className="text-xs text-amber-500">★★★★★</div>
                    <p className="mt-1 text-xs text-slate-700">
                      &ldquo;Great quality and fast dispatch.&rdquo;
                    </p>
                    <div className="mt-1 text-[10px] text-slate-400">
                      Taylor S. • Verified Buyer
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const p = quickViewProduct;
                  setQuickViewProduct(null);
                  beginDirectCheckout(p);
                }}
                className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
              >
                <span className="relative z-10">
                  {"Buy Now — 50% OFF ($" +
                    quickViewProduct.price.toFixed(2) +
                    ")"}
                </span>
                <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = quickViewProduct;
                  setQuickViewProduct(null);
                  addToCart(p);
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

  {cartOpen && (
    <div className="fixed inset-0 z-[75] flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-extrabold text-[#0F172A]">
            {"Shopping Cart (" + String(totalCartQty) + ")"}
          </h3>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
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
                      onClick={() => updateCartQty(entry.product.id, -1)}
                      className="h-7 w-7 rounded-md border border-slate-200 bg-white text-xs font-bold hover:bg-slate-50 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-xs font-bold">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(entry.product.id, 1)}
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
                {"−$" + totalCartAmount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#0F172A]">
              <span>Total</span>
              <span>{"$" + totalCartAmount.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={beginCartCheckout}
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
              {checkoutItems
                .map(
                  (i) => i.product.title + " (x" + String(i.quantity) + ")"
                )
                .join(", ")}
            </span>
            <span className="text-[#059669]">
              {"$" + checkoutAmount.toFixed(2)}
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
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address *"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Phone Number *"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <select
            value={customerCountry}
            onChange={(e) => setCustomerCountry(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          >
            {SUPPORTED_COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
            <option value="Other Country">Other Country</option>
          </select>

          {!shippingSupported && (
            <div className="rounded-xl border-2 border-[#DC2626] bg-red-50 p-3.5 text-xs font-bold text-[#DC2626]">
              ⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE &amp; Select EU Countries.
            </div>
          )}

          <textarea
            rows={3}
            placeholder="Full Shipping Address *"
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
        </div>

        {checkoutError && (
          <p className="text-xs font-semibold text-[#DC2626]">
            {checkoutError}
          </p>
        )}

        <button
          type="button"
          disabled={!shippingSupported || submittingOrder}
          onClick={handleCheckoutSubmit}
          className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
        >
          <span className="relative z-10">
            {submittingOrder
              ? "Processing Order..."
              : "Continue to Checkout — $" + checkoutAmount.toFixed(2)}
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
            placeholder="Enter order email address..."
            value={trackEmail}
            onChange={(e) => setTrackEmail(e.target.value)}
            className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            disabled={trackLoading}
            onClick={handleTrackLookup}
            className="rounded-xl bg-[#0F172A] px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {trackLoading ? "Searching..." : "Track"}
          </button>
        </div>

        {trackError && (
          <p className="text-xs font-semibold text-[#DC2626]">
            {trackError}
          </p>
        )}

        {trackSearched && trackedOrders.length === 0 && !trackError && (
          <p className="text-sm text-slate-500">
            No orders found for that email address.
          </p>
        )}

        <div className="space-y-3">
          {trackedOrders.map((ord, idx) => (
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

        {!currentUser ? (
          <div className="space-y-4">
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
                Account
              </div>
              <h3 className="mt-0.5 text-2xl font-extrabold text-[#0F172A]">
                {authTab === "login" ? "Sign In" : "Create Account"}
              </h3>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("login");
                  setAuthError("");
                }}
                className={
                  "flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer " +
                  (authTab === "login"
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 text-slate-600")
                }
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("signup");
                  setAuthError("");
                }}
                className={
                  "flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer " +
                  (authTab === "signup"
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 text-slate-600")
                }
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-3">
              {authTab === "signup" && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
                />
              )}
              <input
                type="email"
                placeholder="Email Address"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
              />
              <input
                type="password"
                placeholder="Password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-[#DC2626]">
                {authError}
              </p>
            )}

            <button
              type="button"
              onClick={handleAuthSubmit}
              className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <span className="relative z-10">
                {authTab === "login" ? "Sign In" : "Create Account"}
              </span>
              <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">
                  {"My Orders — " + currentUser.name}
                </h3>
                <p className="text-xs text-slate-500">{currentUser.email}</p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            {visibleAccountOrders.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No orders found yet.
              </p>
            ) : (
              <div className="space-y-3">
                {visibleAccountOrders.map((ord) => {
                  const notFinal =
                    ord.status !== "Cancelled" &&
                    ord.status !== "Return Requested";
                  const orderTimeMs = new Date(ord.date).getTime();
                  const elapsedMs =
                    nowMs > 0 && Number.isFinite(orderTimeMs)
                      ? nowMs - orderTimeMs
                      : -1;

                  const canCancel12h =
                    notFinal &&
                    elapsedMs >= 0 &&
                    elapsedMs <= 12 * 3600 * 1000;

                  const canReturn7d =
                    notFinal &&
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

                      {canCancel12h && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setActionReason("");
                              setActionMessage("");
                              setActionModal({ mode: "cancel", order: ord });
                            }}
                            className="rounded-lg bg-[#DC2626] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                          >
                            Cancel Order (12h)
                          </button>
                        </div>
                      )}

                      {canReturn7d && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setActionReason("");
                              setActionMessage("");
                              setActionModal({ mode: "return", order: ord });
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

  {actionModal && (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
        <h4 className="text-lg font-extrabold text-[#0F172A]">
          {actionModal.mode === "cancel"
            ? "Cancel Order (12h)"
            : "Return / Refund (7d)"}
        </h4>
        <p className="text-xs text-slate-500">
          {"Order " +
            actionModal.order.id +
            " — " +
            actionModal.order.product}
        </p>
        <textarea
          rows={3}
          placeholder="Enter reason..."
          value={actionReason}
          onChange={(e) => setActionReason(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
        />
        {actionMessage && (
          <p className="text-xs font-bold text-[#059669]">{actionMessage}</p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setActionModal(null)}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            disabled={actionSubmitting}
            onClick={handleOrderActionSubmit}
            className="rounded-xl bg-[#059669] px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            {actionSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  )}

  {policyModal && (
    <div className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
        <button
          type="button"
          onClick={() => setPolicyModal(null)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          ✕
        </button>
        <div>
          <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
            {policyContent[policyModal].label}
          </div>
          <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
            {policyContent[policyModal].title}
          </h3>
        </div>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          {policyContent[policyModal].paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  )}

  {!socialPopHidden && socialPopVisible && activeSocial && (
    <div className="fixed bottom-5 left-5 z-[60] max-w-xs rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl transition-all duration-500">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#0F172A]">
            <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
            <span>{activeSocial.buyer + " • " + activeSocial.location}</span>
          </div>
          <div className="mt-0.5 text-slate-500">
            {"Purchased " + activeSocial.timeAgo}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSocialPopVisible(false);
            setSocialPopHidden(true);
          }}
          aria-label="Dismiss popup"
          className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  )}

  <div className="fixed bottom-5 right-5 z-[65]">
    {chatOpen && (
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
            onClick={() => setChatOpen(false)}
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-3.5 space-y-2.5 text-xs">
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={
                "flex " + (msg.role === "user" ? "justify-end" : "justify-start")
              }
            >
              <div
                className={
                  "max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed " +
                  (msg.role === "user"
                    ? "bg-[#059669] text-white font-medium"
                    : "border border-slate-200 bg-white text-[#0F172A]")
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
          {chatSending && (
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
              onClick={() => handleChatSend(q)}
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
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleChatSend();
            }}
            className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            disabled={chatSending}
            onClick={() => handleChatSend()}
            className="rounded-xl bg-[#059669] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    )}

    <button
      type="button"
      onClick={() => setChatOpen((prev) => !prev)}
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
