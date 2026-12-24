```tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

// ==========================================
// EXACT API ENDPOINTS & GUMROAD URL
// ==========================================
const SCRIPT_HOST = "https://script.google.com/macros/s/";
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
const GUMROAD_CHECKOUT_URL = "https://nexora325.gumroad.com/l/hgact";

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

// ==========================================
// TYPES & INTERFACES
// ==========================================
interface RawProduct {
  title?: string;
  price?: number | string;
  Image?: string;
  buy_link?: string;
  Images?: string;
  description?: string;
  Video?: string;
  [key: string]: unknown;
}

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  images: string[];
  buyLink: string;
  description: string;
  video: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface RawOrderRow {
  orderId?: string;
  "Order ID"?: string;
  id?: string;
  orderDate?: string;
  Date?: string;
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  address?: string;
  product?: string;
  "Product Name"?: string;
  price?: string | number;
  "Selling Price"?: string | number;
  status?: string;
  Status?: string;
  tracking?: string;
  "Tracking Number"?: string;
  [key: string]: unknown;
}

interface NormalizedOrder {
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

interface AccountUser {
  name: string;
  email: string;
  password?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

type PolicyType = "shipping" | "cancel" | "return" | "privacy" | null;

// ==========================================
// STATIC DATA & HELPERS
// ==========================================
const SOCIAL_PROOF_POPUPS = [
  { name: "Daniel M.", city: "Austin, TX", ago: "4 mins ago" },
  { name: "Sophia R.", city: "New York, NY", ago: "7 mins ago" },
  { name: "Marcus K.", city: "Los Angeles, CA", ago: "11 mins ago" },
  { name: "Elena V.", city: "Miami, FL", ago: "15 mins ago" },
  { name: "Liam T.", city: "Seattle, WA", ago: "19 mins ago" },
];

const VERIFIED_REVIEWS = [
  {
    reviewer: "Jonathan H.",
    location: "San Francisco, CA",
    title: "Looks sharp on camera and works right out of the box.",
    quote:
      "Caught the demo, ordered during the 50% OFF EXCLUSIVE FLASH SALE, and got tracked delivery in 6 days.",
  },
  {
    reviewer: "Claire D.",
    location: "Chicago, IL",
    title: "Fast concierge help and smooth checkout.",
    quote:
      "Asked the 24/7 Live AI Concierge about shipping speed before ordering. Super quick and well packed.",
  },
  {
    reviewer: "David W.",
    location: "Boston, MA",
    title: "Everyday upgrade at half price.",
    quote:
      "Clean studio finish, zero clutter, and reliable day-to-day performance.",
  },
];

const POLICY_DOCS: Record<
  Exclude<PolicyType, null>,
  { heading: string; tag: string; items: string[] }
> = {
  shipping: {
    heading: "5–9 Day Tracked Shipping",
    tag: "Insured Delivery • Supported Regions",
    items: [
      "NEXORA GLOBAL offers free insured tracked shipping during our 50% OFF EXCLUSIVE FLASH SALE across supported countries including the USA, UK, Canada, Australia, UAE, and select EU countries.",
      "Delivery typically arrives within 5–9 business days with live tracking available anytime via Track Order.",
    ],
  },
  cancel: {
    heading: "12-Hour Instant Cancel Policy",
    tag: "Self-Service Order Window",
    items: [
      "Orders placed within the past 12 hours qualify for Cancel Order (12h) directly inside My Orders in your Account portal.",
      "Select Cancel Order (12h), provide your reason, and submit immediately.",
    ],
  },
  return: {
    heading: "7-Day Hassle-Free Return Policy",
    tag: "Post-Dispatch Protection Window",
    items: [
      "When an order is between 12 hours and 7 days old and has not been cancelled or already requested for return, Return / Refund (7d) appears in My Orders.",
      "Items should be returned in original condition with all accessories intact.",
    ],
  },
  privacy: {
    heading: "Privacy & Payment Security",
    tag: "256-Bit Encrypted Checkout",
    items: [
      "Checkout flows use 256-bit SSL encryption and trusted payment support.",
      "Account details, bag items, and order history are stored in browser localStorage for fast access and self-service requests.",
    ],
  },
};

function formatTimerHHMMSS(totalSec: number): string {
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

function parseGallery(mainImg: string, imagesCsv?: string): string[] {
  const list: string[] = [];
  if (mainImg && mainImg.trim()) {
    list.push(mainImg.trim());
  }
  if (imagesCsv && typeof imagesCsv === "string") {
    const splitItems = imagesCsv
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !list.includes(s));
    list.push(...splitItems);
  }
  return list.length > 0 ? list : [""];
}

function normalizeOrder(raw: RawOrderRow, fallbackIndex: number): NormalizedOrder {
  const rawPrice = raw.price ?? raw["Selling Price"] ?? "0.00";
  const priceStr = String(rawPrice).replace(/[^0-9.]/g, "") || "0.00";
  return {
    id: String(
      raw.orderId ||
        raw["Order ID"] ||
        raw.id ||
        "NX-" + String(100000 + fallbackIndex)
    ).trim(),
    product: String(
      raw.product || raw["Product Name"] || "NEXORA Gadget"
    ).trim(),
    price: priceStr,
    date: String(raw.orderDate || raw.Date || "").trim(),
    status: String(raw.status || raw.Status || "Pending").trim(),
    tracking: String(
      raw.tracking || raw["Tracking Number"] || "Pending"
    ).trim(),
    name: String(raw.name || "").trim(),
    email: String(raw.email || "").trim(),
    phone: String(raw.phone || "").trim(),
    country: String(raw.country || "United States").trim(),
    address: String(raw.address || "").trim(),
  };
}

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function NexoraGlobalPage() {
  // Hydration-safe timer & clock state (no Date.now(), new Date(), or Math.random() in render)
  const [nowMs, setNowMs] = useState<number>(0);
  const [countdownSeconds, setCountdownSeconds] = useState<number>(
    10 * 3600 + 34 * 60 + 19
  );

  // Catalog state
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Cart drawer state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);

  // Video Quick-View modal state
  const [quickViewItem, setQuickViewItem] = useState<Product | null>(null);
  const [mediaIndex, setMediaIndex] = useState<number>(0);
  const [detailTab, setDetailTab] = useState<"overview" | "specs" | "reviews">(
    "overview"
  );
  const [viewersCount, setViewersCount] = useState<number>(16);

  // Express Checkout modal state
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [checkoutBag, setCheckoutBag] = useState<CartItem[]>([]);
  const [fullName, setFullName] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [countrySelect, setCountrySelect] = useState<string>("United States");
  const [addressInput, setAddressInput] = useState<string>("");
  const [submittingCheckout, setSubmittingCheckout] = useState<boolean>(false);
  const [checkoutMsg, setCheckoutMsg] = useState<string>("");

  // Track Order modal state
  const [trackOpen, setTrackOpen] = useState<boolean>(false);
  const [trackEmailInput, setTrackEmailInput] = useState<string>("");
  const [trackingLoading, setTrackingLoading] = useState<boolean>(false);
  const [trackingError, setTrackingError] = useState<string>("");
  const [trackingSearched, setTrackingSearched] = useState<boolean>(false);
  const [trackedList, setTrackedList] = useState<NormalizedOrder[]>([]);

  // Account & My Orders modal state
  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [accountNameInput, setAccountNameInput] = useState<string>("");
  const [accountEmailInput, setAccountEmailInput] = useState<string>("");
  const [accountPasswordInput, setAccountPasswordInput] = useState<string>("");
  const [accountError, setAccountError] = useState<string>("");
  const [loggedInUser, setLoggedInUser] = useState<AccountUser | null>(null);
  const [storedOrders, setStoredOrders] = useState<NormalizedOrder[]>([]);

  // Cancel / Return modal state
  const [orderActionState, setOrderActionState] = useState<{
    actionType: "cancel" | "return";
    order: NormalizedOrder;
  } | null>(null);
  const [reasonText, setReasonText] = useState<string>("");
  const [submittingAction, setSubmittingAction] = useState<boolean>(false);
  const [actionFeedback, setActionFeedback] = useState<string>("");

  // Policy modal state
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  // Social-proof toast state
  const [popupIndex, setPopupIndex] = useState<number>(0);
  const [popupVisible, setPopupVisible] = useState<boolean>(false);
  const [popupDismissed, setPopupDismissed] = useState<boolean>(false);

  // 24/7 Live AI Concierge widget state
  const [conciergeOpen, setConciergeOpen] = useState<boolean>(false);
  const [conciergeText, setConciergeText] = useState<string>("");
  const [conciergeSending, setConciergeSending] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! Welcome to NEXORA GLOBAL. Ask our 24/7 Live AI Concierge about Trending Viral Drops, 5–9 day tracked shipping, or order support.",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Subtle notice banner
  const [toastBanner, setToastBanner] = useState<string>("");

  // ==========================================
  // EFFECTS (CLIENT-ONLY)
  // ==========================================
  useEffect(() => {
    setNowMs(Date.now());
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const savedUser = window.localStorage.getItem("nexora_viral_user");
      if (savedUser) {
        const parsed = JSON.parse(savedUser) as AccountUser;
        setLoggedInUser(parsed);
        setFullName(parsed.name || "");
        setEmailInput(parsed.email || "");
        setTrackEmailInput(parsed.email || "");
      }

      const savedOrdersRaw = window.localStorage.getItem("nexora_viral_orders");
      if (savedOrdersRaw) {
        const parsedOrders = JSON.parse(savedOrdersRaw) as RawOrderRow[];
        if (Array.isArray(parsedOrders)) {
          setStoredOrders(
            parsedOrders.map((row, idx) => normalizeOrder(row, idx))
          );
        }
      }

      const savedCartRaw = window.localStorage.getItem("nexora_viral_cart");
      if (savedCartRaw) {
        const parsedCart = JSON.parse(savedCartRaw) as CartItem[];
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      }
    } catch {
      // Ignore storage access failure
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("nexora_viral_cart", JSON.stringify(cart));
    } catch {
      // Ignore storage write failure
    }
  }, [cart]);

  useEffect(() => {
    let mounted = true;
    async function loadDrops() {
      setLoadingProducts(true);
      try {
        const res = await fetch(PRODUCT_API_URL, { cache: "no-store" });
        const json = await res.json();
        const rawList: RawProduct[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.products)
            ? json.products
            : [];

        const cleaned: Product[] = rawList
          .filter((item) => item && (item.title || item.Image))
          .map((item, idx) => {
            const numericPrice = Number(
              String(item.price ?? "0").replace(/[^0-9.]/g, "")
            );
            const mainImg =
              typeof item.Image === "string" ? item.Image.trim() : "";
            const gallery = parseGallery(
              mainImg,
              typeof item.Images === "string" ? item.Images : ""
            );
            return {
              id: "viral-drop-" + String(idx),
              title:
                typeof item.title === "string" && item.title.trim()
                  ? item.title.trim()
                  : "NEXORA Viral Gadget " + String(idx + 1),
              price:
                Number.isFinite(numericPrice) && numericPrice > 0
                  ? numericPrice
                  : 39.99,
              image: gallery[0] || mainImg,
              images: gallery,
              buyLink:
                typeof item.buy_link === "string" && item.buy_link.trim()
                  ? item.buy_link.trim()
                  : GUMROAD_CHECKOUT_URL,
              description:
                typeof item.description === "string" && item.description.trim()
                  ? item.description.trim()
                  : "Designed for viral-grade simplicity, crisp studio presentation, and reliable everyday performance.",
              video: typeof item.Video === "string" ? item.Video.trim() : "",
            };
          });

        if (mounted) {
          setProducts(cleaned);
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

    loadDrops();
    return () => {
      mounted = false;
    };
  }, []);

  // Social-proof toast cycling every 18 seconds
  useEffect(() => {
    if (popupDismissed) return;
    const showTimeout = window.setTimeout(() => {
      setPopupVisible(true);
    }, 3200);

    const intervalId = window.setInterval(() => {
      setPopupVisible(false);
      window.setTimeout(() => {
        setPopupIndex((prev) => (prev + 1) % SOCIAL_PROOF_POPUPS.length);
        setPopupVisible(true);
      }, 600);
    }, 18000);

    return () => {
      window.clearTimeout(showTimeout);
      window.clearInterval(intervalId);
    };
  }, [popupDismissed]);

  useEffect(() => {
    if (conciergeOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, conciergeOpen]);

  useEffect(() => {
    if (!toastBanner) return;
    const t = window.setTimeout(() => setToastBanner(""), 3000);
    return () => window.clearTimeout(t);
  }, [toastBanner]);

  // ==========================================
  // DERIVED STATE
  // ==========================================
  const visibleProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, searchTerm]);

  const heroProduct = products.length > 0 ? products[0] : null;

  const cartItemCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [cart]
  );

  const checkoutTotal = useMemo(
    () =>
      checkoutBag.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [checkoutBag]
  );

  const isCountrySupported = SUPPORTED_COUNTRIES.includes(countrySelect);

  const myOrdersList = useMemo(() => {
    if (!loggedInUser?.email) return storedOrders;
    const matched = storedOrders.filter(
      (ord) => ord.email.toLowerCase() === loggedInUser.email.toLowerCase()
    );
    return matched.length > 0 ? matched : storedOrders;
  }, [loggedInUser, storedOrders]);

  // ==========================================
  // HANDLERS
  // ==========================================
  function addProductToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartDrawerOpen(true);
    setToastBanner(product.title + " added to Cart.");
  }

  function adjustQty(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function openQuickViewModal(product: Product, startOnVideo?: boolean) {
    setQuickViewItem(product);
    setMediaIndex(startOnVideo && product.video ? -1 : 0);
    setDetailTab("overview");
    setViewersCount(14 + Math.floor(Math.random() * 9));
  }

  function startSingleBuy(product: Product) {
    setCheckoutBag([{ product, quantity: 1 }]);
    setCheckoutMsg("");
    setCheckoutOpen(true);
  }

  function startCartCheckout() {
    if (cart.length === 0) return;
    setCheckoutBag([...cart]);
    setCheckoutMsg("");
    setCartDrawerOpen(false);
    setCheckoutOpen(true);
  }

  async function submitCheckoutOrder() {
    setCheckoutMsg("");
    if (!isCountrySupported) {
      setCheckoutMsg(
        "Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE & Select EU Countries."
      );
      return;
    }

    if (
      !fullName.trim() ||
      !emailInput.trim() ||
      !phoneInput.trim() ||
      !addressInput.trim()
    ) {
      setCheckoutMsg("Please complete Name, Email, Phone, and Shipping Address.");
      return;
    }

    setSubmittingCheckout(true);
    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toISOString();
    const productNames = checkoutBag
      .map((i) => i.product.title + " (x" + String(i.quantity) + ")")
      .join(", ");
    const totalPrice = checkoutTotal.toFixed(2);

    const payload = {
      orderId,
      orderDate,
      name: fullName.trim(),
      email: emailInput.trim(),
      phone: phoneInput.trim(),
      country: countrySelect,
      address: addressInput.trim(),
      product: productNames,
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
      // Proceed to redirect
    }

    try {
      const existingRaw = window.localStorage.getItem("nexora_viral_orders");
      const existingRows: RawOrderRow[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      const updatedRaw = [payload, ...existingRows];
      window.localStorage.setItem(
        "nexora_viral_orders",
        JSON.stringify(updatedRaw)
      );
      setStoredOrders(updatedRaw.map((r, idx) => normalizeOrder(r, idx)));
      setCart([]);
    } catch {
      // Ignore storage error
    }

    const redirectUrl =
      GUMROAD_CHECKOUT_URL +
      "?wanted=true&email=" +
      encodeURIComponent(emailInput.trim()) +
      "&price=" +
      encodeURIComponent(totalPrice);

    setSubmittingCheckout(false);
    window.location.href = redirectUrl;
  }

  async function lookupOrderByEmail() {
    setTrackingError("");
    setTrackingSearched(false);
    const targetEmail = trackEmailInput.trim();
    if (!targetEmail) {
      setTrackingError("Please enter an email address.");
      return;
    }

    setTrackingLoading(true);
    try {
      const res = await fetch(
        ORDER_API_URL + "?email=" + encodeURIComponent(targetEmail)
      );
      const data = await res.json();
      const rows: RawOrderRow[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
          ? data.orders
          : data && (data.orderId || data["Order ID"])
            ? [data]
            : [];
      setTrackedList(rows.map((r, i) => normalizeOrder(r, i)));
      setTrackingSearched(true);
    } catch {
      const localFound = storedOrders.filter(
        (o) => o.email.toLowerCase() === targetEmail.toLowerCase()
      );
      setTrackedList(localFound);
      setTrackingSearched(true);
      if (localFound.length === 0) {
        setTrackingError("Could not reach live order status. Please try again.");
      }
    } finally {
      setTrackingLoading(false);
    }
  }

  function handleAccountSubmit() {
    setAccountError("");
    const cleanEmail = accountEmailInput.trim().toLowerCase();
    const cleanPass = accountPasswordInput.trim();

    if (
      !cleanEmail ||
      !cleanPass ||
      (authMode === "signup" && !accountNameInput.trim())
    ) {
      setAccountError("Please complete all required account fields.");
      return;
    }

    try {
      const usersRaw = window.localStorage.getItem("nexora_viral_users");
      const users: AccountUser[] = usersRaw ? JSON.parse(usersRaw) : [];

      if (authMode === "signup") {
        const exists = users.find((u) => u.email.toLowerCase() === cleanEmail);
        if (exists) {
          setAccountError(
            "An account with this email already exists. Please sign in."
          );
          return;
        }
        const created: AccountUser = {
          name: accountNameInput.trim(),
          email: cleanEmail,
          password: cleanPass,
        };
        window.localStorage.setItem(
          "nexora_viral_users",
          JSON.stringify([...users, created])
        );
        window.localStorage.setItem("nexora_viral_user", JSON.stringify(created));
        setLoggedInUser(created);
        setFullName(created.name);
        setEmailInput(created.email);
        setTrackEmailInput(created.email);
        setAccountPasswordInput("");
        setToastBanner("Welcome, " + created.name + ".");
      } else {
        const found = users.find(
          (u) => u.email.toLowerCase() === cleanEmail && u.password === cleanPass
        );
        if (!found) {
          setAccountError("Invalid email or password.");
          return;
        }
        window.localStorage.setItem("nexora_viral_user", JSON.stringify(found));
        setLoggedInUser(found);
        setFullName(found.name);
        setEmailInput(found.email);
        setTrackEmailInput(found.email);
        setAccountPasswordInput("");
        setToastBanner("Signed in as " + found.name + ".");
      }
    } catch {
      setAccountError("Local storage is unavailable in this browser.");
    }
  }

  function handleLogoutUser() {
    try {
      window.localStorage.removeItem("nexora_viral_user");
    } catch {
      // Ignore
    }
    setLoggedInUser(null);
    setToastBanner("Signed out.");
  }

  async function submitOrderAction() {
    if (!orderActionState) return;
    if (!reasonText.trim()) {
      setActionFeedback("Please enter a reason before submitting.");
      return;
    }

    setSubmittingAction(true);
    setActionFeedback("");

    const { actionType, order } = orderActionState;
    const endpoint = actionType === "cancel" ? CANCEL_API_URL : RETURN_API_URL;
    const bodyData =
      actionType === "cancel"
        ? {
            orderId: order.id,
            orderDate: order.date,
            name: order.name,
            email: order.email,
            phone: order.phone,
            product: order.product,
            price: order.price,
            reason: reasonText.trim(),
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
            reason: reasonText.trim(),
          };

    try {
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(bodyData),
      });

      const nextStatus =
        actionType === "cancel" ? "Cancelled" : "Return Requested";
      setStoredOrders((prev) => {
        const updated = prev.map((item) =>
          item.id === order.id ? { ...item, status: nextStatus } : item
        );
        try {
          window.localStorage.setItem(
            "nexora_viral_orders",
            JSON.stringify(updated)
          );
        } catch {
          // Ignore
        }
        return updated;
      });

      setActionFeedback(
        actionType === "cancel"
          ? "Order cancelled within 12-hour window."
          : "7-day return & refund request submitted."
      );
      setReasonText("");
      window.setTimeout(() => {
        setOrderActionState(null);
        setActionFeedback("");
      }, 1500);
    } catch {
      setActionFeedback("Request sent. Our support team will follow up.");
    } finally {
      setSubmittingAction(false);
    }
  }

  async function sendConciergeMessage(quickPrompt?: string) {
    const prompt = (quickPrompt ?? conciergeText).trim();
    if (!prompt || conciergeSending) return;

    setConciergeText("");
    setChatHistory((prev) => [...prev, { role: "user", text: prompt }]);
    setConciergeSending(true);

    try {
      const res = await fetch(WEB_SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          email: loggedInUser?.email || "Website Visitor",
          message: prompt,
        }),
      });
      const json = await res.json();
      const botReply =
        typeof json?.reply === "string" && json.reply.trim()
          ? json.reply.trim()
          : "Thanks for reaching out! Our concierge team is here to help.";
      setChatHistory((prev) => [...prev, { role: "assistant", text: botReply }]);
    } catch {
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Could not connect to concierge support right now. Please try again or use Track Order.",
        },
      ]);
    } finally {
      setConciergeSending(false);
    }
  }

  function jumpToViralDrops() {
    document
      .getElementById("trending-viral-drops")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  const currentPopup = SOCIAL_PROOF_POPUPS[popupIndex];
  const quickViewMediaUrl = quickViewItem
    ? quickViewItem.images[mediaIndex] || quickViewItem.image
    : "";

  const trustPillars = [
    "50% OFF Flash Sale",
    "5–9 Day Tracked Shipping",
    "12-Hour Instant Cancel",
    "7-Day Hassle-Free Return",
  ];

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A] selection:bg-[#059669]/15 selection:text-[#0F172A]">
      {/* Custom Keyframe Animations (animate-floatSlow & animate-shimmerSweep) */}
      <style dangerouslySetInnerHTML={{ __html: "@keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } } @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } .animate-floatSlow { animation: floatSlow 4s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.5s infinite; }" }} />

      {/* Transient Notification Pill */}
      {toastBanner && (
        <div className="fixed top-28 right-5 z-[95] rounded-xl border border-slate-200 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>{toastBanner}</span>
          </div>
        </div>
      )}

      {/* STICKY TOP URGENCY BAR + FLOATING GLASS HEADER */}
      <div className="sticky top-0 z-50">
        <div className="bg-slate-950 px-4 py-2 text-center text-[11px] sm:text-xs font-semibold tracking-wider text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>
              ⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING
            </span>
            <span className="rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 font-mono text-amber-300">
              {formatTimerHHMMSS(countdownSeconds)}
            </span>
          </div>
        </div>

        <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            {/* Geometric NEXORA GLOBAL Logo */}
            <a
              href="#top"
              className="group flex items-center gap-2.5 shrink-0"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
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

            {/* Live Search Bar */}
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
                placeholder="Search trending viral drops..."
                className="w-full bg-transparent text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Header Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTrackOpen(true)}
                className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
              >
                Account
              </button>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-all duration-300 cursor-pointer"
              >
                <span>Cart</span>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#059669] px-1.5 text-[11px] font-bold text-white transition-transform duration-300">
                  {cartItemCount}
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* MAIN STUDIO CONTENT */}
      <main id="top">
        {/* ANIMATED SPOTLIGHT HERO + TRUST BAR */}
        <section className="bg-[#F8FAFC] border-b border-slate-200/80">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
            {/* Pulsing Warehouse Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#059669] uppercase shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
              </span>
              <span>LIVE IN US &amp; GLOBAL WAREHOUSES</span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Hero Left */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold tracking-wide text-[#059669] uppercase">
                  OFFICIAL FLAGSHIP STORE
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-[#0F172A]">
                  Viral Smart Tech That Upgrades Your Everyday Life.
                </h1>

                <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                  Studio-tested gadgets engineered for instant impact. Claim{" "}
                  <span className="font-bold text-[#DC2626]">
                    50% OFF EXCLUSIVE FLASH SALE
                  </span>{" "}
                  pricing with 5–9 day insured tracked shipping.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 text-sm">
                  <span className="font-bold text-amber-500">4.98 ★</span>
                  <span className="font-medium text-slate-700">
                    (2,480+ Verified US &amp; Global Buyers)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={jumpToViralDrops}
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

              {/* Hero Right: Floating Levitating Showcase Card */}
              <div className="lg:col-span-5">
                <div className="animate-floatSlow rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#DC2626] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase">
                      50% OFF FLASH DEAL
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]" />
                      </span>
                      <span>In Stock</span>
                    </span>
                  </div>

                  {loadingProducts || !heroProduct ? (
                    <div className="space-y-3">
                      <div className="aspect-video w-full rounded-xl bg-slate-100 animate-pulse" />
                      <div className="h-5 w-2/3 rounded bg-slate-100 animate-pulse" />
                      <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
                    </div>
                  ) : (
                    <>
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-950">
                        {heroProduct.video ? (
                          <video
                            src={heroProduct.video}
                            muted
                            autoPlay
                            loop
                            playsInline
                            className="h-full w-full object-cover"
                          />
                        ) : heroProduct.image ? (
                          <img
                            src={heroProduct.image}
                            alt={heroProduct.title}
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
                          {heroProduct.title}
                        </h2>
                        <div className="flex items-baseline gap-2 shrink-0">
                          <span className="text-xl font-extrabold text-[#059669]">
                            {"$" + heroProduct.price.toFixed(2)}
                          </span>
                          <span className="text-xs text-slate-400 line-through">
                            {"$" + (heroProduct.price * 2).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openQuickViewModal(heroProduct, true)}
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

            {/* 4-PILLAR TRUST BAR */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {trustPillars.map((label) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-[#0F172A] shadow-2xs hover:border-emerald-300 transition-all duration-300"
                >
                  <span className="h-2 w-2 rounded-full bg-[#059669] shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRENDING VIRAL DROPS GRID */}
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

            {/* Mobile Search */}
            <div className="flex md:hidden items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search trending viral drops..."
                className="w-full bg-transparent text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((sk) => (
                <div
                  key={sk}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
                >
                  <div className="aspect-square w-full rounded-xl bg-slate-100 animate-pulse" />
                  <div className="h-5 w-3/4 rounded bg-slate-100 animate-pulse" />
                  <div className="h-4 w-1/3 rounded bg-slate-100 animate-pulse" />
                  <div className="h-11 w-full rounded-xl bg-slate-100 animate-pulse" />
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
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
              {visibleProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
                >
                  <div
                    onClick={() => openQuickViewModal(product, false)}
                    className="relative aspect-square w-full overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC] cursor-pointer"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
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

                    {product.video && (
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
                        {product.title}
                      </h3>
                      <div className="flex items-baseline gap-2 pt-0.5">
                        <span className="text-xl font-extrabold text-[#0F172A]">
                          {"$" + product.price.toFixed(2)}
                        </span>
                        <span className="text-sm text-slate-400 line-through">
                          {"$" + (product.price * 2).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => openQuickViewModal(product, false)}
                          className="rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
                        >
                          Quick View
                        </button>
                        <button
                          type="button"
                          onClick={() => addProductToCart(product)}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition-all duration-300 cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => startSingleBuy(product)}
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

        {/* VERIFIED REVIEWS SECTION */}
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <div className="text-xs font-extrabold tracking-wider text-[#059669] uppercase">
                Verified Reviews
              </div>
              <h2 className="mt-1 text-3xl font-extrabold text-[#0F172A]">
                Loved By Everyday Buyers
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {VERIFIED_REVIEWS.map((rev) => (
                <div
                  key={rev.reviewer}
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
                      {rev.reviewer}
                    </span>
                    <span className="text-slate-400">
                      {" • " + rev.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN LIGHT FOOTER */}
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
                onClick={() => setActivePolicy("shipping")}
                className="hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                Shipping Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy("cancel")}
                className="hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                12-Hour Cancel
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy("return")}
                className="hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                7-Day Return
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy("privacy")}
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

      {/* ========================================== */}
      {/* VIDEO QUICK-VIEW MODAL                     */}
      {/* ========================================== */}
      {quickViewItem && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xl transition-all duration-300">
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close Quick View"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Media Stage & Thumbnails */}
              <div className="space-y-3">
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                  {quickViewItem.video && mediaIndex === -1 ? (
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
                      src={quickViewMediaUrl}
                      alt={quickViewItem.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {quickViewItem.video && (
                    <button
                      type="button"
                      onClick={() => setMediaIndex(-1)}
                      className={
                        "h-14 w-16 rounded-xl border text-[11px] font-bold cursor-pointer " +
                        (mediaIndex === -1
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
                      onClick={() => setMediaIndex(idx)}
                      className={
                        "h-14 w-14 overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer " +
                        (mediaIndex === idx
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

              {/* Product Details & Tabs */}
              <div className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                    </span>
                    <span>
                      {String(viewersCount) + " shoppers viewing this right now"}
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
                    <span className="rounded bg-red-50 border border-red-200 px-2 py-0.5 text-[11px] font-bold text-[#DC2626]">
                      50% OFF FLASH DEAL
                    </span>
                  </div>

                  {/* Tab Bar */}
                  <div className="flex gap-4 border-b border-slate-200 pt-2">
                    {(
                      [
                        { key: "overview", label: "Overview" },
                        { key: "specs", label: "Specs" },
                        { key: "reviews", label: "Verified Reviews" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setDetailTab(tab.key)}
                        className={
                          "pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                          (detailTab === tab.key
                            ? "border-[#059669] text-[#059669]"
                            : "border-transparent text-slate-400 hover:text-slate-700")
                        }
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="min-h-[115px] pt-1 text-sm text-slate-600 leading-relaxed">
                    {detailTab === "overview" && <p>{quickViewItem.description}</p>}
                    {detailTab === "specs" && (
                      <ul className="list-disc space-y-1.5 pl-4">
                        <li>Studio-grade build &amp; instant everyday readiness</li>
                        <li>5–9 Day Insured Tracked Shipping on supported regions</li>
                        <li>12-Hour Instant Cancel &amp; 7-Day Return eligibility</li>
                      </ul>
                    )}
                    {detailTab === "reviews" && (
                      <div className="space-y-2">
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-xs text-amber-500">★★★★★</div>
                          <p className="mt-1 text-xs text-slate-700">
                            &ldquo;Arrived fast and matched the demo video cleanly.&rdquo;
                          </p>
                          <div className="mt-1 text-[10px] text-slate-400">
                            Kevin B. • Verified Buyer
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = quickViewItem;
                      setQuickViewItem(null);
                      startSingleBuy(chosen);
                    }}
                    className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition-all duration-300 cursor-pointer"
                  >
                    <span className="relative z-10">
                      {"Buy Now — 50% OFF ($" + quickViewItem.price.toFixed(2) + ")"}
                    </span>
                    <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = quickViewItem;
                      setQuickViewItem(null);
                      addProductToCart(chosen);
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

      {/* ========================================== */}
      {/* SLIDE-OUT CART DRAWER                      */}
      {/* ========================================== */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-[75] flex justify-end bg-slate-950/60 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                {"Your Cart (" + String(cartItemCount) + ")"}
              </h3>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-2.5 text-center text-xs font-bold text-[#059669]">
              🎉 FREE Insured Tracked Shipping + 50% OFF Applied!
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
                      className="h-16 w-16 rounded-lg object-cover bg-white"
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
                          onClick={() => adjustQty(entry.product.id, -1)}
                          className="h-7 w-7 rounded-md border border-slate-200 bg-white text-xs font-bold hover:bg-slate-50 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs font-bold">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustQty(entry.product.id, 1)}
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
                  <span>50% OFF Savings</span>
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
                  onClick={startCartCheckout}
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

      {/* ========================================== */}
      {/* EXPRESS CHECKOUT MODAL (SUPPORTED COUNTRY) */}
      {/* ========================================== */}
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
                5–9 Day Insured Tracked Shipping • 50% OFF Applied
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
                value={countrySelect}
                onChange={(e) => setCountrySelect(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
              >
                {SUPPORTED_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Other Country">Other Country</option>
              </select>

              {!isCountrySupported && (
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

            {checkoutMsg && (
              <p className="text-xs font-semibold text-[#DC2626]">
                {checkoutMsg}
              </p>
            )}

            <button
              type="button"
              disabled={!isCountrySupported || submittingCheckout}
              onClick={submitCheckoutOrder}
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

      {/* ========================================== */}
      {/* TRACK ORDER MODAL                          */}
      {/* ========================================== */}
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
                Live Lookup
              </div>
              <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
                Track Order
              </h3>
            </div>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter checkout email..."
                value={trackEmailInput}
                onChange={(e) => setTrackEmailInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                disabled={trackingLoading}
                onClick={lookupOrderByEmail}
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

      {/* ========================================== */}
      {/* ACCOUNT & MY ORDERS PORTAL                 */}
      {/* ========================================== */}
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

            {!loggedInUser ? (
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
                    Log In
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
                  onClick={handleAccountSubmit}
                  className="relative overflow-hidden w-full rounded-xl bg-[#059669] py-3 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <span className="relative z-10">
                    {authMode === "login" ? "Sign In" : "Sign Up"}
                  </span>
                  <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0F172A]">
                      {"My Orders — " + loggedInUser.name}
                    </h3>
                    <p className="text-xs text-slate-500">{loggedInUser.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogoutUser}
                    className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>

                {myOrdersList.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No orders found in My Orders yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {myOrdersList.map((ord) => {
                      const isFinalStatus =
                        ord.status === "Cancelled" ||
                        ord.status === "Return Requested";
                      const parsedDateMs = new Date(ord.date).getTime();
                      const elapsedMs =
                        nowMs > 0 && Number.isFinite(parsedDateMs)
                          ? nowMs - parsedDateMs
                          : -1;

                      const showCancel12h =
                        !isFinalStatus &&
                        elapsedMs >= 0 &&
                        elapsedMs <= 12 * 3600 * 1000;

                      const showReturn7d =
                        !isFinalStatus &&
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

                          {showCancel12h && (
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setReasonText("");
                                  setActionFeedback("");
                                  setOrderActionState({
                                    actionType: "cancel",
                                    order: ord,
                                  });
                                }}
                                className="rounded-lg bg-[#DC2626] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                              >
                                Cancel Order (12h)
                              </button>
                            </div>
                          )}

                          {showReturn7d && (
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setReasonText("");
                                  setActionFeedback("");
                                  setOrderActionState({
                                    actionType: "return",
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

      {/* ========================================== */}
      {/* CANCEL / RETURN REASON MODAL               */}
      {/* ========================================== */}
      {orderActionState && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
            <h4 className="text-lg font-extrabold text-[#0F172A]">
              {orderActionState.actionType === "cancel"
                ? "Cancel Order (12h)"
                : "Return / Refund (7d)"}
            </h4>
            <p className="text-xs text-slate-500">
              {"Order " +
                orderActionState.order.id +
                " — " +
                orderActionState.order.product}
            </p>
            <textarea
              rows={3}
              placeholder="Enter reason..."
              value={reasonText}
              onChange={(e) => setReasonText(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A]"
            />
            {actionFeedback && (
              <p className="text-xs font-bold text-[#059669]">
                {actionFeedback}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOrderActionState(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={submittingAction}
                onClick={submitOrderAction}
                className="rounded-xl bg-[#059669] px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                {submittingAction ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* POLICY MODAL                               */}
      {/* ========================================== */}
      {activePolicy && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              ✕
            </button>
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-[#059669] uppercase">
                {POLICY_DOCS[activePolicy].tag}
              </div>
              <h3 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
                {POLICY_DOCS[activePolicy].heading}
              </h3>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {POLICY_DOCS[activePolicy].items.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* LIVE SOCIAL-PROOF TOAST (BOTTOM-LEFT)      */}
      {/* ========================================== */}
      {!popupDismissed && popupVisible && currentPopup && (
        <div className="fixed bottom-5 left-5 z-[60] max-w-xs rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl transition-all duration-500">
          <div className="flex items-start justify-between gap-3">
            <div className="text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#0F172A]">
                <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
                <span>{currentPopup.name + " • " + currentPopup.city}</span>
              </div>
              <div className="mt-0.5 text-slate-500">
                {"Purchased " + currentPopup.ago}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPopupVisible(false);
                setPopupDismissed(true);
              }}
              aria-label="Close notification"
              className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* 24/7 FLOATING LIVE AI CONCIERGE WIDGET     */}
      {/* ========================================== */}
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

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs bg-[#F8FAFC]">
              {chatHistory.map((m, idx) => (
                <div
                  key={idx}
                  className={
                    "flex " + (m.role === "user" ? "justify-end" : "justify-start")
                  }
                >
                  <div
                    className={
                      "max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed " +
                      (m.role === "user"
                        ? "bg-[#059669] text-white font-medium"
                        : "border border-slate-200 bg-white text-[#0F172A]")
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {conciergeSending && (
                <div className="text-[11px] text-slate-400">Typing...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 py-2">
              {[
                "5–9 day shipping info?",
                "12h Cancel & 7d Return",
                "Where is my order?",
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendConciergeMessage(chip)}
                  className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:border-[#059669] hover:text-[#059669] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex gap-2 border-t border-slate-200 bg-white p-2.5">
              <input
                type="text"
                placeholder="Ask 24/7 Live AI Concierge..."
                value={conciergeText}
                onChange={(e) => setConciergeText(e.target.value)}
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
  );
}

```
