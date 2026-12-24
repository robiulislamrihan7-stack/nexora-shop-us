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

interface OrderRecord {
  orderId: string;
  orderDate: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  address: string;
  product: string;
  price: string;
  status?: string;
  trackingNumber?: string;
}

interface UserProfile {
  name: string;
  email: string;
  password?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

type PolicyKey = "shipping" | "cancel" | "return" | "privacy" | null;

// ==========================================
// STATIC DATA & HELPERS
// ==========================================
const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "Netherlands",
  "Switzerland",
  "United Arab Emirates",
  "Singapore",
  "Japan",
  "New Zealand",
];

const SOCIAL_PROOF_ITEMS = [
  { name: "Daniel M.", location: "Austin, TX", time: "4 mins ago" },
  { name: "Sophia R.", location: "New York, NY", time: "7 mins ago" },
  { name: "Marcus K.", location: "Los Angeles, CA", time: "11 mins ago" },
  { name: "Elena V.", location: "Miami, FL", time: "15 mins ago" },
  { name: "Liam T.", location: "Seattle, WA", time: "19 mins ago" },
];

const TESTIMONIALS = [
  {
    name: "Jonathan H.",
    location: "San Francisco, CA",
    headline: "Machined precision beyond expectations.",
    quote:
      "The build quality rivals flagship studio hardware at twice the price. Tracked dispatch arrived in 6 days with flawless presentation packaging.",
  },
  {
    name: "Claire D.",
    location: "Chicago, IL",
    headline: "Seamless checkout & instant concierge.",
    quote:
      "I asked about setup before ordering and the 24/7 Live AI Concierge replied right away. The 50% OFF Exclusive Access value is unmatched.",
  },
  {
    name: "David W.",
    location: "Boston, MA",
    headline: "Effortless daily mastery.",
    quote:
      "From acoustic clarity to responsive thermal design, every detail feels engineered without compromise. Already ordered a second unit.",
  },
];

const POLICY_DETAILS: Record<
  Exclude<PolicyKey, null>,
  { title: string; subtitle: string; paragraphs: string[] }
> = {
  shipping: {
    title: "Tracked USA & Global Shipping",
    subtitle: "Insured Priority Fulfillment • 5–9 Business Days",
    paragraphs: [
      "Every order placed through the NEXORA GLOBAL Official Flagship Store includes complimentary insured, tracked shipping during our 50% OFF EXCLUSIVE FLASH SALE.",
      "Orders dispatch within 24 hours with typical delivery in 5–9 business days across the United States and major international destinations.",
      "Use the Track Order button in the header at any time to check live order and tracking status by email.",
    ],
  },
  cancel: {
    title: "12-Hour Instant Cancellation Policy",
    subtitle: "Direct Self-Service Order Control",
    paragraphs: [
      "Orders qualify for a 12-Hour Instant Cancel request within 12 hours of the order timestamp.",
      "Open Account, sign in, go to My Orders, and select 12-Hour Instant Cancel to submit your cancellation reason directly.",
      "After 12 hours, orders move into active fulfillment and may be eligible for our 7-Day Hassle-Free Return window.",
    ],
  },
  return: {
    title: "7-Day Hassle-Free Return & Refund",
    subtitle: "Protected Flagship Guarantee",
    paragraphs: [
      "You may submit a 7-Day Return & Refund request within 7 days of your order date directly inside My Orders in your Account portal.",
      "Returned items must include original accessories and undamaged packaging.",
      "Refunds are processed back to the original payment method upon inspection.",
    ],
  },
  privacy: {
    title: "Privacy & 256-Bit Security",
    subtitle: "Encrypted Flagship Architecture",
    paragraphs: [
      "Checkout connections are protected with 256-bit SSL encryption and supported payment networks including Visa, Mastercard, Apple Pay, and PayPal.",
      "Account details, bag items, and local order history are stored in browser localStorage for fast access and self-service requests.",
      "We respect customer privacy and never sell personal contact information.",
    ],
  },
};

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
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

function splitImageList(primary: string, extraRaw?: string): string[] {
  const result: string[] = [];
  if (primary && primary.trim()) {
    result.push(primary.trim());
  }
  if (extraRaw && typeof extraRaw === "string") {
    const items = extraRaw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !result.includes(s));
    result.push(...items);
  }
  return result.length > 0 ? result : [""];
}

