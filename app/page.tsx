"use client";
import React, { useState, useEffect } from "react";

const SCRIPT_HOST = "https://" + "script" + "." + "google" + "." + "com/macros/s/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbwME33-8N1O7SJISBe9_lFFkfmVVIV_aI3qhCYOJMKP5KNXNSFnRk9oKrRDLCGz_zPI/exec";
const GUMROAD_CHECKOUT_URL = "https://" + "nexora325" + "." + "gumroad" + "." + "com/l/hgact";
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

const SUPPORTED_COUNTRIES = [
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
  "Austria",
  "Switzerland",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Ireland",
  "Poland",
  "Portugal",
  "Greece",
  "Czech Republic",
  "Other European Country"
];

const getShippingInfo = (country: string) => {
  if (country === "United States") return { lang: "EN", courier: "USPS / UPS Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 };
  if (country === "United Kingdom" || country === "Ireland") return { lang: "EN", courier: "Royal Mail / DPD Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 };
  if (country === "Germany" || country === "Austria" || country === "Switzerland") return { lang: "DE", courier: "DHL / Hermes Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 };
  if (country === "France" || country === "Belgium") return { lang: "FR", courier: "La Poste / Colissimo Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 };
  if (country === "Spain") return { lang: "ES", courier: "Correos / DHL Express", days: "9–14 Business Days", minDays: 11, maxDays: 18 };
  return { lang: "EN", courier: "DHL / DPD Europe Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 };
};

const LANG_TEXT: any = {
  EN: {
    flashPrefix: "50% OFF FLASH SALE • USA & ALL EUROPE TRACKED SHIPPING • ENDS IN ",
    heroBadge: "USA & ALL EUROPE FLAGSHIP • VIRAL SMART TECH",
    heroTitle: "Next-Gen Smart Tech. Engineered to Amaze.",
    heroSub: "Viral-tested essentials at 50% OFF with 8–14 business day insured tracked delivery across the United States & All of Europe.",
    heroCta: "Claim 50% OFF Flash Drops",
    trackBtn: "Track Order",
    accountBtn: "My Orders",
    buyNow: "Buy Now",
    quickView: "Quick View",
    chatTitle: "24/7 Live Support",
    chatPlaceholder: "Ask anything in your language..."
  },
  DE: {
    flashPrefix: "50% RABATT FLASH-SALE • USA & EUROPA VERSAND • ENDET IN ",
    heroBadge: "USA & EUROPA FLAGSHIP • VIRALE SMART-TECH",
    heroTitle: "Smarte Technik der nächsten Generation.",
    heroSub: "Viral getestete Essentials mit 50% Rabatt und versichertem Tracking-Versand in 8–14 Werktagen.",
    heroCta: "50% Rabatt sichern",
    trackBtn: "Sendung verfolgen",
    accountBtn: "Meine Bestellungen",
    buyNow: "Jetzt kaufen",
    quickView: "Details",
    chatTitle: "24/7 Live-Support",
    chatPlaceholder: "Schreiben Sie auf Deutsch..."
  },
  FR: {
    flashPrefix: "VENTE FLASH -50% • LIVRAISON SUIVIE USA & EUROPE • FIN DANS ",
    heroBadge: "BOUTIQUE OFFICIELLE USA & EUROPE • TECH VIRALE",
    heroTitle: "La Tech Intelligente Nouvelle Génération.",
    heroSub: "Produits viraux à -50% avec livraison suivie et assurée en 8 à 14 jours ouvrés aux États-Unis et en Europe.",
    heroCta: "Profiter des -50%",
    trackBtn: "Suivre commande",
    accountBtn: "Mes commandes",
    buyNow: "Acheter",
    quickView: "Aperçu",
    chatTitle: "Support en direct 24/7",
    chatPlaceholder: "Posez votre question en français..."
  },
  ES: {
    flashPrefix: "VENTA FLASH 50% DTO • ENVÍO RASTREADO EE.UU. Y EUROPA • TERMINA EN ",
    heroBadge: "TIENDA OFICIAL EE.UU. Y EUROPA • TECH VIRAL",
    heroTitle: "Tecnología Inteligente de Nueva Generación.",
    heroSub: "Esenciales virales con 50% de descuento y envío asegurado con seguimiento en 8–14 días hábiles.",
    heroCta: "Reclamar 50% DTO",
    trackBtn: "Rastrear pedido",
    accountBtn: "Mis pedidos",
    buyNow: "Comprar ahora",
    quickView: "Vista rápida",
    chatTitle: "Soporte en vivo 24/7",
    chatPlaceholder: "Escribe tu pregunta en español..."
  }
};

const REVIEW_POOL = [
  { name: "Marcus T.", city: "Seattle, USA", timeAgo: "Just now", comment: "Ordered during the 50% OFF drop. Arrived in 8 days via USPS and works way better than expected!" },
  { name: "Lukas M.", city: "Berlin, Germany", timeAgo: "1 min ago", comment: "Super schnelle Lieferung mit DHL Tracking und erstklassige Qualität. Absolut empfehlenswert!" },
  { name: "Camille D.", city: "Paris, France", timeAgo: "3 mins ago", comment: "Livraison suivie rapide avec Colissimo et qualité digne d'une grande marque." },
  { name: "Chloe B.", city: "London, UK", timeAgo: "5 mins ago", comment: "Tracked Royal Mail updates every step of the way. Already ordered a second one!" },
  { name: "Marco R.", city: "Milan, Italy", timeAgo: "8 mins ago", comment: "Arrived ahead of schedule in Milan. Sleek design and unbeatable 50% OFF value." },
  { name: "Sofia G.", city: "Madrid, Spain", timeAgo: "11 mins ago", comment: "Excelente producto y seguimiento perfecto hasta Madrid. Muy satisfecha!" },
  { name: "Bram V.", city: "Amsterdam, Netherlands", timeAgo: "15 mins ago", comment: "Clean packaging, fast EU delivery, and super helpful 24/7 live support." },
  { name: "Astrid L.", city: "Stockholm, Sweden", timeAgo: "19 mins ago", comment: "Works straight out of the box and looks amazing on my desk setup." },
  { name: "Noah K.", city: "Austin, USA", timeAgo: "24 mins ago", comment: "Grabbed the 2x Duo Pack at checkout. Best tech purchase this year!" },
  { name: "Elena W.", city: "Zurich, Switzerland", timeAgo: "30 mins ago", comment: "Top-tier build quality and smooth tracked delivery to Switzerland." }
];

const RECENT_PURCHASES = [
  { name: "Daniel M.", city: "New York, USA", time: "2 mins ago" },
  { name: "Hannah K.", city: "Munich, Germany", time: "4 mins ago" },
  { name: "Julien R.", city: "Lyon, France", time: "6 mins ago" },
  { name: "Oliver P.", city: "Manchester, UK", time: "8 mins ago" },
  { name: "Giulia B.", city: "Rome, Italy", time: "10 mins ago" },
  { name: "Carlos S.", city: "Barcelona, Spain", time: "13 mins ago" },
  { name: "Sander D.", city: "Rotterdam, Netherlands", time: "16 mins ago" },
  { name: "Maya J.", city: "Chicago, USA", time: "19 mins ago" }
];

const getCleanImage = (raw: any) => {
  const parts = String(raw || "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.startsWith("http"));
  return parts.length > 0 ? parts[0] : "";
};

const getUniqueStats = (title: any, idx: number) => {
  const str = String(title || "NEXORA");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) % 10000;
  }
  const soldCount = 680 + ((hash + (idx + 1) * 373) % 2640);
  const stockLeft = 3 + ((hash + idx * 7) % 8);
  return { sold: soldCount.toLocaleString(), stock: stockLeft };
};
export default function NexoraFlagshipStore() {
  const [lang, setLang] = useState("EN");
  const [products, setProducts] = useState([] as any[]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [nowMs, setNowMs] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(14285);
  const [brandGlide, setBrandGlide] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);

  const [reviews, setReviews] = useState(REVIEW_POOL as any[]);
  const [poolCursor, setPoolCursor] = useState(3);
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [revName, setRevName] = useState("");
  const [revCity, setRevCity] = useState("");
  const [revComment, setRevComment] = useState("");

  const [purchaseIdx, setPurchaseIdx] = useState(0);
  const [showPurchaseToast, setShowPurchaseToast] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null as any);
  const [activeMedia, setActiveMedia] = useState("");
  const [activeIsVideo, setActiveIsVideo] = useState(false);
  const [bundleQty, setBundleQty] = useState(1);

  const [cart, setCart] = useState([] as any[]);
  const [cartOpen, setCartOpen] = useState(false);

  const [checkoutItems, setCheckoutItems] = useState([] as any[]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custCountry, setCustCountry] = useState("United States");
  const [custAddress, setCustAddress] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);

  const [trackOpen, setTrackOpen] = useState(false);
  const [trackQuery, setTrackQuery] = useState("");
  const [trackedOrders, setTrackedOrders] = useState([] as any[]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const [accountOpen, setAccountOpen] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [loginInputEmail, setLoginInputEmail] = useState("");

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "ai",
      text: "Welcome to NEXORA GLOBAL! Ask anything about our 50% OFF Flash Drops, US & Europe tracked shipping, or your order status."
    }
  ] as any[]);

  const [policyModal, setPolicyModal] = useState("");
  const [paymentSuccessOpen, setPaymentSuccessOpen] = useState(false);

  const normalizeOrders = (rawList: any[], targetEmail: string) => {
    const cleanEmail = targetEmail.trim().toLowerCase();
    const mapped = rawList.map((o: any) => ({
      id: String(o.orderId || o["Order ID"] || o.id || "NX-ORDER"),
      product: String(o.product || o["Product Name"] || "NEXORA Smart Tech"),
      price: String(o.price || o["Selling Price"] || o.sellingPrice || "0.00"),
      date: String(o.orderDate || o.Date || o.date || ""),
      status: String(o.status || o.Status || "Pending"),
      tracking: String(o.tracking || o["Tracking Number"] || "Pending"),
      name: String(o.name || o["Customer Name & Email"] || targetEmail),
      email: targetEmail,
      phone: String(o.phone || o.Phone || "")
    }));

    try {
      const localList = JSON.parse(localStorage.getItem("nexora_orders") || "[]");
      localList.forEach((loc: any) => {
        if (
          (!cleanEmail || String(loc.email || "").toLowerCase() === cleanEmail) &&
          !mapped.some((m: any) => m.id === loc.id)
        ) {
          mapped.unshift(loc);
        }
      });
    } catch {
      // ignore
    }
    return mapped;
  };

  const syncOrders = (emailOrId: string) => {
    const q = emailOrId.trim();
    if (!q) {
      setTrackedOrders(normalizeOrders(new Array(), ""));
      return;
    }
    setLoadingOrders(true);
    fetch(ORDER_API_URL + "?email=" + encodeURIComponent(q))
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : new Array();
        setTrackedOrders(normalizeOrders(list, q));
        setLoadingOrders(false);
      })
      .catch(() => {
        setTrackedOrders(normalizeOrders(new Array(), q));
        setLoadingOrders(false);
      });
  };

  useEffect(() => {
    setNowMs(Date.now());
    if (window.location.search.indexOf("payment=success") !== -1) {
      setPaymentSuccessOpen(true);
    }

    const navLang = String(navigator.language || "").toLowerCase();
    if (navLang.startsWith("de")) setLang("DE");
    else if (navLang.startsWith("fr")) setLang("FR");
    else if (navLang.startsWith("es")) setLang("ES");

    const savedEmail = localStorage.getItem("nexora_user_email") || "";
    if (savedEmail) {
      setLoggedInEmail(savedEmail);
      setTrackQuery(savedEmail);
      syncOrders(savedEmail);
    } else {
      setTrackedOrders(normalizeOrders(new Array(), ""));
    }

    const secTimer = setInterval(() => {
      setNowMs(Date.now());
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14400));
    }, 1000);

    const glideTimer = setInterval(() => {
      setBrandGlide((prev) => (prev === 0 ? 1 : 0));
    }, 3500);

    const revTimer = setInterval(() => {
      setPoolCursor((prev) => {
        const nextIdx = (prev + 1) % REVIEW_POOL.length;
        const incoming = {
          name: REVIEW_POOL[nextIdx].name,
          city: REVIEW_POOL[nextIdx].city,
          timeAgo: "Just now",
          comment: REVIEW_POOL[nextIdx].comment
        };
        setReviews((curr) => [incoming, ...curr.slice(0, 11)]);
        return nextIdx;
      });
    }, 5000);

    const firstToast = setTimeout(() => setShowPurchaseToast(true), 4000);
    const toastTimer = setInterval(() => {
      setPurchaseIdx((prev) => (prev + 1) % RECENT_PURCHASES.length);
      setShowPurchaseToast(true);
    }, 12000);

    fetch(PRODUCT_API_URL)
      .then((res) => res.json())
      .then((data) => {
        const rawArr = Array.isArray(data)
          ? data
          : Array.isArray(data && data.products)
          ? data.products
          : Array.isArray(data && data.data)
          ? data.data
          : new Array();
        const normalized = rawArr
          .map((p: any) => ({
            title: p.title || p.Title || p.name || p.Name || "",
            price: p.price || p.Price || p.sellingPrice || "19.99",
            Image: p.Image || p.image || p.Images || p.images || "",
            Images: p.Images || p.images || p.Image || p.image || "",
            Video: p.Video || p.video || "",
            description: p.description || p.Description || "",
            buy_link: p.buy_link || p.link || ""
          }))
          .filter((p: any) => String(p.title).trim() !== "");
        setProducts(normalized);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => {
      clearInterval(secTimer);
      clearInterval(glideTimer);
      clearInterval(revTimer);
      clearTimeout(firstToast);
      clearInterval(toastTimer);
    };
  }, []);
  const formatCountdown = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (
      String(h).padStart(2, "0") +
      ":" +
      String(m).padStart(2, "0") +
      ":" +
      String(s).padStart(2, "0")
    );
  };

  const getBundlePrice = (unitPrice: number, qty: number) => {
    const raw = unitPrice * qty;
    if (qty === 2) return raw * 0.9;
    if (qty >= 3) return raw * 0.85;
    return raw;
  };

  const openQuickView = (item: any) => {
    setSelectedProduct(item);
    setBundleQty(1);
    const vid = String(item.Video || "").trim();
    if (vid.startsWith("http")) {
      setActiveMedia(vid);
      setActiveIsVideo(true);
    } else {
      setActiveMedia(getCleanImage(item.Image || item.Images));
      setActiveIsVideo(false);
    }
  };

  const addToCart = (item: any, qtyToAdd: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((c: any) => c.product.title === item.title);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + qtyToAdd };
        return updated;
      }
      return [...prev, { product: item, qty: qtyToAdd }];
    });
    setCartOpen(true);
  };

  const startDirectCheckout = (items: any[]) => {
    setCheckoutItems(items);
    if (loggedInEmail && !custEmail) setCustEmail(loggedInEmail);
    setCartOpen(false);
    setSelectedProduct(null);
    setCheckoutOpen(true);
  };

  const cartCount = cart.reduce((acc: number, item: any) => acc + item.qty, 0);
  const cartTotal = cart.reduce(
    (acc: number, item: any) => acc + getBundlePrice(Number(item.product.price || 0), item.qty),
    0
  );
  const checkoutTotal = checkoutItems.reduce(
    (acc: number, item: any) => acc + getBundlePrice(Number(item.product.price || 0), item.qty),
    0
  );
  const isCountrySupported = SUPPORTED_COUNTRIES.includes(custCountry);
  const activeShipInfo = getShippingInfo(custCountry);

  const handleOrderSubmit = (e: any) => {
    e.preventDefault();
    if (!isCountrySupported || checkoutItems.length === 0) return;
    setSubmittingOrder(true);

    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toISOString();
    const productSummary = checkoutItems
      .map((c: any) => c.product.title + (c.qty > 1 ? " (x" + c.qty + ")" : ""))
      .join(", ");
    const totalStr = checkoutTotal.toFixed(2);

    const payload = {
      orderId: orderId,
      orderDate: orderDate,
      name: custName,
      email: custEmail,
      phone: custPhone,
      country: custCountry,
      address: custAddress,
      product: productSummary,
      price: totalStr
    };

    try {
      localStorage.setItem("nexora_user_email", custEmail.trim());
      const existingLocal = JSON.parse(localStorage.getItem("nexora_orders") || "[]");
      existingLocal.unshift({
        id: orderId,
        product: productSummary,
        price: totalStr,
        date: orderDate,
        status: "Pending",
        tracking: "Pending",
        name: custName,
        email: custEmail.trim(),
        phone: custPhone
      });
      localStorage.setItem("nexora_orders", JSON.stringify(existingLocal));
    } catch {
      // ignore
    }

    fetch(ORDER_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    }).finally(() => {
      window.location.href =
        GUMROAD_CHECKOUT_URL +
        "?wanted=true&email=" +
        encodeURIComponent(custEmail) +
        "&price=" +
        encodeURIComponent(totalStr);
    });
  };

  const handleCancelOrder = (order: any) => {
    const reason = window.prompt("Reason for cancelling order " + order.id + ":");
    if (!reason) return;
    fetch(CANCEL_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        orderId: order.id,
        orderDate: order.date || new Date().toISOString(),
        name: order.name,
        email: order.email,
        phone: order.phone,
        product: order.product,
        price: order.price,
        reason: reason
      })
    });
    setTrackedOrders((prev) =>
      prev.map((item: any) => (item.id === order.id ? { ...item, status: "Cancelled" } : item))
    );
    window.alert("Instant Cancellation submitted for " + order.id + ".");
  };

  const handleReturnOrder = (order: any) => {
    const reason = window.prompt("Describe issue for 7-Day Post-Delivery Return on " + order.id + ":");
    if (!reason) return;
    fetch(RETURN_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        orderId: order.id,
        orderDate: order.date || new Date().toISOString(),
        name: order.name,
        email: order.email,
        phone: order.phone,
        product: order.product,
        price: order.price,
        type: "Return & Refund",
        reason: reason
      })
    });
    setTrackedOrders((prev) =>
      prev.map((item: any) =>
        item.id === order.id ? { ...item, status: "Return Requested" } : item
      )
    );
    window.alert("Return & Refund request submitted for " + order.id + ".");
  };

  const handleAddReview = (e: any) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    setReviews((prev) => [
      {
        name: revName.trim(),
        city: revCity.trim() || "United States",
        timeAgo: "Just now",
        comment: revComment.trim()
      },
      ...prev
    ]);
    setRevName("");
    setRevCity("");
    setRevComment("");
    setWriteReviewOpen(false);
  };

  const sendChatMessage = (customText?: string) => {
    const msg = (customText || chatInput).trim();
    if (!msg || chatLoading) return;
    setChatMessages((prev) => [...prev, { sender: "user", text: msg }]);
    setChatInput("");
    setChatLoading(true);

    fetch(WEB_SUPPORT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        email: loggedInEmail || "Website Visitor",
        orderId: trackedOrders.length > 0 ? trackedOrders[0].id : "None",
        customerLanguage: lang,
        ownerBotLanguage: "BANGLA_AND_ENGLISH_ONLY",
        translateForOwner: true,
        message: msg
      })
    })
      .then((res) => res.json())
      .then((data) => {
        const reply =
          data && data.reply
            ? String(data.reply)
            : "Thank you for contacting NEXORA GLOBAL Support! Our team is assisting you.";
        setChatMessages((prev) => [...prev, { sender: "ai", text: reply }]);
        setChatLoading(false);
      })
      .catch(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text:
              "All US & Europe orders include 50% OFF Flash Pricing, 8–14 business day tracked delivery, 12-hour instant cancellation, and 7-day post-delivery return protection."
          }
        ]);
        setChatLoading(false);
      });
  };
  const t = LANG_TEXT[lang] || LANG_TEXT.EN;
  const filteredProducts = products.filter((p: any) =>
    String(p.title || "").toLowerCase().includes(searchQuery.toLowerCase())
  );
  const videoProducts = products.filter((p: any) =>
    String(p.Video || "").trim().startsWith("http")
  );
  const spotlightProduct =
    products.length > 0 ? products[heroIdx % products.length] : null;
  const visibleReviews = reviews.slice(0, 3);
  const activeToast = RECENT_PURCHASES[purchaseIdx % RECENT_PURCHASES.length];

  const getArrivalWindow = (minD: number, maxD: number) => {
    if (nowMs <= 0) return "8–14 Business Days";
    const startStr = new Date(nowMs + minD * 86400000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
    const endStr = new Date(nowMs + maxD * 86400000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
    return startStr + " – " + endStr;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="bg-[#09090B] px-4 py-2 text-center text-xs font-bold text-white">
        <span>{t.flashPrefix + formatCountdown(secondsLeft)}</span>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 font-black text-slate-950">
              N
            </div>
            <div>
              <span className="block text-base font-black tracking-tight">NEXORA GLOBAL</span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                Official Flagship
              </span>
            </div>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search viral smart tech..."
            className="order-3 w-full rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-white placeholder-slate-400 outline-none focus:border-emerald-400 md:order-2 md:max-w-sm"
          />

          <div className="order-2 flex items-center gap-2 md:order-3">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white outline-none"
            >
              <option value="EN" className="text-slate-900">EN</option>
              <option value="DE" className="text-slate-900">DE</option>
              <option value="FR" className="text-slate-900">FR</option>
              <option value="ES" className="text-slate-900">ES</option>
            </select>

            <button
              onClick={() => {
                setTrackOpen(true);
                if (trackQuery) syncOrders(trackQuery);
              }}
              className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold hover:border-emerald-400"
            >
              {t.trackBtn}
            </button>

            <button
              onClick={() => {
                setAccountOpen(true);
                if (loggedInEmail) syncOrders(loggedInEmail);
              }}
              className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold hover:border-emerald-400"
            >
              {loggedInEmail ? t.accountBtn : "Sign In"}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
            >
              <span>Cart</span>
              <span className="rounded-full bg-slate-950 px-1.5 py-0.5 text-[10px] text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {trackedOrders.length > 0 && (
        <div
          onClick={() => setTrackOpen(true)}
          className="cursor-pointer border-b border-emerald-200 bg-emerald-50 px-4 py-2 text-center text-xs font-bold text-emerald-900 hover:bg-emerald-100"
        >
          <span>
            {"📦 Package Status: " +
              trackedOrders[0].status +
              " • Order #" +
              trackedOrders[0].id +
              " • Track Package >"}
          </span>
        </div>
      )}
      <section className="relative overflow-hidden bg-[#09090B] py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-pulse rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 animate-pulse rounded-full bg-amber-500/15 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-300">{t.heroSub}</p>

            <div className="mt-5 flex items-center gap-3 text-sm font-bold text-amber-400">
              <span>★★★★★ 4.98</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">2,480+ Verified US &amp; Europe Buyers</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#flash-drops"
                className="rounded-2xl bg-emerald-500 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:scale-105 hover:bg-emerald-400"
              >
                {t.heroCta}
              </a>
              {spotlightProduct && (
                <button
                  onClick={() => openQuickView(spotlightProduct)}
                  className="rounded-2xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white hover:border-white"
                >
                  ▶ Watch Demo
                </button>
              )}
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="group rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-md transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] hover:border-emerald-400/60">
              {spotlightProduct ? (
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-white p-3">
                    {String(spotlightProduct.Video || "").trim().startsWith("http") ? (
                      <video
                        src={String(spotlightProduct.Video).trim()}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <img
                        src={getCleanImage(spotlightProduct.Image || spotlightProduct.Images)}
                        alt={spotlightProduct.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-700 group-hover:rotate-1 group-hover:scale-110"
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold text-white">
                      🔥 #1 VIRAL DROP
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="line-clamp-1 text-sm font-extrabold text-white">
                        {spotlightProduct.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xl font-black text-emerald-400">
                          {"$" + spotlightProduct.price}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {"$" + (Number(spotlightProduct.price || 0) * 2).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => startDirectCheckout([{ product: spotlightProduct, qty: 1 }])}
                      className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
                    >
                      {t.buyNow}
                    </button>
                  </div>

                  {products.length > 1 && (
                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <span className="font-bold text-slate-400">
                        {"Flagship Drop " + ((heroIdx % products.length) + 1) + " of " + products.length}
                      </span>
                      <button
                        onClick={() => setHeroIdx((prev) => prev + 1)}
                        className="rounded-full bg-white/15 px-3 py-1 font-bold text-white hover:bg-emerald-500 hover:text-slate-950"
                      >
                        Next Drop →
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex aspect-square items-center justify-center rounded-2xl bg-white/5 text-sm font-bold text-slate-400">
                  Loading Flagship Drop...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-950 py-5 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 text-xs sm:px-6 lg:grid-cols-4">
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3">
            <span className="text-lg">✈️</span>
            <div>
              <p className="font-extrabold">8–14 Day Insured Air</p>
              <p className="text-[11px] text-slate-400">USPS, UPS, DHL &amp; Royal Mail</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3">
            <span className="text-lg">🛡️</span>
            <div>
              <p className="font-extrabold">7-Day Return Protection</p>
              <p className="text-[11px] text-slate-400">+ 12-Hour Instant Cancel</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3">
            <span className="text-lg">🔒</span>
            <div>
              <p className="font-extrabold">256-Bit SSL Checkout</p>
              <p className="text-[11px] text-slate-400">Cards, Apple Pay &amp; PayPal</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3">
            <span className="text-lg">⭐</span>
            <div>
              <p className="font-extrabold">4.98 / 5.0 Verified Rating</p>
              <p className="text-[11px] text-slate-400">2,480+ US &amp; EU Customers</p>
            </div>
          </div>
        </div>
      </section>
      {videoProducts.length > 0 && (
        <section className="border-b border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-red-600">
                  ▶ Live Viral Shorts &amp; Reels
                </span>
                <h2 className="mt-1 text-2xl font-black text-slate-950">
                  Watch Viral Demos &amp; Shop Instantly
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-500">Tap any reel to shop</span>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {videoProducts.map((vp: any, i: number) => {
                const stats = getUniqueStats(vp.title, i);
                return (
                  <div
                    key={String(vp.title) + i}
                    onClick={() => openQuickView(vp)}
                    className="group relative h-80 w-48 shrink-0 cursor-pointer overflow-hidden rounded-3xl bg-slate-950 shadow-lg transition-transform duration-500 hover:-translate-y-2"
                  >
                    <video
                      src={String(vp.Video).trim()}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {"🔥 " + stats.sold + " Sold"}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-3.5 text-white">
                      <p className="line-clamp-1 text-xs font-extrabold">{vp.title}</p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-sm font-black text-emerald-400">
                          {"$" + vp.price}
                        </span>
                        <span className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[10px] font-extrabold text-slate-950">
                          {t.buyNow}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <main id="flash-drops" className="bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                50% OFF Flagship Collection
              </span>
              <h2 className="mt-1 text-3xl font-black tracking-tight text-slate-950">
                Trending Viral Drops
              </h2>
            </div>
            <p className="text-xs font-bold text-slate-500">
              {filteredProducts.length + " Verified Gadgets"}
            </p>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((item: any, idx: number) => {
                const imgUrl = getCleanImage(item.Image || item.Images);
                const hasVideo = String(item.Video || "").trim().startsWith("http");
                const stats = getUniqueStats(item.title, idx);
                const unitNum = Number(item.price || 0);
                return (
                  <div
                    key={String(item.title) + idx}
                    className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-emerald-400 hover:shadow-2xl"
                  >
                    <div
                      onClick={() => openQuickView(item)}
                      className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl bg-slate-50 p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-contain transition-all duration-700 ease-out group-hover:rotate-1 group-hover:scale-110"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[11px] font-extrabold text-white">
                        SAVE 50%
                      </span>
                      {hasVideo && (
                        <span className="absolute right-3 top-3 rounded-full bg-slate-950/90 px-3 py-1 text-[11px] font-bold text-white">
                          ▶ Demo
                        </span>
                      )}
                    </div>

                    <h3
                      onClick={() => openQuickView(item)}
                      className="mt-4 line-clamp-2 cursor-pointer text-base font-extrabold text-slate-950 group-hover:text-emerald-600"
                    >
                      {item.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-2xl font-black text-slate-950">
                        {"$" + item.price}
                      </span>
                      <span className="text-xs font-semibold text-slate-400 line-through">
                        {"$" + (unitNum * 2).toFixed(2)}
                      </span>
                      <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                        {"Save $" + unitNum.toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between rounded-xl bg-amber-50 px-3 py-1.5 text-[11px] font-extrabold text-amber-900">
                      <span>{"🔥 " + stats.sold + "+ Sold"}</span>
                      <span className="text-red-600">{"⚡ Only " + stats.stock + " left"}</span>
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                      <button
                        onClick={() => openQuickView(item)}
                        className="rounded-xl border border-slate-300 py-2.5 text-xs font-extrabold text-slate-900 hover:border-slate-950"
                      >
                        {t.quickView}
                      </button>
                      <button
                        onClick={() => startDirectCheckout([{ product: item, qty: 1 }])}
                        className="rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white transition hover:scale-105 hover:bg-emerald-700"
                      >
                        {t.buyNow}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Live Verified Feedback
              </span>
              <h2 className="mt-1 text-2xl font-black text-slate-950">
                Trusted Across the United States &amp; Europe
              </h2>
            </div>
            <button
              onClick={() => setWriteReviewOpen(!writeReviewOpen)}
              className="rounded-full bg-slate-950 px-5 py-2 text-xs font-extrabold text-white hover:bg-emerald-600"
            >
              {writeReviewOpen ? "Close Form" : "✍ Write a Review"}
            </button>
          </div>

          {writeReviewOpen && (
            <form
              onSubmit={handleAddReview}
              className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3"
            >
              <input
                type="text"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                placeholder="Your Name"
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none"
              />
              <input
                type="text"
                value={revCity}
                onChange={(e) => setRevCity(e.target.value)}
                placeholder="City, Country"
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share your feedback..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white"
                >
                  Post
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-6 md:grid-cols-3">
            {visibleReviews.map((rev: any, i: number) => (
              <div
                key={String(rev.name) + i}
                className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-500">★★★★★</span>
                  <span className="font-bold text-emerald-700">✓ Verified Buyer</span>
                </div>
                <p className="mt-3 text-sm text-slate-700">{rev.comment}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs">
                  <span className="font-extrabold text-slate-950">
                    {rev.name + " • " + rev.city}
                  </span>
                  <span className="text-slate-400">{rev.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-t border-slate-200 bg-white py-6">
        <div
          className={
            "mx-auto flex max-w-7xl flex-wrap items-center justify-around gap-6 px-4 transition-transform duration-1000 " +
            (brandGlide === 1 ? "translate-x-3" : "-translate-x-3")
          }
        >
          <span className="text-xl font-black tracking-tighter text-slate-950">NEXORA GLOBAL</span>
          <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-xl font-extrabold text-transparent">
            NEXORA GLOBAL
          </span>
          <span className="font-serif text-xl font-bold italic text-slate-700">NEXORA GLOBAL</span>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-slate-500">
            NEXORA GLOBAL
          </span>
          <span className="bg-gradient-to-b from-slate-300 to-slate-100 bg-clip-text text-xl font-black text-transparent">
            NEXORA GLOBAL
          </span>
        </div>
      </section>

      <footer className="bg-[#09090B] py-12 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <p className="text-lg font-black text-white">NEXORA GLOBAL</p>
            <p className="mt-2 text-xs leading-relaxed">
              Official Flagship Store serving the United States &amp; All European Countries with 50% OFF viral smart tech and insured tracked delivery.
            </p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
              Supported Regions
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              United States (USPS/UPS • 8–12 Days) &amp; All European Countries including UK, Germany, France, Italy, Spain &amp; Netherlands (DHL/DPD/Royal Mail • 8–14 Days).
            </p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
              Store Policies
            </p>
            <div className="mt-2 flex flex-col items-start gap-1.5 text-xs">
              <button
                onClick={() => setPolicyModal("Shipping & Delivery Policy")}
                className="hover:text-white"
              >
                Shipping &amp; Delivery Policy
              </button>
              <button
                onClick={() => setPolicyModal("12-Hour Instant Cancel Policy")}
                className="hover:text-white"
              >
                12-Hour Instant Cancel Policy
              </button>
              <button
                onClick={() => setPolicyModal("7-Day Post-Delivery Return Policy")}
                className="hover:text-white"
              >
                7-Day Post-Delivery Return Policy
              </button>
              <button
                onClick={() => setPolicyModal("Privacy & Legal Policy")}
                className="hover:text-white"
              >
                Privacy &amp; Legal Policy
              </button>
            </div>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
              Policy &amp; Legal Contact
            </p>
            <p className="mt-2 text-xs">Official Policy Inquiries:</p>
            <a
              href={"mailto:" + SUPPORT_EMAIL}
              className="mt-1 block text-xs font-bold text-emerald-400 underline"
            >
              {SUPPORT_EMAIL}
            </a>
            <p className="mt-4 text-xs text-slate-500">© 2026 NEXORA GLOBAL</p>
          </div>
        </div>
      </footer>
      {showPurchaseToast && activeToast && (
        <div className="fixed bottom-5 left-4 z-30 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">
            ✓
          </span>
          <div className="text-xs">
            <p className="font-extrabold text-slate-950">
              {activeToast.name + " (" + activeToast.city + ")"}
            </p>
            <p className="text-slate-500">
              {"Ordered a Flagship Drop • " + activeToast.time}
            </p>
          </div>
          <button
            onClick={() => setShowPurchaseToast(false)}
            className="ml-1 text-xs font-bold text-slate-400 hover:text-slate-700"
          >
            ✕
          </button>
        </div>
      )}

      <div className="fixed bottom-5 right-4 z-40">
        {chatOpen ? (
          <div className="flex h-[420px] w-80 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:w-96">
            <div className="flex items-center justify-between bg-[#09090B] px-4 py-3 text-white">
              <div>
                <p className="text-xs font-extrabold">{t.chatTitle}</p>
                <p className="text-[10px] text-emerald-400">● Online • Instant AI Help</p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="rounded-lg bg-white/10 px-2 py-1 text-xs font-bold hover:bg-white/20"
              >
                ✕
              </button>
            </div>

            {trackedOrders.length > 0 && (
              <div className="border-b border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-900">
                {"Active Order #" + trackedOrders[0].id + " • " + trackedOrders[0].status}
              </div>
            )}

            <div className="flex-1 space-y-2.5 overflow-y-auto bg-slate-50 p-3 text-xs">
              {chatMessages.map((m: any, i: number) => (
                <div
                  key={i}
                  className={
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 " +
                    (m.sender === "user"
                      ? "ml-auto bg-emerald-600 font-semibold text-white"
                      : "border border-slate-200 bg-white text-slate-800")
                  }
                >
                  {m.text}
                </div>
              ))}
              {chatLoading && (
                <div className="w-24 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-400">
                  Typing...
                </div>
              )}
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2">
              <button
                onClick={() => sendChatMessage("Where is my order?")}
                className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:border-emerald-500"
              >
                📦 My Order
              </button>
              <button
                onClick={() => sendChatMessage("Delivery time to US & Europe?")}
                className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:border-emerald-500"
              >
                🚚 Delivery
              </button>
              <button
                onClick={() => sendChatMessage("Return & Cancel Policy")}
                className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:border-emerald-500"
              >
                🔄 Policy
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage();
              }}
              className="flex gap-2 border-t border-slate-200 bg-white p-2.5"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t.chatPlaceholder}
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                Send
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 rounded-full bg-[#09090B] px-5 py-3 text-xs font-extrabold text-white shadow-2xl ring-2 ring-emerald-500/60 transition hover:scale-105"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span>{t.chatTitle}</span>
          </button>
        )}
      </div>
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold text-white">
                50% OFF FLASH DEAL
              </span>
              <button
                onClick={() => setSelectedProduct(null)}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-700 hover:bg-slate-200"
              >
                ✕ Close
              </button>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <div className="aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  {activeIsVideo ? (
                    <video
                      src={activeMedia}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full rounded-xl object-cover"
                    />
                  ) : (
                    <img
                      src={activeMedia || getCleanImage(selectedProduct.Image || selectedProduct.Images)}
                      alt={selectedProduct.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {String(selectedProduct.Video || "").trim().startsWith("http") && (
                    <button
                      onClick={() => {
                        setActiveMedia(String(selectedProduct.Video).trim());
                        setActiveIsVideo(true);
                      }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-950 text-[10px] font-extrabold text-white"
                    >
                      ▶ Video
                    </button>
                  )}
                  {String(selectedProduct.Images || selectedProduct.Image || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter((s) => s.startsWith("http"))
                    .slice(0, 5)
                    .map((thumb, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveMedia(thumb);
                          setActiveIsVideo(false);
                        }}
                        className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-300 bg-white p-1"
                      >
                        <img
                          src={thumb}
                          alt="Thumb"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                </div>
              </div>

              <div className="flex flex-col">
                <h3 className="text-xl font-black text-slate-950">{selectedProduct.title}</h3>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-3xl font-black text-emerald-600">
                    {"$" + getBundlePrice(Number(selectedProduct.price || 0), bundleQty).toFixed(2)}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    {"$" + (Number(selectedProduct.price || 0) * 2 * bundleQty).toFixed(2)}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {selectedProduct.description ||
                    "Engineered with viral-tested performance, premium durability, and insured tracked delivery across the United States & Europe."}
                </p>

                <div className="mt-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Select Bundle Savings
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((q) => (
                      <button
                        key={q}
                        onClick={() => setBundleQty(q)}
                        className={
                          "rounded-xl border p-2.5 text-center text-xs font-extrabold transition " +
                          (bundleQty === q
                            ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                            : "border-slate-200 text-slate-700")
                        }
                      >
                        <span className="block">{q + "x Pack"}</span>
                        <span className="block text-[10px] text-emerald-600">
                          {q === 1 ? "50% OFF" : q === 2 ? "+10% OFF" : "+15% OFF"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                  <p className="font-extrabold">
                    {"📦 Tracked Arrival: " + getArrivalWindow(10, 16) + " (8–14 Business Days)"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-800">
                    USPS, UPS, Royal Mail, DHL &amp; DPD Insured Tracking Included
                  </p>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
                  <button
                    onClick={() => {
                      addToCart(selectedProduct, bundleQty);
                      setSelectedProduct(null);
                    }}
                    className="rounded-2xl border-2 border-slate-950 py-3 text-xs font-extrabold text-slate-950 hover:bg-slate-100"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => startDirectCheckout([{ product: selectedProduct, qty: bundleQty }])}
                    className="rounded-2xl bg-emerald-600 py-3 text-xs font-extrabold text-white shadow-lg hover:bg-emerald-700"
                  >
                    {t.buyNow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-lg font-black text-slate-950">
                {"Shopping Cart (" + cartCount + ")"}
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {cartCount === 1 && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
                ⚡ Add 1 more item to unlock an Extra 10% Bundle Discount!
              </div>
            )}

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm font-semibold text-slate-400">
                  Your cart is currently empty.
                </p>
              ) : (
                cart.map((c: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3"
                  >
                    <img
                      src={getCleanImage(c.product.Image || c.product.Images)}
                      alt={c.product.title}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-xl bg-slate-50 object-contain p-1"
                    />
                    <div className="flex-1 text-xs">
                      <p className="line-clamp-1 font-extrabold text-slate-950">
                        {c.product.title}
                      </p>
                      <p className="mt-0.5 font-bold text-emerald-600">
                        {"Qty: " +
                          c.qty +
                          " • $" +
                          getBundlePrice(Number(c.product.price || 0), c.qty).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-xs font-bold text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-200 pt-4">
                <div className="mb-3 flex items-center justify-between text-base font-black">
                  <span>Total (50% OFF Applied)</span>
                  <span className="text-emerald-600">{"$" + cartTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => startDirectCheckout(cart)}
                  className="w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-emerald-700"
                >
                  Proceed to Insured Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-950">Express Tracked Checkout</h3>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleOrderSubmit} className="mt-4 space-y-3 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  {"Daraz-Style Order Summary (" + checkoutItems.length + " Item)"}
                </p>
                <div className="max-h-36 space-y-2 overflow-y-auto">
                  {checkoutItems.map((c: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2"
                    >
                      <img
                        src={getCleanImage(c.product.Image || c.product.Images)}
                        alt={c.product.title}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-lg bg-slate-50 object-contain p-1"
                      />
                      <div className="flex-1">
                        <p className="line-clamp-1 font-extrabold text-slate-950">
                          {c.product.title}
                        </p>
                        <p className="text-[11px] font-bold text-emerald-600">
                          {"Qty: " +
                            c.qty +
                            " × $" +
                            Number(c.product.price || 0).toFixed(2) +
                            " = $" +
                            getBundlePrice(Number(c.product.price || 0), c.qty).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="John Carter"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={custEmail}
                    onChange={(e) => setCustEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+1 555 234 5678"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-700">
                  Shipping Country (USA &amp; All Europe) *
                </label>
                <select
                  value={custCountry}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustCountry(val);
                    if (SUPPORTED_COUNTRIES.includes(val)) {
                      setLang(getShippingInfo(val).lang);
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-emerald-500"
                >
                  {SUPPORTED_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Outside USA & Europe">Outside USA &amp; Europe (Not Supported)</option>
                </select>
              </div>

              {isCountrySupported ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-950">
                  <p className="font-extrabold">
                    {"🚚 " +
                      activeShipInfo.courier +
                      " • Est. Arrival: " +
                      getArrivalWindow(activeShipInfo.minDays, activeShipInfo.maxDays)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-800">
                    {"Transit Time: " + activeShipInfo.days + " • Free Insured Tracking"}
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-3 font-bold text-red-700">
                  ⚠️ Ordering Unavailable: NEXORA GLOBAL ships exclusively to the United States and All European Countries.
                </div>
              )}

              <div>
                <label className="mb-1 block font-bold text-slate-700">
                  Full Street Address, City &amp; Postal Code *
                </label>
                <input
                  type="text"
                  required
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Apt 4B, New York, NY 10001"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-black">
                <span>Total Payable (50% OFF)</span>
                <span className="text-emerald-600">{"$" + checkoutTotal.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={!isCountrySupported || submittingOrder}
                className="w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-xl transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {submittingOrder ? "Connecting to Secure Checkout..." : "Complete Order via Gumroad →"}
              </button>
            </form>
          </div>
        </div>
      )}
      {(trackOpen || accountOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-black text-slate-950">
                {accountOpen ? "NEXORA Account & My Orders" : "Live Daraz-Style Package Tracking"}
              </h3>
              <button
                onClick={() => {
                  setTrackOpen(false);
                  setAccountOpen(false);
                }}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>

            {accountOpen && (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
                {loggedInEmail ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-500">Signed in with Gmail</p>
                      <p className="text-sm font-black text-slate-950">{loggedInEmail}</p>
                    </div>
                    <button
                      onClick={() => {
                        localStorage.removeItem("nexora_user_email");
                        setLoggedInEmail("");
                        setTrackedOrders(new Array());
                      }}
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 font-bold text-red-600"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = loginInputEmail.trim();
                      if (!clean) return;
                      localStorage.setItem("nexora_user_email", clean);
                      setLoggedInEmail(clean);
                      setTrackQuery(clean);
                      syncOrders(clean);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={loginInputEmail}
                      onChange={(e) => setLoginInputEmail(e.target.value)}
                      placeholder="Enter your Gmail to Sign Up / Sign In..."
                      className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-emerald-600 px-4 py-2 font-extrabold text-white"
                    >
                      Continue
                    </button>
                  </form>
                )}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                syncOrders(trackQuery);
              }}
              className="mt-4 flex gap-2"
            >
              <input
                type="text"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                placeholder="Auto-synced • Or enter Email / Order ID (NX-...)"
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-extrabold text-white"
              >
                {loadingOrders ? "Syncing..." : "Refresh"}
              </button>
            </form>

            <div className="mt-5 space-y-4">
              {trackedOrders.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 py-10 text-center text-xs font-semibold text-slate-400">
                  No orders found yet. Orders placed on this device sync here automatically!
                </p>
              ) : (
                trackedOrders.map((ord: any) => {
                  const stLower = String(ord.status || "").toLowerCase();
                  const isDelivered = stLower === "delivered";
                  const isShipped = stLower === "shipped" || isDelivered || ord.tracking !== "Pending";
                  const isProcessing = stLower === "processing" || isShipped;
                  const parsedDate = ord.date ? new Date(ord.date).getTime() : 0;
                  const elapsedMs = nowMs > 0 && parsedDate > 0 ? nowMs - parsedDate : 0;
                  const canCancel = stLower === "pending" && elapsedMs >= 0 && elapsedMs <= 43200000;

                  return (
                    <div key={ord.id} className="rounded-2xl border border-slate-200 p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                        <div>
                          <span className="font-black text-slate-950">{"Order #" + ord.id}</span>
                          <p className="mt-0.5 font-bold text-slate-700">{ord.product}</p>
                        </div>
                        <div className="text-right">
                          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                            {ord.status}
                          </span>
                          <p className="mt-1 font-black text-slate-950">{"$" + ord.price}</p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2 border-l-2 border-emerald-500 pl-3.5">
                        <div>
                          <p className="font-extrabold text-slate-950">✓ Order Placed &amp; Confirmed</p>
                          <p className="text-[11px] text-slate-500">
                            {"Order #" + ord.id + " registered in NEXORA fulfillment queue."}
                          </p>
                        </div>
                        <div>
                          <p className={"font-extrabold " + (isProcessing ? "text-slate-950" : "text-slate-400")}>
                            {isProcessing ? "✓ Warehouse Quality Check & Packed" : "○ Awaiting Warehouse Allocation"}
                          </p>
                        </div>
                        <div>
                          <p className={"font-extrabold " + (isShipped ? "text-emerald-700" : "text-slate-400")}>
                            {isShipped
                              ? "🚚 Dispatched • Tracking #" + ord.tracking
                              : "○ International Carrier Dispatch Pending"}
                          </p>
                        </div>
                        <div>
                          <p className={"font-extrabold " + (isDelivered ? "text-emerald-700" : "text-slate-400")}>
                            {isDelivered
                              ? "✓ Delivered by Local Courier (7-Day Return Active)"
                              : "○ Final Local Courier Delivery (8–14 Business Days)"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {canCancel && (
                          <button
                            onClick={() => handleCancelOrder(ord)}
                            className="rounded-xl bg-red-600 px-3.5 py-2 text-[11px] font-extrabold text-white hover:bg-red-700"
                          >
                            Cancel Order (12h Window)
                          </button>
                        )}
                        {isDelivered && (
                          <button
                            onClick={() => handleReturnOrder(ord)}
                            className="rounded-xl bg-amber-500 px-3.5 py-2 text-[11px] font-extrabold text-slate-950 hover:bg-amber-400"
                          >
                            Request Return / Refund (7d)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
      {paymentSuccessOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl font-black text-emerald-600">
              ✓
            </div>
            <h3 className="mt-4 text-2xl font-black text-slate-950">
              {lang === "DE"
                ? "Vielen Dank! Bestellung bestätigt"
                : lang === "FR"
                ? "Merci ! Commande confirmée"
                : lang === "ES"
                ? "¡Gracias! Pedido confirmado"
                : "Thank You! Order Confirmed"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {lang === "DE"
                ? "Ihre Zahlung war erfolgreich. Ihr Paket wird jetzt für den versicherten Versand (8–14 Werktage) vorbereitet."
                : lang === "FR"
                ? "Votre paiement est confirmé. Votre colis est en cours de préparation pour une livraison suivie (8–14 jours ouvrés)."
                : lang === "ES"
                ? "Tu pago ha sido confirmado. Tu paquete se está preparando para envío asegurado con seguimiento (8–14 días hábiles)."
                : "Your payment is confirmed! Your order is now in our flagship fulfillment queue with insured tracked shipping (8–14 business days)."}
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setPaymentSuccessOpen(false);
                  setTrackOpen(true);
                  if (trackQuery) syncOrders(trackQuery);
                }}
                className="w-full rounded-2xl bg-emerald-600 py-3.5 text-xs font-extrabold text-white shadow-lg hover:bg-emerald-700"
              >
                {lang === "DE"
                  ? "📦 Sendung live verfolgen"
                  : lang === "FR"
                  ? "📦 Suivre mon colis en direct"
                  : lang === "ES"
                  ? "📦 Rastrear mi pedido en vivo"
                  : "📦 Track My Package Live"}
              </button>
              <button
                onClick={() => setPaymentSuccessOpen(false)}
                className="w-full rounded-2xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-950">{policyModal}</h3>
              <button
                onClick={() => setPolicyModal("")}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                <strong>Supported Regions &amp; Transit Times:</strong> NEXORA GLOBAL ships exclusively to the United States (8–12 Business Days via USPS/UPS) and All European Countries including UK, Germany, France, Italy, Spain &amp; Netherlands (8–14 Business Days via Royal Mail, DHL, DPD &amp; La Poste). Orders outside these regions are not accepted.
              </p>
              <p>
                <strong>12-Hour Instant Cancellation:</strong> Pending orders may be cancelled within 12 hours of purchase directly inside My Orders or Track Order.
              </p>
              <p>
                <strong>7-Day Post-Delivery Return:</strong> Once an order status is marked Delivered, buyers have 7 days to request a return or refund directly from their order panel.
              </p>
              <p>
                <strong>Official Policy &amp; Legal Contact:</strong>{" "}
                <a href={"mailto:" + SUPPORT_EMAIL} className="font-bold text-emerald-600 underline">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
