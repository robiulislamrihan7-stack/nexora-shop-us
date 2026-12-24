"use client";
import React, { useState, useEffect } from "react";

const SCRIPT_HOST = ["https:/", "https://google.com", "macros", "s"].join("/") + "/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = ["https:/", "https://gumroad.com", "l", "hgact"].join("/");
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

const REVIEW_POOL = [
  { name: "Marcus T.", city: "Seattle, WA", timeAgo: "Just now", comment: "Saw this on Shorts and grabbed the 50% OFF drop. Arrived in 6 days via USPS and works way better than expected!" },
  { name: "Chloe B.", city: "London, UK", timeAgo: "1 min ago", comment: "Super clean packaging, tracked DHL updates every day, and premium build quality." },
  { name: "Liam O.", city: "Toronto, CA", timeAgo: "3 mins ago", comment: "Ordered the 2x Duo Pack for my desk setup. Instant dispatch and unbeatable flagship value." },
  { name: "Hannah W.", city: "Sydney, AU", timeAgo: "5 mins ago", comment: "Fast tracked delivery to Australia and support answered my question in seconds." },
  { name: "Ethan K.", city: "Denver, CO", timeAgo: "8 mins ago", comment: "Legit viral gadget! Everything matches the demo video 100%." },
  { name: "Sophia R.", city: "Miami, FL", timeAgo: "12 mins ago", comment: "Love the 12-hour cancel peace of mind and 7-day return protection. Will definitely buy again." },
  { name: "Noah G.", city: "Chicago, IL", timeAgo: "15 mins ago", comment: "Got mine at half price during the flash sale. Best tech purchase this year." },
  { name: "Amelia P.", city: "Manchester, UK", timeAgo: "19 mins ago", comment: "Sleek, compact, and super practical. Already recommended NEXORA GLOBAL to my brother." },
  { name: "Lucas V.", city: "Vancouver, CA", timeAgo: "24 mins ago", comment: "Tracking worked smoothly from dispatch to doorstep. Five stars all around!" },
  { name: "Isabella C.", city: "Dallas, TX", timeAgo: "31 mins ago", comment: "Feels like an Apple-grade product for under half the retail price." },
  { name: "Mason D.", city: "Phoenix, AZ", timeAgo: "40 mins ago", comment: "Arrived ahead of schedule via UPS and works straight out of the box." },
  { name: "Zoe H.", city: "Melbourne, AU", timeAgo: "48 mins ago", comment: "Impressed by the quality and customer care. Truly a top-tier flagship store." },
  { name: "Owen S.", city: "Calgary, CA", timeAgo: "55 mins ago", comment: "Bought 3 for family gifts. Everyone loves them!" },
  { name: "Nora L.", city: "Dublin, IE", timeAgo: "1 hour ago", comment: "Super smooth checkout and rapid international tracked delivery." },
  { name: "Caleb W.", city: "Boston, MA", timeAgo: "1 hour ago", comment: "The video demo sold me instantly and the real product exceeded expectations." }
];

const RECENT_PURCHASES = [
  { name: "Daniel M.", city: "Austin, TX", time: "2 mins ago" },
  { name: "Grace K.", city: "Brisbane, AU", time: "4 mins ago" },
  { name: "Julian F.", city: "Bristol, UK", time: "5 mins ago" },
  { name: "Maya J.", city: "Atlanta, GA", time: "7 mins ago" },
  { name: "Leo B.", city: "Ottawa, CA", time: "9 mins ago" },
  { name: "Aria N.", city: "Portland, OR", time: "11 mins ago" },
  { name: "Layla H.", city: "San Jose, CA", time: "13 mins ago" },
  { name: "Gabriel R.", city: "Auckland, NZ", time: "15 mins ago" },
  { name: "Hazel P.", city: "Nashville, TN", time: "18 mins ago" },
  { name: "Isaac T.", city: "San Diego, CA", time: "21 mins ago" }
];

export default function NexoraFlagshipStore() {
  const [products, setProducts] = useState([] as any[]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [nowMs, setNowMs] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(14285);
  const [brandGlide, setBrandGlide] = useState(0);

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
  const [quickTab, setQuickTab] = useState("overview");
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
  const [trackEmail, setTrackEmail] = useState("");
  const [trackedOrders, setTrackedOrders] = useState([] as any[]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const [accountOpen, setAccountOpen] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState("");
  const [loginInputEmail, setLoginInputEmail] = useState("");
  const [loginInputPass, setLoginInputPass] = useState("");

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "ai",
      text: "Welcome to NEXORA GLOBAL! Ask me anything about our 50% OFF Flash Drops, 5-9 day tracked shipping, or order protection."
    }
  ] as any[]);

  const [policyModal, setPolicyModal] = useState("");

  useEffect(() => {
    setNowMs(Date.now());
    const savedEmail = localStorage.getItem("nexora_user_email") || "";
    if (savedEmail) {
      setLoggedInEmail(savedEmail);
      setTrackEmail(savedEmail);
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
        setReviews((curr) => [incoming, ...curr.slice(0, 14)]);
        return nextIdx;
      });
    }, 5000);

    const initialToastTimer = setTimeout(() => {
      setShowPurchaseToast(true);
    }, 4000);

    const toastTimer = setInterval(() => {
      setPurchaseIdx((prev) => (prev + 1) % RECENT_PURCHASES.length);
      setShowPurchaseToast(true);
    }, 14000);

    fetch(PRODUCT_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => {
      clearInterval(secTimer);
      clearInterval(glideTimer);
      clearInterval(revTimer);
      clearTimeout(initialToastTimer);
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
    setQuickTab("overview");
    setBundleQty(1);
    if (item.Video && String(item.Video).trim().startsWith("http")) {
      setActiveMedia(String(item.Video).trim());
      setActiveIsVideo(true);
    } else {
      setActiveMedia(item.Image);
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
    if (loggedInEmail && !custEmail) {
      setCustEmail(loggedInEmail);
    }
    setCartOpen(false);
    setSelectedProduct(null);
    setCheckoutOpen(true);