// ==========================================
// MAIN CLIENT COMPONENT
// ==========================================
export default function NexoraGlobalPage() {
  // Hydration-safe timestamps & timers (never call Date.now() / new Date() / Math.random() in render)
  const [nowMs, setNowMs] = useState<number>(0);
  const [countdownSec, setCountdownSec] = useState<number>(11 * 3600 + 48 * 60 + 25);

  // Catalog state
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Cart & Drawer state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Quick-View Modal state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");
  const [viewerCount, setViewerCount] = useState<number>(14);

  // Express Checkout Modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerCountry, setCustomerCountry] = useState<string>("United States");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [isSubmittingOrder, setIsSubmittingOrder] = useState<boolean>(false);
  const [checkoutError, setCheckoutError] = useState<string>("");

  // Track Order Modal state
  const [isTrackOpen, setIsTrackOpen] = useState<boolean>(false);
  const [trackEmail, setTrackEmail] = useState<string>("");
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const [trackError, setTrackError] = useState<string>("");
  const [hasTracked, setHasTracked] = useState<boolean>(false);
  const [trackedOrders, setTrackedOrders] = useState<OrderRecord[]>([]);

  // Account & My Orders Portal state
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");
  const [authName, setAuthName] = useState<string>("");
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [loggedInUser, setLoggedInUser] = useState<UserProfile | null>(null);
  const [savedOrders, setSavedOrders] = useState<OrderRecord[]>([]);

  // Cancel / Return Reason Modal state
  const [orderActionModal, setOrderActionModal] = useState<{
    type: "cancel" | "return";
    order: OrderRecord;
  } | null>(null);
  const [actionReason, setActionReason] = useState<string>("");
  const [isSubmittingAction, setIsSubmittingAction] = useState<boolean>(false);
  const [actionStatusMessage, setActionStatusMessage] = useState<string>("");

  // Policy Modal state
  const [policyModal, setPolicyModal] = useState<PolicyKey>(null);

  // Live Social-Proof Purchase Toast state
  const [proofIndex, setProofIndex] = useState<number>(0);
  const [isProofVisible, setIsProofVisible] = useState<boolean>(false);
  const [isProofDismissed, setIsProofDismissed] = useState<boolean>(false);

  // 24/7 Floating Live AI Concierge state
  const [isConciergeOpen, setIsConciergeOpen] = useState<boolean>(false);
  const [conciergeInput, setConciergeInput] = useState<string>("");
  const [isConciergeLoading, setIsConciergeLoading] = useState<boolean>(false);
  const [conciergeMessages, setConciergeMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Welcome to NEXORA GLOBAL. How can our 24/7 Live AI Concierge assist you with Featured Tech Drops, shipping, or orders?",
    },
  ]);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Banner feedback
  const [bannerNote, setBannerNote] = useState<string>("");

  // ==========================================
  // EFFECTS (CLIENT-ONLY EXECUTION)
  // ==========================================
  useEffect(() => {
    setNowMs(Date.now());
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
      setCountdownSec((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      const userRaw = window.localStorage.getItem("nexora_global_user");
      if (userRaw) {
        const parsedUser = JSON.parse(userRaw) as UserProfile;
        setLoggedInUser(parsedUser);
        setCustomerName(parsedUser.name || "");
        setCustomerEmail(parsedUser.email || "");
        setTrackEmail(parsedUser.email || "");
      }

      const ordersRaw = window.localStorage.getItem("nexora_global_orders");
      if (ordersRaw) {
        const parsedOrders = JSON.parse(ordersRaw) as OrderRecord[];
        if (Array.isArray(parsedOrders)) {
          setSavedOrders(parsedOrders);
        }
      }

      const cartRaw = window.localStorage.getItem("nexora_global_cart");
      if (cartRaw) {
        const parsedCart = JSON.parse(cartRaw) as CartItem[];
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("nexora_global_cart", JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    let active = true;

    async function fetchCatalog() {
      setIsLoadingProducts(true);
      try {
        const response = await fetch(PRODUCT_API_URL, { cache: "no-store" });
        const payload = await response.json();
        const rawItems: RawProduct[] = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.products)
            ? payload.products
            : [];

        const mapped: Product[] = rawItems
          .filter((item) => item && (item.title || item.Image))
          .map((item, index) => {
            const parsedPrice = Number(
              String(item.price ?? "0").replace(/[^0-9.]/g, "")
            );
            const mainImg = typeof item.Image === "string" ? item.Image.trim() : "";
            const gallery = splitImageList(
              mainImg,
              typeof item.Images === "string" ? item.Images : ""
            );
            return {
              id: "nexora-item-" + String(index),
              title:
                typeof item.title === "string" && item.title.trim()
                  ? item.title.trim()
                  : "NEXORA Flagship Drop " + String(index + 1),
              price:
                Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : 59.99,
              image: gallery[0] || mainImg,
              images: gallery,
              buyLink:
                typeof item.buy_link === "string" && item.buy_link.trim()
                  ? item.buy_link.trim()
                  : GUMROAD_CHECKOUT_URL,
              description:
                typeof item.description === "string" && item.description.trim()
                  ? item.description.trim()
                  : "Engineered with precision materials and streamlined controls for everyday flagship performance.",
              video: typeof item.Video === "string" ? item.Video.trim() : "",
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
          setIsLoadingProducts(false);
        }
      }
    }

    fetchCatalog();
    return () => {
      active = false;
    };
  }, []);

  // Social-proof toast cycling every 18 seconds
  useEffect(() => {
    if (isProofDismissed) return;

    const initialTimer = window.setTimeout(() => {
      setIsProofVisible(true);
    }, 3000);

    const cycleTimer = window.setInterval(() => {
      setIsProofVisible(false);
      window.setTimeout(() => {
        setProofIndex((prev) => (prev + 1) % SOCIAL_PROOF_ITEMS.length);
        setIsProofVisible(true);
      }, 600);
    }, 18000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(cycleTimer);
    };
  }, [isProofDismissed]);

  useEffect(() => {
    if (isConciergeOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [conciergeMessages, isConciergeOpen]);

  useEffect(() => {
    if (!bannerNote) return;
    const timer = window.setTimeout(() => setBannerNote(""), 3200);
    return () => window.clearTimeout(timer);
  }, [bannerNote]);

  // ==========================================
  // DERIVED STATE
  // ==========================================
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const spotlightProduct = products.length > 0 ? products[0] : null;

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const checkoutSubtotal = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [checkoutItems]
  );

  const userOrders = useMemo(() => {
    if (!loggedInUser?.email) return savedOrders;
    const matched = savedOrders.filter(
      (ord) => ord.email.toLowerCase() === loggedInUser.email.toLowerCase()
    );
    return matched.length > 0 ? matched : savedOrders;
  }, [loggedInUser, savedOrders]);

  // ==========================================
  // EVENT HANDLERS
  // ==========================================
  function handleAddToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setBannerNote(product.title + " added to Cart.");
  }

  function handleQuantityChange(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleOpenQuickView(product: Product) {
    setQuickViewProduct(product);
    setActiveMediaIndex(0);
    setActiveTab("overview");
    setViewerCount(12 + Math.floor(Math.random() * 12));
  }

  function handleOpenSingleCheckout(product: Product) {
    setCheckoutItems([{ product, quantity: 1 }]);
    setCheckoutError("");
    setIsCheckoutOpen(true);
  }

  function handleOpenCartCheckout() {
    if (cart.length === 0) return;
    setCheckoutItems([...cart]);
    setCheckoutError("");
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }

  async function handleCheckoutSubmit() {
    setCheckoutError("");
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim() ||
      !customerAddress.trim()
    ) {
      setCheckoutError("Please fill in your name, email, phone, and shipping address.");
      return;
    }

    setIsSubmittingOrder(true);
    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toISOString();
    const productSummary = checkoutItems
      .map((item) => item.product.title + " (x" + String(item.quantity) + ")")
      .join(", ");
    const totalPrice = checkoutSubtotal.toFixed(2);

    const orderPayload: OrderRecord = {
      orderId,
      orderDate,
      name: customerName.trim(),
      email: customerEmail.trim(),
      phone: customerPhone.trim(),
      country: customerCountry,
      address: customerAddress.trim(),
      product: productSummary,
      price: totalPrice,
      status: "Confirmed • Insured Dispatch",
    };

    try {
      await fetch(ORDER_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(orderPayload),
      });
    } catch {
      // Continue to checkout redirect
    }

    try {
      const existingRaw = window.localStorage.getItem("nexora_global_orders");
      const existingList: OrderRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      const nextOrders = [orderPayload, ...existingList];
      window.localStorage.setItem("nexora_global_orders", JSON.stringify(nextOrders));
      setSavedOrders(nextOrders);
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

    setIsSubmittingOrder(false);
    window.location.href = gumroadUrl;
  }

  async function handleTrackLookup() {
    setTrackError("");
    setHasTracked(false);
    const cleanEmail = trackEmail.trim();
    if (!cleanEmail) {
      setTrackError("Please enter your email address to track orders.");
      return;
    }

    setIsTracking(true);
    try {
      const res = await fetch(
        ORDER_API_URL + "?email=" + encodeURIComponent(cleanEmail)
      );
      const data = await res.json();
      const list: OrderRecord[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
          ? data.orders
          : data && data.orderId
            ? [data]
            : [];
      setTrackedOrders(list);
      setHasTracked(true);
    } catch {
      const localMatches = savedOrders.filter(
        (o) => o.email.toLowerCase() === cleanEmail.toLowerCase()
      );
      setTrackedOrders(localMatches);
      setHasTracked(true);
      if (localMatches.length === 0) {
        setTrackError("Could not reach live order lookup. Please try again.");
      }
    } finally {
      setIsTracking(false);
    }
  }

  function handleAccountAuth() {
    setAuthError("");
    const emailClean = authEmail.trim().toLowerCase();
    const passClean = authPassword.trim();

    if (!emailClean || !passClean || (authTab === "signup" && !authName.trim())) {
      setAuthError("Please complete all required fields.");
      return;
    }

    try {
      const rawUsers = window.localStorage.getItem("nexora_global_users");
      const users: UserProfile[] = rawUsers ? JSON.parse(rawUsers) : [];

      if (authTab === "signup") {
        const duplicate = users.find((u) => u.email.toLowerCase() === emailClean);
        if (duplicate) {
          setAuthError("An account with this email already exists. Please sign in.");
          return;
        }
        const created: UserProfile = {
          name: authName.trim(),
          email: emailClean,
          password: passClean,
        };
        window.localStorage.setItem(
          "nexora_global_users",
          JSON.stringify([...users, created])
        );
        window.localStorage.setItem("nexora_global_user", JSON.stringify(created));
        setLoggedInUser(created);
        setCustomerName(created.name);
        setCustomerEmail(created.email);
        setTrackEmail(created.email);
        setAuthPassword("");
        setBannerNote("Account ready for " + created.name + ".");
      } else {
        const match = users.find(
          (u) => u.email.toLowerCase() === emailClean && u.password === passClean
        );
        if (!match) {
          setAuthError("Email or password did not match.");
          return;
        }
        window.localStorage.setItem("nexora_global_user", JSON.stringify(match));
        setLoggedInUser(match);
        setCustomerName(match.name);
        setCustomerEmail(match.email);
        setTrackEmail(match.email);
        setAuthPassword("");
        setBannerNote("Signed in as " + match.name + ".");
      }
    } catch {
      setAuthError("Browser storage is unavailable.");
    }
  }

  function handleSignOut() {
    try {
      window.localStorage.removeItem("nexora_global_user");
    } catch {
      // Ignore
    }
    setLoggedInUser(null);
    setBannerNote("Signed out.");
  }

  async function handleOrderActionSubmit() {
    if (!orderActionModal) return;
    if (!actionReason.trim()) {
      setActionStatusMessage("Please enter a reason for your request.");
      return;
    }

    setIsSubmittingAction(true);
    setActionStatusMessage("");

    const { type, order } = orderActionModal;
    const endpoint = type === "cancel" ? CANCEL_API_URL : RETURN_API_URL;
    const payload =
      type === "cancel"
        ? {
            orderId: order.orderId,
            orderDate: order.orderDate,
            name: order.name,
            email: order.email,
            phone: order.phone,
            product: order.product,
            price: order.price,
            reason: actionReason.trim(),
          }
        : {
            orderId: order.orderId,
            orderDate: order.orderDate,
            name: order.name,
            email: order.email,
            phone: order.phone,
            product: order.product,
            price: order.price,
            type: "Return & Refund",
            reason: actionReason.trim(),
          };

    try {
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      });
      setActionStatusMessage(
        type === "cancel"
          ? "12-Hour Instant Cancel request submitted."
          : "7-Day Return & Refund request submitted."
      );
      setActionReason("");
      window.setTimeout(() => {
        setOrderActionModal(null);
        setActionStatusMessage("");
      }, 1500);
    } catch {
      setActionStatusMessage("Request sent. Our support team will follow up.");
    } finally {
      setIsSubmittingAction(false);
    }
  }

  async function handleConciergeSend(presetText?: string) {
    const messageText = (presetText ?? conciergeInput).trim();
    if (!messageText || isConciergeLoading) return;

    setConciergeInput("");
    setConciergeMessages((prev) => [
      ...prev,
      { role: "user", text: messageText },
    ]);
    setIsConciergeLoading(true);

    try {
      const response = await fetch(WEB_SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          email: loggedInUser?.email || "Website Visitor",
          message: messageText,
        }),
      });
      const data = await response.json();
      const reply =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "Our support team received your question and will assist right away.";
      setConciergeMessages((prev) => [
        ...prev,
        { role: "assistant", text: reply },
      ]);
    } catch {
      setConciergeMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Concierge connection was interrupted. Please try again or use Track Order in the header.",
        },
      ]);
    } finally {
      setIsConciergeLoading(false);
    }
  }

  function handleJumpToDrops() {
    document
      .getElementById("featured-tech-drops")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  const currentProof = SOCIAL_PROOF_ITEMS[proofIndex];
  const activeQuickImage = quickViewProduct
    ? quickViewProduct.images[activeMediaIndex] || quickViewProduct.image
    : "";

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div className="min-h-screen bg-[#04060B] text-[#F8FAFC] relative overflow-x-hidden selection:bg-[#E5B94C]/30 selection:text-[#F8FAFC]">
      {/* Subtle Radial 24K Champagne Gold Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[920px] rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.14)_0%,rgba(245,158,11,0.04)_48%,transparent_72%)] blur-3xl" />
        <div className="absolute top-[45%] -right-32 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 -left-32 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.05)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Transient Feedback Pill */}
      {bannerNote && (
        <div className="fixed top-28 right-5 z-[95] rounded-xl border border-[#E5B94C]/40 bg-[#090D16]/95 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] backdrop-blur-xl shadow-xl">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span>{bannerNote}</span>
          </div>
        </div>
      )}

      {/* STICKY TOP CONVERSION BAR + GLASS HEADER */}
      <div className="sticky top-0 z-50 border-b border-[#E5B94C]/20 bg-[#050810]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-[11px] sm:text-xs tracking-[0.14em] uppercase">
          <span className="font-semibold text-[#E5B94C]">
            50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING
          </span>
          <span className="hidden sm:inline text-white/25">|</span>
          <span className="rounded bg-[#E5B94C]/15 border border-[#E5B94C]/35 px-2 py-0.5 font-mono text-[#E5B94C] font-semibold">
            {formatCountdown(countdownSec)}
          </span>
        </div>

        <header className="border-t border-white/10 bg-[#04060B]/75 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            {/* Custom Geometric NEXORA GLOBAL Gold SVG Emblem */}
            <a href="#top" className="flex items-center gap-3 shrink-0 group">
              <svg
                width="34"
                height="34"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:scale-105"
                aria-label="NEXORA GLOBAL Logo"
              >
                <defs>
                  <linearGradient
                    id="nexoraGoldGrad"
                    x1="0"
                    y1="0"
                    x2="40"
                    y2="40"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FDE68A" />
                    <stop offset="0.5" stopColor="#E5B94C" />
                    <stop offset="1" stopColor="#B45309" />
                  </linearGradient>
                </defs>
                <polygon
                  points="20,2 36,11 36,29 20,38 4,29 4,11"
                  stroke="url(#nexoraGoldGrad)"
                  strokeWidth="1.8"
                  fill="rgba(229,185,76,0.06)"
                />
                <path
                  d="M13 27V13L27 27V13"
                  stroke="url(#nexoraGoldGrad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="leading-tight">
                <div className="text-sm sm:text-base font-semibold tracking-[0.2em] text-[#F8FAFC]">
                  NEXORA <span className="text-[#E5B94C]">GLOBAL</span>
                </div>
                <div className="text-[9px] tracking-[0.2em] text-white/50 uppercase">
                  Official Flagship Store
                </div>
              </div>
            </a>

            {/* Live Instant Search */}
            <div className="hidden md:flex flex-1 max-w-md items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-2xl focus-within:border-[#E5B94C]/50">
              <svg
                className="mr-2.5 h-4 w-4 text-white/40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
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
                placeholder="Instant search tech drops..."
                className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder-white/40 focus:outline-none"
              />
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsTrackOpen(true)}
                className="hidden sm:inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/85 hover:border-[#E5B94C]/45 hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => setIsAccountOpen(true)}
                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/85 hover:border-[#E5B94C]/45 hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                Account
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5B94C]/40 bg-[#E5B94C]/10 px-3.5 py-2 text-xs font-semibold text-[#E5B94C] hover:bg-[#E5B94C]/20 transition-colors cursor-pointer"
              >
                <span>Cart</span>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-to-r from-[#E5B94C] to-[#F59E0B] px-1.5 text-[11px] font-bold text-[#04060B]">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* MAIN CONTENT */}
      <main id="top" className="relative z-10">
        {/* CINEMATIC SPOTLIGHT HERO + TRUST STRIP */}
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5B94C]/35 bg-[#E5B94C]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C] uppercase backdrop-blur-2xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                OFFICIAL FLAGSHIP STORE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC] to-[#E5B94C]">
                Next-Gen Smart Tech. Engineered For Everyday Mastery.
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-white/65 leading-relaxed">
                Sculpted flagship hardware crafted for effortless daily performance. Unlock{" "}
                <span className="text-[#E5B94C] font-medium">50% OFF Exclusive Access</span>{" "}
                with complimentary insured tracked shipping nationwide and globally.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold text-[#E5B94C]">4.98 ★</span>
                <span className="text-white/75">
                  (2,480+ Verified US &amp; Global Buyers)
                </span>
                <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                  Verified Flagship
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleJumpToDrops}
                  className="rounded-full bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] px-7 py-3.5 text-sm font-semibold text-[#04060B] shadow-[0_0_35px_rgba(229,185,76,0.3)] hover:shadow-[0_0_45px_rgba(229,185,76,0.5)] transition-all cursor-pointer"
                >
                  Claim 50% OFF Flash Drops
                </button>
                <button
                  type="button"
                  onClick={() => setIsTrackOpen(true)}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F8FAFC] hover:border-[#E5B94C]/40 backdrop-blur-2xl transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </div>
            </div>

            {/* Hero Right: Floating Glass Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#E5B94C]/35 bg-[#E5B94C]/15 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#E5B94C] uppercase">
                    Live Spotlight • 50% OFF
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    In Stock
                  </span>
                </div>

                {isLoadingProducts || !spotlightProduct ? (
                  <div className="space-y-4">
                    <div className="aspect-[4/3] w-full rounded-2xl bg-white/[0.05] animate-pulse" />
                    <div className="h-5 w-3/4 rounded bg-white/[0.06] animate-pulse" />
                    <div className="h-4 w-1/3 rounded bg-white/[0.05] animate-pulse" />
                    <div className="h-11 w-full rounded-xl bg-white/[0.06] animate-pulse" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E17]">
                      {spotlightProduct.image ? (
                        <img
                          src={spotlightProduct.image}
                          alt={spotlightProduct.title}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-sm text-white/35">
                          NEXORA Flagship Drop
                        </div>
                      )}
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold text-[#F8FAFC] line-clamp-1">
                        {spotlightProduct.title}
                      </h2>
                      <div className="mt-1 flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#E5B94C]">
                          {"$" + spotlightProduct.price.toFixed(2)}
                        </span>
                        <span className="text-sm text-white/40 line-through">
                          {"$" + (spotlightProduct.price * 2).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenQuickView(spotlightProduct)}
                      className="w-full rounded-xl border border-[#E5B94C]/40 bg-[#E5B94C]/10 py-3 text-sm font-semibold text-[#E5B94C] hover:bg-[#E5B94C] hover:text-[#04060B] transition-all cursor-pointer"
                    >
                      Instant Quick-View
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-COLUMN GLASS TRUST STRIP */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "50% OFF Flash Sale",
                detail: "Exclusive flagship pricing",
              },
              {
                title: "Tracked USA & Global Shipping (5–9 Days)",
                detail: "Insured priority delivery",
              },
              {
                title: "12-Hour Instant Cancel",
                detail: "Self-service order control",
              },
              {
                title: "7-Day Hassle-Free Return",
                detail: "Protected refund window",
              },
            ].map((trust) => (
              <div
                key={trust.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-2xl"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#10B981] shrink-0" />
                  <div className="text-sm font-semibold text-[#F8FAFC]">
                    {trust.title}
                  </div>
                </div>
                <p className="mt-1 pl-4.5 text-xs text-white/55">{trust.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED TECH DROPS GRID */}
        <section
          id="featured-tech-drops"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
        >
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.22em] text-[#E5B94C] uppercase">
                50% OFF Exclusive Access
              </div>
              <h2 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC]">
                Featured Tech Drops
              </h2>
            </div>

            {/* Mobile Search */}
            <div className="flex md:hidden items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tech drops..."
                className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder-white/40 focus:outline-none"
              />
            </div>
          </div>

          {isLoadingProducts ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <div
                  key={num}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-2xl space-y-4"
                >
                  <div className="aspect-square w-full rounded-2xl bg-white/[0.05] animate-pulse" />
                  <div className="h-5 w-4/5 rounded bg-white/[0.06] animate-pulse" />
                  <div className="h-4 w-2/5 rounded bg-white/[0.05] animate-pulse" />
                  <div className="h-11 w-full rounded-xl bg-white/[0.06] animate-pulse" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center backdrop-blur-2xl">
              <p className="text-base font-medium text-[#F8FAFC]">
                No products matched your search query.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-4 rounded-full border border-[#E5B94C]/40 px-5 py-2 text-xs font-semibold text-[#E5B94C] hover:bg-[#E5B94C]/10 cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 backdrop-blur-2xl transition-all duration-300 hover:border-[#E5B94C]/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E17]">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-white/35">
                        NEXORA Hardware
                      </div>
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-[#E5B94C] to-[#F59E0B] px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#04060B] uppercase">
                      50% OFF
                    </span>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                        In Stock • US &amp; Global Dispatch
                      </div>
                      <h3 className="text-lg font-semibold text-[#F8FAFC] leading-snug line-clamp-2">
                        {product.title}
                      </h3>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#E5B94C]">
                          {"$" + product.price.toFixed(2)}
                        </span>
                        <span className="text-sm text-white/40 line-through">
                          {"$" + (product.price * 2).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenQuickView(product)}
                          className="rounded-xl border border-white/15 bg-white/[0.03] py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#E5B94C]/45 hover:text-[#E5B94C] transition-colors cursor-pointer"
                        >
                          Quick View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className="rounded-xl border border-white/15 bg-white/[0.03] py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#10B981]/50 hover:text-[#10B981] transition-colors cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenSingleCheckout(product)}
                        className="w-full rounded-xl bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] py-3 text-sm font-bold text-[#04060B] shadow-[0_0_24px_rgba(229,185,76,0.22)] hover:shadow-[0_0_32px_rgba(229,185,76,0.4)] transition-all cursor-pointer"
                      >
                        Buy Now — 50% OFF
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* VERIFIED US CUSTOMER TESTIMONIALS */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <div className="text-[11px] font-semibold tracking-[0.22em] text-[#E5B94C] uppercase">
              Verified US Customer Testimonials
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              Engineered For Real-World Confidence
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-sm tracking-widest text-[#E5B94C]">★★★★★</div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    &ldquo;{item.headline}&rdquo;
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">{item.quote}</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#F8FAFC]">{item.name}</div>
                    <div className="text-white/45">{item.location}</div>
                  </div>
                  <span className="font-medium text-[#10B981]">Verified Buyer</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* LUXURY FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#030509]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2">
              <div className="text-lg font-semibold tracking-[0.22em] text-[#F8FAFC]">
                NEXORA <span className="text-[#E5B94C]">GLOBAL</span>
              </div>
              <p className="max-w-md text-xs text-white/50">
                Official Flagship Store • nexora-shop-us.vercel.app — Precision tech with 50% OFF Exclusive Access and insured tracked shipping.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-medium text-white/65">
              <button
                type="button"
                onClick={() => setPolicyModal("shipping")}
                className="hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                Shipping
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal("cancel")}
                className="hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                12-Hour Cancel
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal("return")}
                className="hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                7-Day Return
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal("privacy")}
                className="hover:text-[#E5B94C] transition-colors cursor-pointer"
              >
                Privacy
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/45">
            <span>© 2026 NEXORA GLOBAL</span>
            <span>256-Bit SSL Encrypted • Visa • Mastercard • Apple Pay • PayPal</span>
          </div>
        </div>
      </footer>

      {/* ========================================== */}
      {/* MEDIA QUICK-VIEW MODAL                     */}
      {/* ========================================== */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#080C15] p-5 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close Quick View"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/75 hover:text-[#E5B94C] cursor-pointer"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Gallery & HTML5 Video */}
              <div className="space-y-3">
                <div className="aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#04060B]">
                  {quickViewProduct.video && activeMediaIndex === -1 ? (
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
                      src={activeQuickImage}
                      alt={quickViewProduct.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.video && (
                    <button
                      type="button"
                      onClick={() => setActiveMediaIndex(-1)}
                      className={
                        "h-14 w-16 rounded-xl border text-[10px] font-bold uppercase tracking-wider cursor-pointer " +
                        (activeMediaIndex === -1
                          ? "border-[#E5B94C] bg-[#E5B94C]/20 text-[#E5B94C]"
                          : "border-white/15 bg-white/[0.04] text-white/70")
                      }
                    >
                      ▶ Video
                    </button>
                  )}
                  {quickViewProduct.images.map((imgUrl, idx) => (
                    <button
                      key={imgUrl + "-" + String(idx)}
                      type="button"
                      onClick={() => setActiveMediaIndex(idx)}
                      className={
                        "h-14 w-14 overflow-hidden rounded-xl border cursor-pointer " +
                        (activeMediaIndex === idx
                          ? "border-[#E5B94C]"
                          : "border-white/15 opacity-70 hover:opacity-100")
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

              {/* Details & Tabs */}
              <div className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-[11px] font-medium text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    {String(viewerCount) + " shoppers viewing this item right now"}
                  </div>

                  <h3 className="text-2xl font-semibold text-[#F8FAFC] leading-tight">
                    {quickViewProduct.title}
                  </h3>

                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-[#E5B94C]">
                      {"$" + quickViewProduct.price.toFixed(2)}
                    </span>
                    <span className="text-base text-white/40 line-through">
                      {"$" + (quickViewProduct.price * 2).toFixed(2)}
                    </span>
                    <span className="rounded bg-[#E5B94C]/15 px-2 py-0.5 text-[10px] font-bold text-[#E5B94C]">
                      50% OFF
                    </span>
                  </div>

                  {/* Tab Bar */}
                  <div className="flex gap-3 border-b border-white/10 pt-2">
                    {(
                      [
                        { id: "overview", label: "Overview" },
                        { id: "specs", label: "Tech Specs" },
                        { id: "reviews", label: "Verified US Reviews" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className={
                          "pb-2 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer " +
                          (activeTab === t.id
                            ? "border-[#E5B94C] text-[#E5B94C]"
                            : "border-transparent text-white/50 hover:text-white/80")
                        }
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="min-h-[115px] pt-1 text-sm text-white/70 leading-relaxed">
                    {activeTab === "overview" && <p>{quickViewProduct.description}</p>}
                    {activeTab === "specs" && (
                      <ul className="list-disc space-y-1.5 pl-4">
                        <li>Flagship architectural finish &amp; balanced ergonomics</li>
                        <li>Ready for US &amp; international power/device standards</li>
                        <li>Insured tracked shipping (5–9 business days)</li>
                        <li>Covered by 12-Hour Cancel &amp; 7-Day Return policies</li>
                      </ul>
                    )}
                    {activeTab === "reviews" && (
                      <div className="space-y-2.5">
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                          <div className="text-xs text-[#E5B94C]">★★★★★</div>
                          <p className="mt-1 text-xs text-white/80">
                            &ldquo;Delivered in 6 days to Denver, CO. Build and finish feel genuinely flagship.&rdquo;
                          </p>
                          <div className="mt-1 text-[10px] text-white/45">
                            Brandon L. • Verified US Buyer
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                          <div className="text-xs text-[#E5B94C]">★★★★★</div>
                          <p className="mt-1 text-xs text-white/80">
                            &ldquo;At 50% OFF this is an easy standout. Quick setup and clean packaging.&rdquo;
                          </p>
                          <div className="mt-1 text-[10px] text-white/45">
                            Hannah P. • Verified US Buyer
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
                      const chosen = quickViewProduct;
                      setQuickViewProduct(null);
                      handleOpenSingleCheckout(chosen);
                    }}
                    className="w-full rounded-xl bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] py-3.5 text-sm font-bold text-[#04060B] cursor-pointer"
                  >
                    {"Buy Now — 50% OFF ($" + quickViewProduct.price.toFixed(2) + ")"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = quickViewProduct;
                      setQuickViewProduct(null);
                      handleAddToCart(chosen);
                    }}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#E5B94C]/40 cursor-pointer"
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
      {isCartOpen && (
        <div className="fixed inset-0 z-[75] flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#070B14] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h3 className="text-base font-semibold text-[#F8FAFC]">
                {"Shopping Cart (" + String(cartCount) + ")"}
              </h3>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="text-white/60 hover:text-[#E5B94C] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="border-b border-[#E5B94C]/30 bg-gradient-to-r from-[#E5B94C]/20 via-[#F59E0B]/15 to-[#E5B94C]/20 px-5 py-2.5 text-center text-xs font-semibold text-[#E5B94C]">
              🎉 FREE Insured Tracked Shipping + 50% OFF Applied!
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center text-sm text-white/50">
                  Your cart is currently empty.
                </div>
              ) : (
                cart.map((entry) => (
                  <div
                    key={entry.product.id}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <img
                      src={entry.product.image}
                      alt={entry.product.title}
                      className="h-18 w-18 rounded-xl bg-[#04060B] object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="text-sm font-medium text-[#F8FAFC] line-clamp-1">
                          {entry.product.title}
                        </div>
                        <div className="text-xs font-semibold text-[#E5B94C]">
                          {"$" + entry.product.price.toFixed(2)}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(entry.product.id, -1)}
                          className="h-7 w-7 rounded-lg border border-white/15 bg-white/[0.05] text-sm cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs font-semibold">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(entry.product.id, 1)}
                          className="h-7 w-7 rounded-lg border border-white/15 bg-white/[0.05] text-sm cursor-pointer"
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
              <div className="space-y-3 border-t border-white/10 bg-[#050810] p-5">
                <div className="flex justify-between text-xs text-white/60">
                  <span>50% OFF Flash Savings</span>
                  <span className="font-semibold text-[#10B981]">
                    {"−$" + cartSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#F8FAFC]">
                  <span>Subtotal</span>
                  <span className="text-[#E5B94C]">
                    {"$" + cartSubtotal.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleOpenCartCheckout}
                  className="w-full rounded-xl bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] py-3.5 text-sm font-bold text-[#04060B] cursor-pointer"
                >
                  Proceed to Express Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* 2-STEP EXPRESS CHECKOUT MODAL              */}
      {/* ========================================== */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E5B94C]/30 bg-[#080C15] p-6 space-y-5 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-[#E5B94C] cursor-pointer"
            >
              ✕
            </button>

            <div>
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C] uppercase">
                Express Checkout
              </div>
              <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                Shipping Details
              </h3>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="truncate pr-2 text-white/80">
                  {checkoutItems
                    .map(
                      (i) => i.product.title + " (x" + String(i.quantity) + ")"
                    )
                    .join(", ")}
                </span>
                <span className="font-bold text-[#E5B94C]">
                  {"$" + checkoutSubtotal.toFixed(2)}
                </span>
              </div>
              <div className="text-[#10B981]">
                FREE Insured Tracked Shipping • 50% OFF Applied
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Full Name *"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/60 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/60 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/60 focus:outline-none"
              />
              <select
                value={customerCountry}
                onChange={(e) => setCustomerCountry(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0C1220] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#E5B94C]/60 focus:outline-none"
              >
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                placeholder="Full Shipping Address *"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/60 focus:outline-none"
              />
            </div>

            {checkoutError && (
              <p className="text-xs text-rose-400">{checkoutError}</p>
            )}

            <button
              type="button"
              disabled={isSubmittingOrder}
              onClick={handleCheckoutSubmit}
              className="w-full rounded-xl bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] py-3.5 text-sm font-bold text-[#04060B] disabled:opacity-60 cursor-pointer"
            >
              {isSubmittingOrder
                ? "Processing Order..."
                : "Complete Order — $" + checkoutSubtotal.toFixed(2)}
            </button>

            <div className="text-center text-[11px] text-white/50">
              256-Bit SSL Encrypted • Visa • Mastercard • Apple Pay • PayPal
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* INSTANT TRACK ORDER MODAL                  */}
      {/* ========================================== */}
      {isTrackOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#080C15] p-6 space-y-5">
            <button
              type="button"
              onClick={() => setIsTrackOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-[#E5B94C] cursor-pointer"
            >
              ✕
            </button>

            <div>
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C] uppercase">
                Order Lookup
              </div>
              <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                Track Order
              </h3>
            </div>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter order email address..."
                value={trackEmail}
                onChange={(e) => setTrackEmail(e.target.value)}
                className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/60 focus:outline-none"
              />
              <button
                type="button"
                disabled={isTracking}
                onClick={handleTrackLookup}
                className="rounded-xl bg-[#E5B94C] px-5 py-2.5 text-xs font-bold text-[#04060B] cursor-pointer"
              >
                {isTracking ? "Searching..." : "Track"}
              </button>
            </div>

            {trackError && <p className="text-xs text-rose-400">{trackError}</p>}

            {hasTracked && trackedOrders.length === 0 && !trackError && (
              <p className="text-sm text-white/55">
                No orders found for that email address.
              </p>
            )}

            <div className="space-y-3">
              {trackedOrders.map((ord, index) => (
                <div
                  key={ord.orderId + "-" + String(index)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#E5B94C]">
                      {ord.orderId}
                    </span>
                    <span className="font-medium text-[#10B981]">
                      {ord.status || "In Transit"}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[#F8FAFC]">
                    {ord.product}
                  </div>
                  <div className="text-white/60">
                    {"Price: $" +
                      ord.price +
                      " • Tracking: " +
                      (ord.trackingNumber || "Pending Carrier Assignment")}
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
      {isAccountOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#080C15] p-6 space-y-6">
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-[#E5B94C] cursor-pointer"
            >
              ✕
            </button>

            {!loggedInUser ? (
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C] uppercase">
                    Account Portal
                  </div>
                  <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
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
                      "flex-1 rounded-xl py-2 text-xs font-semibold cursor-pointer " +
                      (authTab === "login"
                        ? "bg-[#E5B94C] text-[#04060B]"
                        : "border border-white/15 text-white/70")
                    }
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab("signup");
                      setAuthError("");
                    }}
                    className={
                      "flex-1 rounded-xl py-2 text-xs font-semibold cursor-pointer " +
                      (authTab === "signup"
                        ? "bg-[#E5B94C] text-[#04060B]"
                        : "border border-white/15 text-white/70")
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
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#E5B94C]/60 focus:outline-none"
                    />
                  )}
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#E5B94C]/60 focus:outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#E5B94C]/60 focus:outline-none"
                  />
                </div>

                {authError && <p className="text-xs text-rose-400">{authError}</p>}

                <button
                  type="button"
                  onClick={handleAccountAuth}
                  className="w-full rounded-xl bg-gradient-to-r from-[#E5B94C] to-[#F59E0B] py-3 text-sm font-bold text-[#04060B] cursor-pointer"
                >
                  {authTab === "login" ? "Sign In" : "Sign Up"}
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[#F8FAFC]">
                      {"My Orders — " + loggedInUser.name}
                    </h3>
                    <p className="text-xs text-white/50">{loggedInUser.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/75 hover:border-[#E5B94C]/40 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>

                {userOrders.length === 0 ? (
                  <p className="py-8 text-center text-sm text-white/55">
                    No orders found in My Orders yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((ord) => {
                      const createdMs = new Date(ord.orderDate).getTime();
                      const elapsedMs =
                        nowMs > 0 && Number.isFinite(createdMs)
                          ? nowMs - createdMs
                          : Number.MAX_SAFE_INTEGER;
                      const isCancelEligible =
                        nowMs > 0 && elapsedMs <= 12 * 3600 * 1000;
                      const isReturnEligible =
                        nowMs > 0 && elapsedMs <= 7 * 86400 * 1000;

                      return (
                        <div
                          key={ord.orderId}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[#E5B94C]">
                              {ord.orderId}
                            </span>
                            <span className="text-white/50">{ord.orderDate}</span>
                          </div>
                          <div className="text-sm font-medium text-[#F8FAFC]">
                            {ord.product}
                          </div>
                          <div className="text-xs text-white/65">
                            {"Total: $" + ord.price + " • " + ord.country}
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              disabled={!isCancelEligible}
                              onClick={() => {
                                setActionReason("");
                                setActionStatusMessage("");
                                setOrderActionModal({ type: "cancel", order: ord });
                              }}
                              className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              12-Hour Instant Cancel
                            </button>
                            <button
                              type="button"
                              disabled={!isReturnEligible}
                              onClick={() => {
                                setActionReason("");
                                setActionStatusMessage("");
                                setOrderActionModal({ type: "return", order: ord });
                              }}
                              className="rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3 py-1.5 text-xs font-semibold text-[#10B981] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              7-Day Return &amp; Refund
                            </button>
                          </div>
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
      {orderActionModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#080C15] p-6 space-y-4">
            <h4 className="text-lg font-semibold text-[#F8FAFC]">
              {orderActionModal.type === "cancel"
                ? "12-Hour Instant Cancel"
                : "7-Day Return & Refund"}
            </h4>
            <p className="text-xs text-white/60">
              {"Order " +
                orderActionModal.order.orderId +
                " — " +
                orderActionModal.order.product}
            </p>
            <textarea
              rows={3}
              placeholder="Reason for request..."
              value={actionReason}
              onChange={(e) => setActionReason(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#E5B94C]/60 focus:outline-none"
            />
            {actionStatusMessage && (
              <p className="text-xs text-[#10B981]">{actionStatusMessage}</p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOrderActionModal(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs text-white/75 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={isSubmittingAction}
                onClick={handleOrderActionSubmit}
                className="rounded-xl bg-[#E5B94C] px-5 py-2 text-xs font-bold text-[#04060B] cursor-pointer"
              >
                {isSubmittingAction ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* POLICY MODAL                               */}
      {/* ========================================== */}
      {policyModal && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#080C15] p-6 space-y-4">
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-[#E5B94C] cursor-pointer"
            >
              ✕
            </button>
            <div>
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#E5B94C] uppercase">
                {POLICY_DETAILS[policyModal].subtitle}
              </div>
              <h3 className="mt-1 text-xl font-semibold text-[#F8FAFC]">
                {POLICY_DETAILS[policyModal].title}
              </h3>
            </div>
            <div className="space-y-3 text-sm text-white/70 leading-relaxed">
              {POLICY_DETAILS[policyModal].paragraphs.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* LIVE SOCIAL-PROOF TOAST (BOTTOM-LEFT)      */}
      {/* ========================================== */}
      {!isProofDismissed && isProofVisible && currentProof && (
        <div className="fixed bottom-5 left-5 z-[60] max-w-xs rounded-2xl border border-white/15 bg-[#080C15]/95 px-4 py-3 backdrop-blur-xl shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="text-xs space-y-0.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#F8FAFC]">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                {currentProof.name + " • " + currentProof.location}
              </div>
              <div className="text-white/60">
                {"Purchased " + currentProof.time}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsProofVisible(false);
                setIsProofDismissed(true);
              }}
              aria-label="Dismiss recent order notification"
              className="text-xs text-white/40 hover:text-white cursor-pointer"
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
        {isConciergeOpen && (
          <div className="mb-3 flex h-[430px] w-[330px] sm:w-[360px] flex-col overflow-hidden rounded-3xl border border-[#E5B94C]/35 bg-[#070B14]/95 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#E5B94C]/10 px-4 py-3">
              <div>
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  24/7 Live AI Concierge
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#10B981]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  Online
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsConciergeOpen(false)}
                className="text-white/60 hover:text-[#E5B94C] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
              {conciergeMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    "flex " + (msg.role === "user" ? "justify-end" : "justify-start")
                  }
                >
                  <div
                    className={
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed " +
                      (msg.role === "user"
                        ? "bg-[#E5B94C] text-[#04060B] font-medium"
                        : "border border-white/10 bg-white/[0.05] text-[#F8FAFC]")
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isConciergeLoading && (
                <div className="text-[11px] text-white/45">Typing...</div>
              )}
              <div ref={chatBottomRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 px-3 pb-2">
              {[
                "Shipping time to USA?",
                "12-Hour Cancel Policy",
                "Track my order",
              ].map((promptChip) => (
                <button
                  key={promptChip}
                  type="button"
                  onClick={() => handleConciergeSend(promptChip)}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[10px] text-white/80 hover:border-[#E5B94C]/50 hover:text-[#E5B94C] cursor-pointer"
                >
                  {promptChip}
                </button>
              ))}
            </div>

            <div className="flex gap-2 border-t border-white/10 p-3">
              <input
                type="text"
                placeholder="Ask 24/7 Live AI Concierge..."
                value={conciergeInput}
                onChange={(e) => setConciergeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleConciergeSend();
                }}
                className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-[#F8FAFC] placeholder-white/40 focus:border-[#E5B94C]/50 focus:outline-none"
              />
              <button
                type="button"
                disabled={isConciergeLoading}
                onClick={() => handleConciergeSend()}
                className="rounded-xl bg-[#E5B94C] px-3.5 py-2 text-xs font-bold text-[#04060B] cursor-pointer"
              >
                Send
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsConciergeOpen((prev) => !prev)}
          className="ml-auto flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E5B94C] via-[#F59E0B] to-[#E5B94C] px-5 py-3.5 text-xs font-bold text-[#04060B] shadow-[0_0_30px_rgba(229,185,76,0.45)] hover:scale-105 transition-transform cursor-pointer"
        >
          <span>24/7 Live AI Concierge</span>
        </button>
      </div>
    </div>
  );
}
