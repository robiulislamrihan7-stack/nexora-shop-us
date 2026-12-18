"use client";

import React, { useEffect, useMemo, useState } from "react";

const PRODUCT_API_URL =
  "https://script.google.com/macros/s/AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL =
  "https://script.google.com/macros/s/AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL =
  "https://script.google.com/macros/s/AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL =
  "https://script.google.com/macros/s/AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL =
  "https://script.google.com/macros/s/AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = "https://nexoraglobal.gumroad.com/l/nexorapay";

const STORAGE_KEYS = {
  USER: "nexora_vip_user",
  ACCOUNTS: "nexora_vip_accounts",
  ORDERS: "nexora_vip_orders",
};

interface ProductItem {
  title: string;
  price: number | string;
  Image?: string;
  buy_link?: string;
  Images?: string;
  description?: string;
  Video?: string;
}

interface OrderRecord {
  orderId: string;
  orderDate: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  address: string;
  product: string;
  price: number | string;
  status: string;
}

interface StoredAccount {
  name: string;
  email: string;
  password: string;
  phone?: string;
  country?: string;
  address?: string;
}

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
}

type PolicyType = "shipping" | "cancel" | "return" | "privacy" | null;

function formatPrice(val: number | string): string {
  const num = Number(val);
  if (Number.isNaN(num)) return "0.00";
  return num.toFixed(2);
}

function formatOriginalPrice(val: number | string): string {
  const num = Number(val);
  if (Number.isNaN(num)) return "0.00";
  return (num * 2).toFixed(2);
}

