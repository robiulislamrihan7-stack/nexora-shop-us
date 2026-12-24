"use client";
import React, { useState, useEffect } from "react";

const SCRIPT_HOST = "https://google.com";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = "https://gumroad.com" + "/l/hgact";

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

interface ReviewEntry {
  name: string;
  city: string;
  timeAgo: string;
  comment: string;
}

const INITIAL_CUSTOMER_REVIEWS: ReviewEntry[] = [
  { name: "Marcus T.", city: "Seattle, WA", timeAgo: "2 hours ago", comment: "Saw this on Shorts and grabbed the 50% OFF drop. Arrived in 6 days and works way better than expected!" },
  { name: "Chloe B.", city: "London, UK", timeAgo: "4 hours ago", comment: "Super clean packaging, tracked shipping updates every day, and premium build quality." },
  { name: "Liam O.", city: "Toronto, CA", timeAgo: "6 hours ago", comment: "Ordered two for my desk setup. Instant dispatch and unbeatable flagship value." },
  { name: "Hannah W.", city: "Sydney, AU", timeAgo: "9 hours ago", comment: "Fast delivery to Australia and the live support team answered my question in seconds." },
  { name: "Ethan K.", city: "Denver, CO", timeAgo: "11 hours ago", comment: "Legit viral gadget! Everything matches the demo video 100%." },
  { name: "Sophia R.", city: "Miami, FL", timeAgo: "14 hours ago", comment: "Love the 12-hour cancel peace of mind and 7-day return protection. Will definitely buy again." },
  { name: "Noah G.", city: "Chicago, IL", timeAgo: "16 hours ago", comment: "Got mine at half price during the flash sale. Best tech purchase this year." },
  { name: "Amelia P.", city: "Manchester, UK", timeAgo: "19 hours ago", comment: "Sleek, compact, and super practical. Already recommended NEXORA to my brother." },
  { name: "Lucas V.", city: "Vancouver, CA", timeAgo: "1 day ago", comment: "Tracking worked smoothly from dispatch to doorstep. Five stars all around!" },
  { name: "Isabella C.", city: "Dallas, TX", timeAgo: "1 day ago", comment: "Feels like an Apple-grade product for under half the retail price." },
  { name: "Mason D.", city: "Phoenix, AZ", timeAgo: "2 days ago", comment: "Arrived ahead of schedule and works straight out of the box." },
  { name: "Zoe H.", city: "Melbourne, AU", timeAgo: "2 days ago", comment: "Impressed by the quality and customer care. Truly a top-tier flagship store." }
];

const RECENT_PURCHASES = [
  { name: "Caleb W.", city: "Boston, MA", time: "2 mins ago" },
  { name: "Nora L.", city: "Dublin, IE", time: "4 mins ago" },
  { name: "Owen S.", city: "Calgary, CA", time: "5 mins ago" },
  { name: "Maya J.", city: "Atlanta, GA", time: "7 mins ago" },
  { name: "Julian F.", city: "Brisbane, AU", time: "9 mins ago" },
  { name: "Aria N.", city: "Portland, OR", time: "11 mins ago" },
  { name: "Leo B.", city: "Bristol, UK", time: "13 mins ago" },
  { name: "Layla H.", city: "San Jose, CA", time: "15 mins ago" },
  { name: "Gabriel M.", city: "Auckland, NZ", time: "18 mins ago" },
  { name: "Hazel R.", city: "Nashville, TN", time: "21 mins ago" }
];

interface ProductItem {
  title: string;
  price: string;
  Image: string;
  buy_link: string;
  Images: string;
  description: string;
  Video: string;
}

interface CartEntry {
  product: ProductItem;
  qty: number;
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
}

interface ChatMsg {
  sender: string;
  text: string;
}

export default function NexoraFlagshipStore() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [nowMs, setNowMs] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(14285);

  const [reviews, setReviews] = useState<ReviewEntry[]>(INITIAL_CUSTOMER_REVIEWS);
  const [reviewStartIdx, setReviewStartIdx] = useState<number>(0);
  const [writeReviewOpen, setWriteReviewOpen] = useState<boolean>(false);
  const [revName, setRevName] = useState<string>("");
  const [revCity, setRevCity] = useState<string>("");
  const [revComment, setRevComment] = useState<string>("");

  const [purchaseIdx, setPurchaseIdx] = useState<number>(0);
  const [showPurchaseToast, setShowPurchaseToast] = useState<boolean>(false);

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeMedia, setActiveMedia] = useState<string>("");
  const [activeIsVideo, setActiveIsVideo] = useState<boolean>(false);
  const [quickTab, setQuickTab] = useState<string>("overview");

  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  const [checkoutItems, setCheckoutItems] = useState<CartEntry[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [custName, setCustName] = useState<string>("");
  const [custEmail, setCustEmail] = useState<string>("");
  const [custPhone, setCustPhone] = useState<string>("");
  const [custCountry, setCustCountry] = useState<string>("United States");
  const [custAddress, setCustAddress] = useState<string>("");
  const [submittingOrder, setSubmittingOrder] = useState<boolean>(false);

  const [trackOpen, setTrackOpen] = useState<boolean>(false);
  const [trackEmail, setTrackEmail] = useState<string>("");
  const [trackedOrders, setTrackedOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(false);

  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  const [loggedInEmail, setLoggedInEmail] = useState<string>("");
  const [loginInputEmail, setLoginInputEmail] = useState<string>("");
  const [loginInputPass, setLoginInputPass] = useState<string>("");

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      sender: "ai",
      text: "Welcome to NEXORA GLOBAL! Ask me anything about our 50% OFF Flash Drops, 5-9 day tracked shipping, or order protection."
    }
  ]);

  const [policyModal, setPolicyModal] = useState<string>("");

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

    const revTimer = setInterval(() => {
      setReviewStartIdx((prev) => (prev + 1) % INITIAL_CUSTOMER_REVIEWS.length);
    }, 6000);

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

  const openQuickView = (item: ProductItem) => {
    setSelectedProduct(item);
    setQuickTab("overview");
    if (item.Video && item.Video.trim().startsWith("http")) {
      setActiveMedia(item.Video.trim());
      setActiveIsVideo(true);
    } else {
      setActiveMedia(item.Image);
      setActiveIsVideo(false);
    }
  };

  const addToCart = (item: ProductItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.product.title === item.title);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
        return updated;
      }
      return [...prev, { product: item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const startDirectCheckout = (items: CartEntry[]) => {
    setCheckoutItems(items);
    if (loggedInEmail && !custEmail) {
      setCustEmail(loggedInEmail);
    }
    setCartOpen(false);
    setSelectedProduct(null);
    setCheckoutOpen(true);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + Number(item.product.price || 0) * item.qty, 0);
  const checkoutTotal = checkoutItems.reduce(
    (acc, item) => acc + Number(item.product.price || 0) * item.qty,
    0
  );
  const isCountrySupported = SUPPORTED_COUNTRIES.includes(custCountry);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCountrySupported || checkoutItems.length === 0) return;