export default function NexoraGlobalStorePage() {
  // Catalog & Search
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Countdown Timer (6-hour rolling VIP flash sale)
  const [secondsLeft, setSecondsLeft] = useState<number>(6 * 3600 - 1);

  // User Session & Orders
  const [currentUser, setCurrentUser] = useState<StoredAccount | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(false);

  // Quick-View Modal
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeMedia, setActiveMedia] = useState<{ type: "image" | "video"; src: string } | null>(null);

  // Checkout Modal
  const [checkoutProduct, setCheckoutProduct] = useState<ProductItem | null>(null);
  const [coName, setCoName] = useState<string>("");
  const [coEmail, setCoEmail] = useState<string>("");
  const [coPhone, setCoPhone] = useState<string>("");
  const [coCountry, setCoCountry] = useState<string>("");
  const [coAddress, setCoAddress] = useState<string>("");
  const [submittingCheckout, setSubmittingCheckout] = useState<boolean>(false);

  // Auth Modal
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authName, setAuthName] = useState<string>("");
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  // Orders Modal & Return Modal
  const [ordersModalOpen, setOrdersModalOpen] = useState<boolean>(false);
  const [returnTargetOrder, setReturnTargetOrder] = useState<OrderRecord | null>(null);
  const [returnReason, setReturnReason] = useState<string>("");
  const [submittingReturn, setSubmittingReturn] = useState<boolean>(false);
  const [actionBusyId, setActionBusyId] = useState<string>("");

  // Policy Modal & Toast
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);
  const [toastMsg, setToastMsg] = useState<string>("");

  // 24/7 AI Support Chat Widget
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatSending, setChatSending] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "ai",
      text: "Welcome to NEXORA GLOBAL! I'm your VIP AI Concierge. Ask me about our 50% OFF tech gadgets, tracked USA & global shipping, 12-hour instant cancellation, or 7-day returns.",
    },
  ]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? "" : prev));
    }, 3600);
  };

  // Load local session + orders + countdown + products
  useEffect(() => {
    try {
      const savedUserRaw = localStorage.getItem(STORAGE_KEYS.USER);
      if (savedUserRaw) {
        const parsedUser: StoredAccount = JSON.parse(savedUserRaw);
        setCurrentUser(parsedUser);
        setCoName(parsedUser.name || "");
        setCoEmail(parsedUser.email || "");
        setCoPhone(parsedUser.phone || "");
        setCoCountry(parsedUser.country || "");
        setCoAddress(parsedUser.address || "");
      }

      const savedOrdersRaw = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (savedOrdersRaw) {
        const parsedOrders: OrderRecord[] = JSON.parse(savedOrdersRaw);
        if (Array.isArray(parsedOrders)) {
          setOrders(parsedOrders);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600 - 1));
    }, 1000);

    const fetchProducts = async () => {
      setLoadingProducts(true);
      try {
        const res = await fetch(PRODUCT_API_URL, { cache: "no-store" });
        const data = await res.json();
        const list: ProductItem[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.products)
          ? data.products
          : Array.isArray(data?.data)
          ? data.data
          : [];
        setProducts(list);
      } catch {
        showToast("Unable to load live catalog right now. Please refresh.");
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
    return () => window.clearInterval(timer);
  }, []);

  const fetchRemoteOrders = async (email: string) => {
    if (!email) return;
    setLoadingOrders(true);
    try {
      const url = `${ORDER_API_URL}?email=${encodeURIComponent(email)}`;
      const res = await fetch(url, { cache: "no-store" });
      const raw = await res.json();
      const remoteList: unknown[] = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.orders)
        ? raw.orders
        : Array.isArray(raw?.data)
        ? raw.data
        : [];

      const normalized: OrderRecord[] = remoteList
        .map((item, idx) => {
          const obj = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
          return {
            orderId: String(obj.orderId || obj.OrderID || obj.order_id || `NX-${100000 + idx}`),
            orderDate: String(obj.orderDate || obj.OrderDate || obj.date || obj.Date || new Date().toISOString()),
            name: String(obj.name || obj.Name || currentUser?.name || "VIP Customer"),
            email: String(obj.email || obj.Email || email),
            phone: String(obj.phone || obj.Phone || ""),
            country: String(obj.country || obj.Country || ""),
            address: String(obj.address || obj.Address || ""),
            product: String(obj.product || obj.Product || "NEXORA VIP Item"),
            price: (obj.price ?? obj.Price ?? 0) as number | string,
            status: String(obj.status || obj.Status || "Order Placed"),
          };
        })
        .filter((o) => Boolean(o.orderId));

      setOrders((prevLocal) => {
        const map = new Map<string, OrderRecord>();
        for (const r of normalized) {
          map.set(r.orderId, r);
        }
        for (const loc of prevLocal) {
          if (!map.has(loc.orderId)) {
            map.set(loc.orderId, loc);
          } else if (loc.email.toLowerCase() !== email.toLowerCase()) {
            map.set(loc.orderId, loc);
          }
        }
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
        );
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(merged));
        return merged;
      });
    } catch {
      // Keep local orders if remote query fails
    } finally {
      setLoadingOrders(false);
    }
  };

  const formattedCountdown = useMemo(() => {
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = Math.floor((secondsLeft % 3600) / 60);
    const secs = secondsLeft % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  }, [secondsLeft]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const title = String(p.title || "").toLowerCase();
      const desc = String(p.description || "").toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }, [products, searchQuery]);

  const getProductGallery = (p: ProductItem): string[] => {
    const list: string[] = [];
    if (p.Image && String(p.Image).trim()) {
      list.push(String(p.Image).trim());
    }
    if (p.Images && String(p.Images).trim()) {
      String(p.Images)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((imgUrl) => {
          if (!list.includes(imgUrl)) list.push(imgUrl);
        });
    }
    return list;
  };

  const openQuickView = (product: ProductItem) => {
    setSelectedProduct(product);
    const gallery = getProductGallery(product);
    if (product.Video && String(product.Video).trim()) {
      setActiveMedia({ type: "video", src: String(product.Video).trim() });
    } else if (gallery.length > 0) {
      setActiveMedia({ type: "image", src: gallery[0] });
    } else {
      setActiveMedia(null);
    }
  };

  const openCheckout = (product: ProductItem) => {
    setSelectedProduct(null);
    setCheckoutProduct(product);
    if (currentUser) {
      setCoName((prev) => prev || currentUser.name || "");
      setCoEmail((prev) => prev || currentUser.email || "");
      setCoPhone((prev) => prev || currentUser.phone || "");
      setCoCountry((prev) => prev || currentUser.country || "");
      setCoAddress((prev) => prev || currentUser.address || "");
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutProduct) return;
    setSubmittingCheckout(true);

    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toISOString();
    const numericPrice = Number(checkoutProduct.price) || 0;

    const payload = {
      orderId,
      orderDate,
      name: coName.trim(),
      email: coEmail.trim(),
      phone: coPhone.trim(),
      country: coCountry.trim(),
      address: coAddress.trim(),
      product: checkoutProduct.title,
      price: numericPrice,
    };

    const newOrder: OrderRecord = {
      ...payload,
      status: "Pending Payment / Order Logged",
    };

    try {
      const updatedOrders = [newOrder, ...orders];
      setOrders(updatedOrders);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updatedOrders));

      if (currentUser && currentUser.email.toLowerCase() === coEmail.trim().toLowerCase()) {
        const updatedUser: StoredAccount = {
          ...currentUser,
          name: coName.trim(),
          phone: coPhone.trim(),
          country: coCountry.trim(),
          address: coAddress.trim(),
        };
        setCurrentUser(updatedUser);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
      }

      await fetch(ORDER_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Proceed to Gumroad checkout seamlessly
    } finally {
      window.location.href = GUMROAD_CHECKOUT_URL;
    }
  };

  // Auth Handlers
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const normalizedEmail = authEmail.trim().toLowerCase();
    const trimmedPass = authPassword.trim();

    if (!normalizedEmail || !trimmedPass) {
      setAuthError("Please enter both email and password.");
      return;
    }

    try {
      const accountsRaw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts: StoredAccount[] = accountsRaw ? JSON.parse(accountsRaw) : [];

      if (authMode === "signup") {
        const exists = accounts.some((a) => a.email.toLowerCase() === normalizedEmail);
        if (exists) {
          setAuthError("An account with this email already exists. Please log in.");
          return;
        }
        const newAcc: StoredAccount = {
          name: authName.trim() || normalizedEmail.split("@")[0],
          email: normalizedEmail,
          password: trimmedPass,
        };
        const nextAccounts = [...accounts, newAcc];
        localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(nextAccounts));
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newAcc));
        setCurrentUser(newAcc);
        setCoName(newAcc.name);
        setCoEmail(newAcc.email);
        setAuthModalOpen(false);
        showToast("Welcome to NEXORA GLOBAL VIP!");
        fetchRemoteOrders(newAcc.email);
      } else {
        const matched = accounts.find(
          (a) => a.email.toLowerCase() === normalizedEmail && a.password === trimmedPass
        );
        const sessionUser: StoredAccount = matched || {
          name: normalizedEmail.split("@")[0],
          email: normalizedEmail,
          password: trimmedPass,
        };
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(sessionUser));
        setCurrentUser(sessionUser);
        setCoName((prev) => prev || sessionUser.name);
        setCoEmail(sessionUser.email);
        if (sessionUser.phone) setCoPhone(sessionUser.phone);
        if (sessionUser.country) setCoCountry(sessionUser.country);
        if (sessionUser.address) setCoAddress(sessionUser.address);
        setAuthModalOpen(false);
        showToast(`Signed in as ${sessionUser.email}`);
        fetchRemoteOrders(sessionUser.email);
      }
    } catch {
      setAuthError("Unable to save session locally.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    setCurrentUser(null);
    setAuthModalOpen(false);
    showToast("Signed out of VIP account.");
  };

  const handleOpenOrders = () => {
    setOrdersModalOpen(true);
    const targetEmail = currentUser?.email || coEmail;
    if (targetEmail) {
      fetchRemoteOrders(targetEmail);
    }
  };

  // Time-gated Order Actions
  const handleInstantCancel = async (order: OrderRecord) => {
    const reason = window.prompt(
      `Enter reason to cancel Order ${order.orderId} (within 12-hour instant cancel window):`
    );
    if (reason === null) return;
    const finalReason = reason.trim() || "Changed mind within 12-hour window";

    setActionBusyId(order.orderId);
    try {
      await fetch(CANCEL_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          orderId: order.orderId,
          orderDate: order.orderDate,
          name: order.name,
          email: order.email,
          phone: order.phone,
          product: order.product,
          price: order.price,
          reason: finalReason,
        }),
      });

      const updated = orders.map((o) =>
        o.orderId === order.orderId ? { ...o, status: "Cancelled (12h Instant Cancel)" } : o
      );
      setOrders(updated);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      showToast(`Cancellation request sent for ${order.orderId}.`);
    } catch {
      showToast("Failed to send cancellation request. Please try again.");
    } finally {
      setActionBusyId("");
    }
  };

  const handleReturnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!returnTargetOrder) return;
    setSubmittingReturn(true);

    try {
      await fetch(RETURN_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          orderId: returnTargetOrder.orderId,
          orderDate: returnTargetOrder.orderDate,
          name: returnTargetOrder.name,
          email: returnTargetOrder.email,
          phone: returnTargetOrder.phone,
          product: returnTargetOrder.product,
          price: returnTargetOrder.price,
          type: "Return / Refund",
          reason: returnReason.trim() || "Damaged / Defective item",
        }),
      });

      const updated = orders.map((o) =>
        o.orderId === returnTargetOrder.orderId ? { ...o, status: "Return Requested" } : o
      );
      setOrders(updated);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      setReturnTargetOrder(null);
      setReturnReason("");
      showToast("7-day return & refund request submitted!");
    } catch {
      showToast("Unable to submit return request right now.");
    } finally {
      setSubmittingReturn(false);
    }
  };

  // 24/7 AI Support Chat Handler
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userText = chatInput.trim();
    if (!userText || chatSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: userText,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatSending(true);

    try {
      const res = await fetch(WEB_SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          email: currentUser?.email || coEmail || "Website Visitor",
          message: userText,
        }),
      });

      let replyText = "";
      try {
        const data = await res.json();
        replyText = String(data?.reply || data?.message || "").trim();
      } catch {
        replyText = "";
      }

      if (!replyText) {
        replyText =
          "Thanks for reaching out to NEXORA GLOBAL! Enjoy 50% OFF today, tracked USA & global shipping (5–9 business days), 12-hour instant cancellation, and 7-day hassle-free returns.";
      }

      setChatMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: "ai", text: replyText },
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "Our VIP concierge line is momentarily busy—enjoy 50% OFF today with tracked shipping (5–9 business days), 12-hour instant cancellation, and 7-day returns!",
        },
      ]);
    } finally {
      setChatSending(false);
    }
  };

  const visibleOrders = useMemo(() => {
    const filterEmail = (currentUser?.email || coEmail || "").trim().toLowerCase();
    if (!filterEmail) return orders;
    const byEmail = orders.filter((o) => o.email.toLowerCase() === filterEmail);
    return byEmail.length > 0 ? byEmail : orders;
  }, [orders, currentUser, coEmail]);

  const galleryForSelected = selectedProduct ? getProductGallery(selectedProduct) : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100 font-sans selection:bg-amber-400/30 selection:text-amber-200">
      {/* Top VIP Flash Sale Bar */}
      <div className="bg-gradient-to-r from-[#070d1d] via-[#131f3d] to-[#070d1d] border-b border-amber-400/20 px-4 py-2 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider uppercase text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            50% OFF VIP Flash Sale Live
          </span>
          <span className="text-slate-500 hidden sm:inline">•</span>
          <span className="text-slate-300">Ends in</span>
          <span className="font-mono font-bold text-amber-300 bg-[#050811]/90 px-2.5 py-0.5 rounded border border-amber-400/30">
            {formattedCountdown}
          </span>
        </div>
      </div>

      {/* Sticky Luxury Glassmorphism Navbar */}
      <header className="sticky top-0 z-40 bg-[#070d1d]/80 backdrop-blur-xl border-b border-amber-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 flex items-center justify-center text-[#050811] font-extrabold text-lg shadow-lg shadow-amber-500/20">
              N
            </div>
            <div className="leading-tight">
              <span className="block font-bold tracking-[0.14em] text-base sm:text-lg bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                NEXORA GLOBAL
              </span>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-slate-400">
                Luxury Tech VIP
              </span>
            </div>
          </a>

          {/* Desktop Live Search */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search luxury tech, gadgets, accessories..."
              className="w-full rounded-full bg-[#050811]/90 border border-slate-700/80 focus:border-amber-400/70 pl-4 pr-9 py-2 text-sm text-white placeholder-slate-400 outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-300 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleOpenOrders}
              className="px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#0d162d]/90 hover:bg-[#142244] text-slate-200 hover:text-amber-300 border border-amber-400/25 transition"
            >
              My Orders
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthError("");
                setAuthModalOpen(true);
              }}
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] hover:brightness-110 transition shadow-lg shadow-amber-500/20 truncate max-w-[140px] sm:max-w-[190px]"
            >
              {currentUser ? currentUser.name : "VIP Login"}
            </button>
          </div>
        </div>

        {/* Mobile Live Search */}
        <div className="md:hidden px-4 pb-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search NEXORA VIP collection..."
            className="w-full rounded-full bg-[#050811]/95 border border-slate-700/80 focus:border-amber-400/70 px-4 py-2 text-sm text-white placeholder-slate-400 outline-none transition"
          />
        </div>
      </header>

      {/* Hero Section + Trust Badges */}
      <section className="relative overflow-hidden border-b border-amber-400/10 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),rgba(11,19,40,0.45)_48%,rgba(5,8,17,1)_80%)] pt-12 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0c152b]/80 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <span>✦</span> Official NEXORA GLOBAL Flagship Storefront
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-5">
            Next-Gen Luxury Tech.{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              50% OFF VIP Access.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-lg leading-relaxed mb-8">
            Engineered for sleek performance and everyday convenience. Watch real product usage demos, lock in 50% OFF flash pricing, and shop with tracked USA &amp; global shipping.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#products"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:brightness-110 transition"
            >
              Shop 50% OFF Collection
            </a>
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="px-7 py-3.5 rounded-full bg-[#0c152b]/85 backdrop-blur-md border border-amber-400/35 text-amber-300 font-semibold text-sm sm:text-base hover:bg-[#132040] transition"
            >
              24/7 VIP AI Concierge
            </button>
          </div>
        </div>

        {/* 4 Mandatory Trust Badges */}
        <div className="max-w-7xl mx-auto mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <div className="rounded-2xl bg-[#0b1328]/80 backdrop-blur-xl border border-amber-400/20 p-4 flex items-start sm:items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-bold text-sm shrink-0">
              %
            </span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">50% OFF Flash Sale</p>
              <p className="text-[11px] text-slate-400">Instant VIP markdowns</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b1328]/80 backdrop-blur-xl border border-amber-400/20 p-4 flex items-start sm:items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-bold text-sm shrink-0">
              ✈
            </span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">Tracked USA &amp; Global Shipping</p>
              <p className="text-[11px] text-slate-400">End-to-end delivery tracking</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b1328]/80 backdrop-blur-xl border border-amber-400/20 p-4 flex items-start sm:items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-bold text-sm shrink-0">
              12h
            </span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">12-Hour Instant Cancel</p>
              <p className="text-[11px] text-slate-400">Self-service in My Orders</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b1328]/80 backdrop-blur-xl border border-amber-400/20 p-4 flex items-start sm:items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 font-bold text-sm shrink-0">
              7d
            </span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">7-Day Hassle-Free Return</p>
              <p className="text-[11px] text-slate-400">Easy return &amp; refund protection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Product Grid */}
      <main id="products" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              VIP Featured Drops
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Inspect product gallery &amp; real usage videos or checkout at 50% OFF.
            </p>
          </div>
          <span className="self-start sm:self-auto text-xs font-semibold text-amber-300 bg-[#0c152b] border border-amber-400/25 px-3.5 py-1.5 rounded-full">
            {loadingProducts ? "Syncing live catalog..." : `${filteredProducts.length} Items Available`}
          </span>
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-3xl bg-[#0b1328]/80 border border-amber-400/15 p-4 h-96 animate-pulse flex flex-col gap-3"
              >
                <div className="h-52 rounded-2xl bg-[#132040]" />
                <div className="h-4 w-3/4 rounded bg-[#132040]" />
                <div className="h-4 w-1/2 rounded bg-[#132040]" />
                <div className="h-10 w-full rounded-xl bg-[#132040] mt-auto" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-[#0b1328]/70 backdrop-blur-xl border border-amber-400/20 p-12 text-center">
            <p className="text-lg font-bold text-amber-300">No products found</p>
            <p className="text-sm text-slate-400 mt-1">
              Try clearing your search filter to see all NEXORA GLOBAL items.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, idx) => {
              const primaryImg =
                (product.Image && String(product.Image).trim()) ||
                getProductGallery(product)[0] ||
                "";
              const hasVideo = Boolean(product.Video && String(product.Video).trim());

              return (
                <article
                  key={`${product.title}-${idx}`}
                  className="group rounded-3xl bg-gradient-to-b from-[#0e1833]/90 to-[#070d1d]/95 backdrop-blur-xl border border-amber-400/15 hover:border-amber-400/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl overflow-hidden flex flex-col"
                >
                  {/* Image Box */}
                  <div
                    onClick={() => openQuickView(product)}
                    className="relative aspect-square bg-[#050811] overflow-hidden cursor-pointer"
                  >
                    {primaryImg ? (
                      <img
                        src={primaryImg}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                        No Image
                      </div>
                    )}

                    {/* 50% OFF Badge */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-gradient-to-r from-amber-200 to-amber-500 text-[#050811] shadow">
                      50% OFF
                    </span>

                    {/* Video Indicator */}
                    {hasVideo && (
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#050811]/85 backdrop-blur-md text-amber-300 border border-amber-400/35">
                        ▶ Usage Video
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="text-left font-bold text-base text-white group-hover:text-amber-300 transition line-clamp-2 mb-2"
                    >
                      {product.title}
                    </button>

                    {product.description && (
                      <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                        {product.description}
                      </p>
                    )}

                    {/* Daraz/Amazon Style Strikethrough + Active Price */}
                    <div className="flex items-baseline gap-2.5 mt-auto mb-4">
                      <span className="text-xl font-extrabold text-amber-300">
                        ${formatPrice(product.price)}
                      </span>
                      <span className="text-sm text-slate-500 line-through">
                        ${formatOriginalPrice(product.price)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="py-2.5 px-3 rounded-xl text-xs font-semibold bg-[#0d1730] hover:bg-[#16254a] text-slate-200 border border-slate-700/80 transition"
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={() => openCheckout(product)}
                        className="py-2.5 px-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] hover:brightness-110 transition shadow-md shadow-amber-500/15"
                      >
                        Buy Now — 50% OFF
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-400/15 bg-[#060a14] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-200 to-amber-500 flex items-center justify-center text-[#050811] font-extrabold">
                  N
                </div>
                <span className="font-bold tracking-wider text-amber-300">NEXORA GLOBAL</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Curated luxury tech &amp; viral lifestyle essentials. Fast tracked USA &amp; global shipping with transparent 12-hour cancellation and 7-day return protection.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-3">
                Policies &amp; Protection
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("shipping")}
                    className="hover:text-amber-300 transition"
                  >
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("cancel")}
                    className="hover:text-amber-300 transition"
                  >
                    12-Hour Cancellation Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("return")}
                    className="hover:text-amber-300 transition"
                  >
                    7-Day Return &amp; Refund Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy("privacy")}
                    className="hover:text-amber-300 transition"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-3">
                VIP Concierge
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-3">
                Need help before or after placing an order? Chat with our 24/7 AI assistant anytime.
              </p>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="px-4 py-2 rounded-full text-xs font-bold border border-amber-400/40 text-amber-300 hover:bg-amber-400/10 transition"
              >
                Launch AI Support Chat
              </button>
            </div>
          </div>

          <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} NEXORA GLOBAL. All rights reserved.</span>
            <span>https://nexora-shop-us.vercel.app</span>
          </div>
        </div>
      </footer>

      {/* Toast Banner */}
      {toastMsg && (
        <div className="fixed top-20 right-4 z-[80] max-w-xs rounded-2xl bg-[#0d1730]/95 backdrop-blur-xl border border-amber-400/40 px-4 py-3 text-xs sm:text-sm font-medium text-amber-200 shadow-2xl">
          {toastMsg}
        </div>
      )}

      {/* ===================== 1. PRODUCT QUICK-VIEW MODAL ===================== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#091022] border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Left: Video + Gallery Stage & Thumbnails */}
              <div className="space-y-3">
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#050811] border border-amber-400/20 flex items-center justify-center">
                  {activeMedia?.type === "video" ? (
                    <video
                      key={activeMedia.src}
                      src={activeMedia.src}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : activeMedia?.type === "image" ? (
                    <img
                      src={activeMedia.src}
                      alt={selectedProduct.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-slate-500">No media available</span>
                  )}
                </div>

                {/* Thumbnails Row */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {selectedProduct.Video && String(selectedProduct.Video).trim() && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMedia({ type: "video", src: String(selectedProduct.Video).trim() })
                      }
                      className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 border transition ${
                        activeMedia?.type === "video"
                          ? "bg-amber-400 text-[#050811] border-amber-300"
                          : "bg-[#050811] text-amber-300 border-amber-400/30 hover:border-amber-400"
                      }`}
                    >
                      ▶ Usage Video
                    </button>
                  )}

                  {galleryForSelected.map((imgUrl, idx) => {
                    const isSelected =
                      activeMedia?.type === "image" && activeMedia.src === imgUrl;
                    return (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setActiveMedia({ type: "image", src: imgUrl })}
                        className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                          isSelected ? "border-amber-400" : "border-slate-800 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${selectedProduct.title} preview ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Product Info & Buy CTA */}
              <div className="flex flex-col">
                <span className="inline-block self-start px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-400/15 text-amber-300 border border-amber-400/30 mb-3">
                  VIP 50% OFF FLASH DEAL
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug mb-3">
                  {selectedProduct.title}
                </h2>

                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-3xl font-extrabold text-amber-300">
                    ${formatPrice(selectedProduct.price)}
                  </span>
                  <span className="text-lg text-slate-500 line-through">
                    ${formatOriginalPrice(selectedProduct.price)}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line mb-6">
                  {selectedProduct.description ||
                    "Premium NEXORA GLOBAL tech release backed by tracked USA & global shipping, 12-hour instant cancellation, and 7-day return & refund protection."}
                </p>

                <div className="rounded-2xl bg-[#050811]/90 border border-slate-800 p-4 space-y-2 text-xs text-slate-300 mb-6">
                  <p>✓ Tracked USA &amp; Global Shipping (5–9 business days)</p>
                  <p>✓ Instant cancellation available within 12 hours of ordering</p>
                  <p>✓ 7-day hassle-free return &amp; refund for damaged/defective items</p>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout(selectedProduct)}
                  className="mt-auto w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:brightness-110 transition"
                >
                  Buy Now — 50% OFF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== 2. SEAMLESS 2-STEP CHECKOUT MODAL ===================== */}
      {checkoutProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-[#091022] border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setCheckoutProduct(null)}
              aria-label="Close checkout"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
              Step 1 of 2 • Shipping &amp; Order Log
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-1 mb-4">VIP Express Checkout</h2>

            {/* Summary Bar */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#050811] border border-amber-400/20 p-3.5 mb-5">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{checkoutProduct.title}</p>
                <p className="text-xs text-slate-400">50% OFF VIP Price</p>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-base font-extrabold text-amber-300">
                  ${formatPrice(checkoutProduct.price)}
                </span>
                <span className="block text-xs text-slate-500 line-through">
                  ${formatOriginalPrice(checkoutProduct.price)}
                </span>
              </div>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={coName}
                  onChange={(e) => setCoName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={coEmail}
                    onChange={(e) => setCoEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={coPhone}
                    onChange={(e) => setCoPhone(e.target.value)}
                    placeholder="+1 555 234 5678"
                    className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Country *</label>
                <input
                  type="text"
                  required
                  value={coCountry}
                  onChange={(e) => setCoCountry(e.target.value)}
                  placeholder="United States"
                  className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Full Shipping Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={coAddress}
                  onChange={(e) => setCoAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Suite 4B, New York, NY 10001"
                  className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingCheckout}
                className="w-full py-3.5 mt-2 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:brightness-110 transition disabled:opacity-60"
              >
                {submittingCheckout
                  ? "Logging Order & Redirecting to Gumroad..."
                  : "Continue to Secure Gumroad Payment →"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===================== 3. CUSTOMER AUTH MODAL ===================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-[#091022] border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close account modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            {currentUser ? (
              <div className="text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-200 to-amber-500 text-[#050811] font-extrabold text-xl mx-auto flex items-center justify-center">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white">{currentUser.name}</h2>
                  <p className="text-sm text-amber-300">{currentUser.email}</p>
                </div>
                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthModalOpen(false);
                      handleOpenOrders();
                    }}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-bold text-sm"
                  >
                    Open My Orders
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-3 rounded-full border border-slate-700 text-slate-300 hover:text-white text-sm"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#050811] border border-slate-800 mb-6">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                    }}
                    className={`py-2 rounded-full text-xs font-bold transition ${
                      authMode === "login"
                        ? "bg-gradient-to-r from-amber-200 to-amber-500 text-[#050811]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthError("");
                    }}
                    className={`py-2 rounded-full text-xs font-bold transition ${
                      authMode === "signup"
                        ? "bg-gradient-to-r from-amber-200 to-amber-500 text-[#050811]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                  {authMode === "signup" && (
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Password *</label>
                    <input
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                  {authError && <p className="text-xs text-red-400">{authError}</p>}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-sm hover:brightness-110 transition"
                  >
                    {authMode === "login" ? "Log In" : "Create VIP Account"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== 4. MY ORDERS PORTAL MODAL ===================== */}
      {ordersModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-[#091022] border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setOrdersModalOpen(false)}
              aria-label="Close my orders"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pr-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                  VIP Order Management
                </span>
                <h2 className="text-2xl font-extrabold text-white">My Orders</h2>
              </div>
              {loadingOrders && (
                <span className="text-xs text-amber-300 animate-pulse">Syncing live orders...</span>
              )}
            </div>

            <div className="overflow-y-auto space-y-4 pr-1 flex-1">
              {visibleOrders.length === 0 ? (
                <div className="rounded-2xl bg-[#050811] border border-slate-800 p-8 text-center">
                  <p className="text-sm font-semibold text-slate-300">No orders found yet.</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Place an order or log in with your order email to view and manage your orders.
                  </p>
                </div>
              ) : (
                visibleOrders.map((order) => {
                  const elapsedMs = Date.now() - new Date(order.orderDate).getTime();
                  const isCancelled = order.status.toLowerCase().includes("cancel");
                  const canCancel = !isCancelled && elapsedMs <= 12 * 3600 * 1000;
                  const canReturn = elapsedMs <= 7 * 86400 * 1000;
                  const isBusy = actionBusyId === order.orderId;

                  return (
                    <div
                      key={order.orderId}
                      className="rounded-2xl bg-[#050811]/95 border border-amber-400/20 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-mono font-bold text-amber-300">
                            {order.orderId}
                          </span>
                          <span className="text-xs text-slate-500 ml-2.5">
                            {new Date(order.orderDate).toLocaleString()}
                          </span>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                          {order.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm sm:text-base font-bold text-white">{order.product}</p>
                        <p className="text-sm font-extrabold text-amber-300">
                          ${formatPrice(order.price)}
                        </p>
                      </div>

                      <p className="text-xs text-slate-400">
                        {order.name} • {order.email} {order.country ? `• ${order.country}` : ""}
                      </p>

                      {/* Time-Gated Action Buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-2.5">
                        {canCancel ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleInstantCancel(order)}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-400/40 transition disabled:opacity-50"
                          >
                            {isBusy ? "Processing..." : "12-Hour Instant Cancel"}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                          >
                            {isCancelled ? "Order Cancelled" : "12h Cancel Window Closed"}
                          </button>
                        )}

                        {canReturn ? (
                          <button
                            type="button"
                            onClick={() => {
                              setReturnTargetOrder(order);
                              setReturnReason("");
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 border border-amber-400/35 transition"
                          >
                            7-Day Return &amp; Refund
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed"
                          >
                            7-Day Return Window Closed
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

      {/* ===================== 5. 7-DAY RETURN REASON MODAL ===================== */}
      {returnTargetOrder && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-[#091022] border border-amber-400/35 p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setReturnTargetOrder(null)}
              aria-label="Close return modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            <h3 className="text-xl font-extrabold text-white">7-Day Return &amp; Refund</h3>
            <p className="text-xs text-amber-300 mt-1 mb-4">
              Order {returnTargetOrder.orderId} — {returnTargetOrder.product}
            </p>

            <form onSubmit={handleReturnSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Reason / Damage Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder="Describe any defect, damage, or issue with your order..."
                  className="w-full rounded-xl bg-[#050811] border border-slate-700 focus:border-amber-400 px-3.5 py-2.5 text-sm text-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReturn}
                className="w-full py-3 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-sm hover:brightness-110 transition disabled:opacity-60"
              >
                {submittingReturn ? "Submitting Request..." : "Submit Return / Refund Request"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===================== 6. POLICY MODAL ===================== */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#091022] border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              aria-label="Close policy modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#050811] border border-slate-700 text-slate-300 hover:text-amber-300 flex items-center justify-center"
            >
              ✕
            </button>

            {activePolicy === "shipping" && (
              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <h2 className="text-2xl font-extrabold text-amber-300">Shipping Policy</h2>
                <p>
                  NEXORA GLOBAL provides tracked USA and worldwide shipping. Orders are processed swiftly and typically arrive within <strong>5–9 business days</strong> depending on destination and customs clearance.
                </p>
                <p>
                  Please verify your full shipping address and phone number during checkout so carrier tracking updates reach you without delay.
                </p>
              </div>
            )}

            {activePolicy === "cancel" && (
              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <h2 className="text-2xl font-extrabold text-amber-300">
                  12-Hour Cancellation Policy
                </h2>
                <p>
                  Customers may request an instant order cancellation within <strong>12 hours</strong> of placing an order directly inside the <strong>My Orders</strong> portal.
                </p>
                <p>
                  Once the 12-hour window passes, orders enter fulfillment dispatch and the self-service cancellation option automatically closes.
                </p>
              </div>
            )}

            {activePolicy === "return" && (
              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <h2 className="text-2xl font-extrabold text-amber-300">
                  7-Day Return &amp; Refund Policy
                </h2>
                <p>
                  We offer a <strong>7-day return &amp; refund window</strong> for damaged, defective, or eligible items. Submit your return details inside <strong>My Orders</strong> while the 7-day window is active.
                </p>
                <p>
                  Our support team reviews every request promptly to coordinate a replacement or refund.
                </p>
              </div>
            )}

            {activePolicy === "privacy" && (
              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <h2 className="text-2xl font-extrabold text-amber-300">Privacy Policy</h2>
                <p>
                  NEXORA GLOBAL collects only the contact and shipping details necessary to process orders, provide customer support, and deliver your purchases.
                </p>
                <p>
                  Payment processing is completed securely via Gumroad, and account preferences or order history may also be stored locally on your device for convenience.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== 7. 24/7 FLOATING VIP AI CHAT WIDGET ===================== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
        {chatOpen && (
          <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 h-[450px] rounded-3xl bg-[#091022]/95 backdrop-blur-xl border border-amber-400/35 shadow-2xl flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#0d1834] to-[#132247] border-b border-amber-400/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 text-[#050811] font-extrabold text-xs flex items-center justify-center">
                  AI
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-tight">NEXORA VIP Concierge</p>
                  <p className="text-[11px] text-emerald-400">● Online 24/7</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Minimize chat"
                className="text-slate-400 hover:text-amber-300 text-sm px-1.5 py-0.5"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm">
              {chatMessages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.sender === "user"
                      ? "ml-auto bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-medium rounded-br-sm"
                      : "bg-[#0e1936] text-slate-200 border border-amber-400/15 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {chatSending && (
                <div className="bg-[#0e1936] text-amber-300 border border-amber-400/15 rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs inline-block">
                  Concierge is typing...
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleChatSubmit}
              className="p-3 bg-[#050811]/90 border-t border-amber-400/15 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask anything about products or shipping..."
                className="flex-1 rounded-full bg-[#0b1328] border border-slate-700 focus:border-amber-400 px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-400 outline-none"
              />
              <button
                type="submit"
                disabled={chatSending}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-[#050811] font-extrabold text-xs hover:brightness-110 transition disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </div>
        )}

        {/* Floating Golden Bubble */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Toggle 24/7 VIP AI Support Chat"
          className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#050811] font-extrabold text-sm shadow-2xl shadow-amber-500/35 hover:scale-105 active:scale-95 transition flex items-center justify-center"
        >
          {chatOpen ? "✕" : "VIP AI"}
        </button>
      </div>
    </div>
  );
}
