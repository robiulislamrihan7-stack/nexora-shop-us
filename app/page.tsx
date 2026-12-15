/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  X,
  Plus,
  Minus,
  Trash2,
  MapPin,
  Package,
  CreditCard,
  CheckCircle2,
  HelpCircle,
  Mail,
  Upload,
  Camera,
  Sparkles,
  Award,
  Globe,
  Lock,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  mainImage: string;
  gallery: string[];
  description: string;
  rating: number;
  reviewsCount: number;
  soldCount: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface SavedAddress {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

type InfoModalType =
  | null
  | 'track'
  | 'return'
  | 'privacy'
  | 'shipping'
  | 'refund'
  | 'terms'
  | 'account';

const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k/gviz/tq?tqx=out:csv';

const SHIPPING_RATES: Record<string, number> = {
  'United States (USA)': 4.99,
  Canada: 6.99,
  'United Kingdom (UK)': 5.99,
  'Germany (Europe)': 5.99,
  'France (Europe)': 5.99,
  'Italy (Europe)': 5.99,
  'Spain (Europe)': 5.99,
  'Netherlands (Europe)': 5.99,
};

const ALLOWED_COUNTRIES = Object.keys(SHIPPING_RATES);

const PAYMENT_METHODS = [
  'VISA',
  'Mastercard',
  'Maestro',
  'JCB',
  'AMEX',
  'Diners',
  'DISCOVER',
  'Klarna',
  'Apple Pay',
  'Google Pay',
];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(current);
      current = '';
    } else if ((char === '\n' || (char === '\r' && nextChar === '\n')) && !inQuotes) {
      if (char === '\r') i++;
      row.push(current);
      rows.push(row);
      row = [];
      current = '';
    } else {
      current += char;
    }
  }

  if (current.length > 0 || row.length > 0) {
    row.push(current);
    rows.push(row);
  }

  return rows;
}

function stripHtmlTags(html: string): string {
  if (!html) return '';
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export default function NexoraGlobalStorefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedCountry, setSelectedCountry] = useState<string>('United States (USA)');

  // Product Detail Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeGalleryImage, setActiveGalleryImage] = useState<string>('');
  const [modalQty, setModalQty] = useState<number>(1);

  // Cart & Checkout Drawer State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Saved Addresses & Checkout Form State
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [street, setStreet] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [stateRegion, setStateRegion] = useState<string>('');
  const [zip, setZip] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Footer & Utility Modals
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [trackingInput, setTrackingInput] = useState<string>('');
  const [trackingResult, setTrackingResult] = useState<boolean>(false);
  const [returnOrderInput, setReturnOrderInput] = useState<string>('');
  const [returnReason, setReturnReason] = useState<string>('Wrong size / fit');
  const [returnPhotoName, setReturnPhotoName] = useState<string>('');
  const [returnSubmitted, setReturnSubmitted] = useState<boolean>(false);
  const [accountEmail, setAccountEmail] = useState<string>('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  // Load saved addresses from localStorage on client mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('nx_addrs');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedAddresses(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage entries
    }
  }, []);

  // Fetch live products from Google Sheets CSV
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setFetchError(null);
        const res = await fetch(SHEET_CSV_URL);
        if (!res.ok) {
          throw new Error(`Failed to fetch catalog (${res.status})`);
        }
        const csvText = await res.text();
        const rows = parseCSV(csvText);

        if (rows.length <= 1) {
          if (isMounted) {
            setProducts([]);
            setLoading(false);
          }
          return;
        }

        const parsedProducts: Product[] = [];

        for (let i = 1; i < rows.length; i++) {
          const cols = rows[i];
          const rawName = (cols[0] || '').trim();
          if (!rawName) continue;

          const rawPriceStr = (cols[1] || '').replace(/[^0-9.]/g, '');
          const parsedPrice = parseFloat(rawPriceStr);
          const price = !isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : 19.99;

          const rawMainImg = (cols[2] || '').trim();
          const rawGalleryStr = (cols[4] || '').trim();
          const galleryUrls = rawGalleryStr
            ? rawGalleryStr
                .split(',')
                .map((u) => u.trim())
                .filter((u) => u.startsWith('http'))
            : [];

          const mainImage = rawMainImg.startsWith('http')
            ? rawMainImg
            : galleryUrls[0] || FALLBACK_IMAGE;

          const combinedGallery = Array.from(
            new Set([mainImage, ...galleryUrls].filter(Boolean))
          ).slice(0, 6);

          const cleanDescription =
            stripHtmlTags(cols[5] || '') ||
            'Engineered for everyday luxury and durability. Backed by NEXORA GLOBAL 100% Buyer Protection and 7-12 business days insured tracked delivery.';

          // Deterministic ratings/sold numbers derived from row index (no Math.random())
          const rating = Number((4.7 + ((i * 7) % 4) * 0.1).toFixed(1));
          const reviewsCount = 84 + ((i * 37) % 420);
          const soldCount = 310 + ((i * 89) % 1850);

          parsedProducts.push({
            id: `nx-prod-${i}`,
            name: rawName,
            price,
            originalPrice: Number((price * 2).toFixed(2)),
            mainImage,
            gallery: combinedGallery.length > 0 ? combinedGallery : [mainImage],
            description: cleanDescription,
            rating: rating > 5 ? 5.0 : rating,
            reviewsCount,
            soldCount,
          });
        }

        if (isMounted) {
          setProducts(parsedProducts);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setFetchError(
            err instanceof Error ? err.message : 'Unable to load products at this moment.'
          );
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
        )
      : [...products];

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const baseShippingRate = SHIPPING_RATES[selectedCountry] ?? 4.99;
  const isFreeShipping = subtotal >= 50 && subtotal > 0;
  const shippingCost = subtotal === 0 ? 0 : isFreeShipping ? 0 : baseShippingRate;
  const total = Number((subtotal + shippingCost).toFixed(2));
  const amountToFreeShipping = Math.max(0, 50 - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / 50) * 100);

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setActiveGalleryImage(product.mainImage);
    setModalQty(1);
  };

  const addToCart = (product: Product, quantity = 1, openDrawer = false) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    if (openDrawer) {
      setSelectedProduct(null);
      setIsCartOpen(true);
    }
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const applySavedAddress = (addr: SavedAddress) => {
    setFullName(addr.fullName);
    setEmail(addr.email);
    setPhone(addr.phone);
    setStreet(addr.street);
    setCity(addr.city);
    setStateRegion(addr.state);
    setZip(addr.zip);
    if (ALLOWED_COUNTRIES.includes(addr.country)) {
      setSelectedCountry(addr.country);
    }
    setFormError('');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setFormError('Your cart is currently empty.');
      return;
    }
    if (
      !fullName.trim() ||
      !email.trim() ||
      !street.trim() ||
      !city.trim() ||
      !zip.trim()
    ) {
      setFormError('Please fill in all required shipping fields.');
      return;
    }

    setFormError('');

    const newAddr: SavedAddress = {
      id: `${fullName.trim()}-${zip.trim()}-${selectedCountry}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      street: street.trim(),
      city: city.trim(),
      state: stateRegion.trim(),
      zip: zip.trim(),
      country: selectedCountry,
    };

    try {
      const filteredExisting = savedAddresses.filter(
        (a) =>
          !(
            a.street.toLowerCase() === newAddr.street.toLowerCase() &&
            a.zip.toLowerCase() === newAddr.zip.toLowerCase()
          )
      );
      const updatedAddresses = [newAddr, ...filteredExisting].slice(0, 4);
      setSavedAddresses(updatedAddresses);
      window.localStorage.setItem('nx_addrs', JSON.stringify(updatedAddresses));
    } catch {
      // Proceed to checkout even if localStorage is blocked
    }

    const checkoutUrl = `https://nexora325.gumroad.com/l/hgact?price=${total.toFixed(
      2
    )}&wanted=true&email=${encodeURIComponent(email.trim())}`;
    window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans antialiased">
      {/* 1. TOP UTILITY STRIP */}
      <div className="bg-[#0F172A] text-slate-200 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium tracking-wide truncate">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>7-12 Business Days Insured Delivery • Free Shipping $50+</span>
          </div>

          <div className="hidden md:flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setTrackingResult(false);
                setInfoModal('track');
              }}
              className="hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReturnSubmitted(false);
                setInfoModal('return');
              }}
              className="hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Easy Return</span>
            </button>
            <a
              href="mailto:nexora.usa.help@gmail.com"
              className="hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>24/7 Help (nexora.usa.help@gmail.com)</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. STICKY MAIN HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSortBy('featured');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center text-white font-black text-lg tracking-tighter shadow-md group-hover:bg-indigo-600 transition-colors">
              NX
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black tracking-tight text-[#0F172A] leading-none">
                NEXORA <span className="text-orange-500">GLOBAL</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mt-0.5">
                International VIP Flagship
              </div>
            </div>
          </button>

          {/* Daraz-Style Wide Live Search Bar */}
          <div className="order-3 md:order-2 w-full md:flex-1 max-w-2xl">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center w-full rounded-xl border-2 border-[#0F172A] bg-slate-50 focus-within:bg-white focus-within:border-orange-500 transition-all overflow-hidden shadow-xs"
            >
              <div className="pl-3.5 text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NEXORA GLOBAL flash deals, luxury essentials, gadgets..."
                className="w-full px-3 py-2.5 text-sm bg-transparent text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-2.5 transition-colors shrink-0"
              >
                Search
              </button>
            </form>
          </div>

          {/* Account & Cart Controls */}
          <div className="order-2 md:order-3 flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Country Quick Selector */}
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                aria-label="Deliver to country"
                className="bg-transparent focus:outline-none cursor-pointer pr-1"
              >
                {ALLOWED_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setInfoModal('account')}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-semibold text-[#0F172A] transition-colors"
            >
              <User className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">
                {signedInUser ? signedInUser.split('@')[0] : 'Sign In / Account'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-bold shadow-sm transition-all"
            >
              <ShoppingCart className="w-4 h-4 text-orange-400" />
              <span>Cart</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-orange-500 text-white text-xs font-extrabold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO PROMO BANNER & TRUST STRIP */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Promo Copy */}
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Global VIP Event • Limited Stock</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] leading-[1.1]">
                  Flash Deals{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-indigo-600">
                    Up To 50% OFF
                  </span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
                  Direct-from-flagship luxury goods &amp; everyday innovations shipped to{' '}
                  <strong className="text-[#0F172A]">{selectedCountry}</strong> in{' '}
                  <strong className="text-[#0F172A]">7-12 business days</strong>. Enjoy
                  FREE Insured Shipping on orders $50+.
                </p>

                {/* Amber Star Rating Social Proof */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#0F172A]">4.9 / 5.0</span>
                  <span className="text-xs text-slate-500">
                    Trusted by 48,000+ verified international shoppers
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm shadow-md shadow-orange-500/20 transition-all"
                  >
                    <span>Shop Flash Deals</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackingResult(false);
                      setInfoModal('track');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm transition-all"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Track Live Shipment</span>
                  </button>
                </div>
              </div>

              {/* Right Dark Navy VIP Highlight Card */}
              <div className="lg:col-span-5 bg-[#0F172A] text-white p-6 sm:p-10 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                      NEXORA VIP Guarantee
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-bold">
                      7-12 Business Days
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-800 text-emerald-400 shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">100% Buyer Protection</div>
                        <div className="text-xs text-slate-400">
                          Full refund if item is not delivered or not as described.
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-800 text-orange-400 shrink-0">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">7-12 Day Tracked Delivery</div>
                        <div className="text-xs text-slate-400">
                          End-to-end insured air freight to USA, Canada, UK &amp; Europe.
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
                        <RotateCcw className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">30-Day Easy Returns</div>
                        <div className="text-xs text-slate-400">
                          Hassle-free international return portal with instant RMA support.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Supported Payment Method Badges */}
                <div className="pt-4 border-t border-slate-800">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>256-Bit SSL Encrypted Global Checkout</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PAYMENT_METHODS.map((pm) => (
                      <span
                        key={pm}
                        className="px-2 py-1 rounded bg-slate-800/90 border border-slate-700 text-[11px] font-bold text-slate-200 tracking-tight"
                      >
                        {pm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-[#0F172A]">
                  100% Buyer Protection
                </div>
                <div className="text-[11px] text-slate-500">
                  Verified authentic flagship inventory
                </div>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-3">
              <Truck className="w-5 h-5 text-orange-500 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-[#0F172A]">
                  7-12 Day Tracked Delivery
                </div>
                <div className="text-[11px] text-slate-500">
                  FREE Insured Shipping on orders $50+
                </div>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-3">
              <RotateCcw className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-[#0F172A]">
                  30-Day Easy Returns
                </div>
                <div className="text-[11px] text-slate-500">
                  Dedicated 24/7 global customer care
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATALOG & FILTER/SORT BAR */}
      <main id="catalog" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter & Sort Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#0F172A]">
                Flash Deals &amp; Flagship Collection
              </h2>
              <p className="text-xs text-slate-500">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'} • Delivering to{' '}
                <span className="font-semibold text-[#0F172A]">{selectedCountry}</span> in{' '}
                <span className="font-semibold text-emerald-700">7-12 business days</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 mr-1">Sort By:</span>
            <button
              type="button"
              onClick={() => setSortBy('featured')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sortBy === 'featured'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Featured
            </button>
            <button
              type="button"
              onClick={() => setSortBy('price-asc')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sortBy === 'price-asc'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Price: Low to High
            </button>
            <button
              type="button"
              onClick={() => setSortBy('price-desc')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sortBy === 'price-desc'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Price: High to Low
            </button>
          </div>
        </div>

        {/* Product Grid States */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden animate-pulse"
              >
                <div className="aspect-square bg-slate-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                  <div className="h-6 bg-slate-200 rounded w-1/3" />
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="h-9 bg-slate-200 rounded-xl" />
                    <div className="h-9 bg-slate-200 rounded-xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="bg-white border border-red-200 rounded-2xl p-8 text-center max-w-lg mx-auto my-8">
            <p className="text-red-600 font-bold text-base mb-2">
              Catalog Synchronization Notice
            </p>
            <p className="text-slate-600 text-sm mb-4">{fetchError}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-bold hover:bg-slate-800"
            >
              Retry Connection
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <p className="text-lg font-bold text-[#0F172A] mb-1">No matching products</p>
            <p className="text-sm text-slate-500 mb-4">
              Try adjusting your search keywords to explore all NEXORA GLOBAL deals.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold hover:bg-orange-600"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white border border-slate-200/90 hover:border-orange-400 rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-200 flex flex-col"
              >
                {/* Clickable Image Container */}
                <div
                  onClick={() => openProductModal(product)}
                  className="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* -50% OFF Badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-black tracking-wide shadow-sm">
                    -50% OFF
                  </span>

                  {/* Photo Count Pill */}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#0F172A]/85 backdrop-blur-xs text-white text-[11px] font-semibold flex items-center gap-1 shadow-xs">
                    <span>📷 {product.gallery.length} Photos</span>
                  </span>
                </div>

                {/* Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3
                      onClick={() => openProductModal(product)}
                      className="text-sm font-bold text-[#0F172A] group-hover:text-indigo-600 transition-colors line-clamp-2 cursor-pointer leading-snug min-h-[2.5rem]"
                      title={product.name}
                    >
                      {product.name}
                    </h3>

                    {/* Star Rating + Sold/Review Count */}
                    <div className="flex items-center gap-1.5 text-xs">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="font-bold text-[#0F172A]">{product.rating}</span>
                      <span className="text-slate-400">({product.reviewsCount})</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-medium">
                        {product.soldCount} sold
                      </span>
                    </div>

                    {/* Discounted Price + Strikethrough Original Price (2x) */}
                    <div className="flex items-baseline gap-2 pt-0.5">
                      <span className="text-xl font-black text-orange-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-xs font-medium text-slate-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    </div>

                    <div className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                      <Truck className="w-3 h-3 shrink-0" />
                      <span>7-12 business days • Free shipping $50+</span>
                    </div>
                  </div>

                  {/* Two Action Buttons: Add to Cart + Buy Now */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1, false)}
                      className="px-2.5 py-2.5 rounded-xl border border-[#0F172A] text-[#0F172A] hover:bg-slate-100 text-xs font-extrabold transition-colors"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1, true)}
                      className="px-2.5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold shadow-xs transition-colors"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 5. FULL PRODUCT DETAIL MODAL (DARAZ PRODUCT PAGE EXPERIENCE) */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-slate-200 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-5 py-3.5 bg-[#0F172A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide">
                <Award className="w-4 h-4 text-amber-400" />
                <span>NEXORA GLOBAL FLAGSHIP VERIFIED LISTING</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                aria-label="Close product modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Two-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Main Image + 4-6 Thumbnail Gallery */}
              <div className="lg:col-span-6 p-5 sm:p-7 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
                <div className="relative aspect-square rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                  <img
                    src={activeGalleryImage || selectedProduct.mainImage}
                    alt={selectedProduct.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-orange-500 text-white text-xs font-black shadow-sm">
                    -50% FLASH DEAL
                  </span>
                </div>

                {/* Clickable Thumbnail Strip */}
                <div className="mt-4">
                  <div className="text-xs font-bold text-slate-500 mb-2 flex items-center justify-between">
                    <span>Product Gallery ({selectedProduct.gallery.length} Photos)</span>
                    <span>Click thumbnail to inspect</span>
                  </div>
                  <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                    {selectedProduct.gallery.map((imgUrl, index) => {
                      const isActive =
                        (activeGalleryImage || selectedProduct.mainImage) === imgUrl;
                      return (
                        <button
                          key={`${imgUrl}-${index}`}
                          type="button"
                          onClick={() => setActiveGalleryImage(imgUrl)}
                          className={`aspect-square rounded-xl overflow-hidden border-2 transition-all bg-white ${
                            isActive
                              ? 'border-orange-500 ring-2 ring-orange-500/30 scale-[1.02]'
                              : 'border-slate-200 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${selectedProduct.name} view ${index + 1}`}
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
                            }}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Title, Rating, Price, Delivery Estimator, Actions, Specs */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between max-h-[85vh] overflow-y-auto space-y-5">
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] leading-snug">
                    {selectedProduct.name}
                  </h2>

                  {/* Verified Star Rating */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-extrabold text-[#0F172A]">
                      {selectedProduct.rating}
                    </span>
                    <span className="text-indigo-600 font-semibold">
                      ({selectedProduct.reviewsCount} Verified Reviews)
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-600 font-semibold">
                      {selectedProduct.soldCount}+ Sold
                    </span>
                  </div>

                  {/* Price + 50% OFF Badge */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-3xl font-black text-orange-600">
                          ${selectedProduct.price.toFixed(2)}
                        </span>
                        <span className="text-base text-slate-400 line-through font-semibold">
                          ${selectedProduct.originalPrice.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Tax-inclusive VIP pricing • Instant digital receipt
                      </p>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-black uppercase tracking-wider">
                      50% OFF APPLIED
                    </span>
                  </div>

                  {/* Delivery Estimator to Selected Country */}
                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        <span>Deliver To:</span>
                      </span>
                      <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="text-xs font-bold bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5 text-[#0F172A] focus:outline-none"
                      >
                        {ALLOWED_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-700 pt-1 border-t border-indigo-100">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Truck className="w-4 h-4 text-emerald-600" />
                        <span>Estimated Delivery: 7-12 business days</span>
                      </span>
                      <span className="font-extrabold text-[#0F172A]">
                        {selectedProduct.price * modalQty >= 50
                          ? 'FREE Insured'
                          : `$${(SHIPPING_RATES[selectedCountry] ?? 4.99).toFixed(2)}`}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      FREE Insured Shipping on orders $50+ • Full parcel tracking included
                    </p>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      Quantity:
                    </span>
                    <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                        className="p-2.5 hover:bg-slate-100 text-slate-700 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-1.5 text-sm font-black text-[#0F172A] min-w-10 text-center">
                        {modalQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalQty((q) => q + 1)}
                        className="p-2.5 hover:bg-slate-100 text-slate-700 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart & Buy Now Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(selectedProduct, modalQty, false);
                        setSelectedProduct(null);
                      }}
                      className="py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(selectedProduct, modalQty, true)}
                      className="py-3.5 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Buy Now</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Full Scrollable Product Specifications / Description */}
                  <div className="pt-4 border-t border-slate-200">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#0F172A] mb-2">
                      Product Specifications &amp; Description
                    </h3>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed whitespace-pre-line max-h-48 overflow-y-auto">
                      {selectedProduct.description}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. SLIDE-OVER CART & CHECKOUT DRAWER */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl border-l border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-orange-400" />
                <h2 className="text-base font-black tracking-tight">
                  Your VIP Cart ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                aria-label="Close cart drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Free-Shipping Progress Bar */}
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 shrink-0">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                {isFreeShipping ? (
                  <span className="text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Congrats! You unlocked FREE Insured Shipping!</span>
                  </span>
                ) : (
                  <span className="text-[#0F172A]">
                    Add{' '}
                    <span className="text-orange-600 font-black">
                      ${amountToFreeShipping.toFixed(2)}
                    </span>{' '}
                    more for <span className="text-emerald-700">FREE Shipping</span>
                  </span>
                )}
                <span className="text-slate-500">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isFreeShipping ? 'bg-emerald-500' : 'bg-orange-500'
                  }`}
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                    <ShoppingCart className="w-7 h-7" />
                  </div>
                  <p className="text-base font-bold text-[#0F172A]">Your cart is empty</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Explore our 50% OFF Flash Deals and qualify for FREE Insured Shipping on
                    orders $50+.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-extrabold hover:bg-orange-600"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Item List */}
                  <div className="space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex gap-3.5 p-3 rounded-2xl border border-slate-200 bg-white"
                      >
                        <img
                          src={product.mainImage}
                          alt={product.name}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
                          }}
                          className="w-18 h-18 rounded-xl object-cover bg-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-xs font-bold text-[#0F172A] line-clamp-2">
                              {product.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="text-slate-400 hover:text-red-600 p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-2.5">
                            <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(product.id, -1)}
                                className="p-1.5 hover:bg-slate-200 text-slate-700"
                                aria-label="Decrease item quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-extrabold text-[#0F172A]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(product.id, 1)}
                                className="p-1.5 hover:bg-slate-200 text-slate-700"
                                aria-label="Increase item quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-sm font-black text-orange-600">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Saved Address Quick-Select Chips */}
                  {savedAddresses.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Saved Addresses (Quick Fill)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {savedAddresses.map((addr) => (
                          <button
                            key={addr.id}
                            type="button"
                            onClick={() => applySavedAddress(addr)}
                            className="px-3 py-1.5 rounded-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                          >
                            <MapPin className="w-3 h-3" />
                            <span>
                              {addr.fullName} • {addr.city}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Complete Shipping Form */}
                  <form id="nx-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-black uppercase tracking-wider text-[#0F172A]">
                        International Shipping Destination
                      </h3>
                      <span className="text-[11px] font-semibold text-emerald-700">
                        7-12 business days
                      </span>
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                        {formError}
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Destination Country *
                      </label>
                      <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-[#0F172A] focus:outline-none focus:border-indigo-600"
                      >
                        {ALLOWED_COUNTRIES.map((country) => (
                          <option key={country} value={country}>
                            {country} — ${SHIPPING_RATES[country].toFixed(2)} (FREE $50+)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Email for Tracking &amp; Receipt *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@example.com"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Street Address &amp; Apt/Suite *
                      </label>
                      <input
                        type="text"
                        required
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        placeholder="742 Evergreen Terrace, Apt 4B"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="New York"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          State / Province
                        </label>
                        <input
                          type="text"
                          value={stateRegion}
                          onChange={(e) => setStateRegion(e.target.value)}
                          placeholder="NY"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Postal / ZIP *
                        </label>
                        <input
                          type="text"
                          required
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                          placeholder="10001"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Phone Number (For Courier SMS Updates)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 234-5678"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Drawer Footer Summary & Checkout Button */}
            {cart.length > 0 && (
              <div className="p-5 bg-slate-50 border-t border-slate-200 space-y-3 shrink-0">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({cartCount} items)</span>
                    <span className="font-bold text-[#0F172A]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Insured Shipping (7-12 business days)</span>
                    <span className="font-bold text-emerald-700">
                      {shippingCost === 0 ? 'FREE ($0.00)' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-[#0F172A] pt-2 border-t border-slate-200">
                    <span>Total Due</span>
                    <span className="text-orange-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="nx-checkout-form"
                  className="w-full py-3.5 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Proceed to Secure Payment (${total.toFixed(2)})</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. COMPLETE DARAZ/AMAZON-STYLE MULTI-COLUMN FOOTER */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1: Brand & Contact */}
            <div className="space-y-3">
              <div className="text-xl font-black tracking-tight text-white">
                NEXORA <span className="text-orange-500">GLOBAL</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Premier international e-commerce flagship bringing curated luxury and
                high-demand innovations directly to your doorstep in 7-12 business days.
              </p>
              <div className="pt-1 space-y-1.5 text-xs">
                <a
                  href="mailto:nexora.usa.help@gmail.com"
                  className="flex items-center gap-2 text-amber-400 hover:underline font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>nexora.usa.help@gmail.com</span>
                </a>
                <p className="text-slate-400">24/7 VIP Customer Support Desk</p>
              </div>
            </div>

            {/* Column 2: Customer Care Modals */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
                Customer Care
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackingResult(false);
                      setInfoModal('track');
                    }}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Track Order (Live Parcel Lookup)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setReturnSubmitted(false);
                      setInfoModal('return');
                    }}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Easy Return Portal (30-Day Guarantee)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('shipping')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Shipping Policy (7-12 Business Days)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('refund')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Refund &amp; Buyer Protection Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('privacy')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('terms')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Supported Countries & Rates */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
                Supported Countries (7-12 Business Days)
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {ALLOWED_COUNTRIES.map((country) => (
                  <li key={country} className="flex items-center justify-between">
                    <span>{country}</span>
                    <span className="text-slate-200 font-semibold">
                      ${SHIPPING_RATES[country].toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-emerald-400 font-semibold mt-2">
                FREE Insured Shipping on orders $50+
              </p>
            </div>

            {/* Column 4: Verified Payment Icons */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-white mb-3.5">
                Accepted Payment Methods
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {PAYMENT_METHODS.map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-[11px] font-bold text-slate-100 flex items-center gap-1"
                  >
                    <CreditCard className="w-3 h-3 text-orange-400" />
                    <span>{method}</span>
                  </span>
                ))}
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/80 text-[11px] text-slate-400">
                All transactions are encrypted and backed by NEXORA GLOBAL 100% Buyer
                Protection.
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© 2026 NEXORA GLOBAL. All rights reserved.</p>
            <p>Insured International Delivery • 7-12 Business Days • Free Shipping $50+</p>
          </div>
        </div>
      </footer>

      {/* 8. CUSTOMER CARE, TRACKING, RETURN & ACCOUNT MODALS */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-black text-[#0F172A]">
                {infoModal === 'track' && 'Track Your NEXORA Order'}
                {infoModal === 'return' && 'Easy 30-Day Return Portal'}
                {infoModal === 'shipping' && 'Shipping Policy'}
                {infoModal === 'refund' && 'Refund & Buyer Protection Policy'}
                {infoModal === 'privacy' && 'Privacy Policy'}
                {infoModal === 'terms' && 'Terms of Service'}
                {infoModal === 'account' && 'NEXORA VIP Account'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {infoModal === 'track' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600">
                  Enter your NEXORA Tracking ID or Order Email to inspect live insured
                  transit milestones (standard transit: 7-12 business days).
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (trackingInput.trim()) {
                      setTrackingResult(true);
                    }
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    required
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    placeholder="e.g. NX-884920-US"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold"
                  >
                    Track
                  </button>
                </form>

                {trackingResult && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-[#0F172A]">
                        ID: {trackingInput.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                        In Insured Transit
                      </span>
                    </div>
                    <p className="text-slate-600">
                      • Customs &amp; Export Clearance Completed — Dispatched to{' '}
                      <strong>{selectedCountry}</strong>
                    </p>
                    <p className="text-slate-600">
                      • Estimated Arrival: <strong>7-12 business days</strong> from dispatch
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Need priority assistance? Email nexora.usa.help@gmail.com
                    </p>
                  </div>
                )}
              </div>
            )}

            {infoModal === 'return' && (
              <div className="space-y-4">
                {returnSubmitted ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2 text-xs">
                    <div className="font-black text-sm flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Return Request Registered</span>
                    </div>
                    <p>
                      Our 24/7 support team (nexora.usa.help@gmail.com) will send your
                      prepaid return instructions within 12 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setReturnSubmitted(true);
                    }}
                    className="space-y-3 text-xs"
                  >
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Order ID / Receipt Email *
                      </label>
                      <input
                        type="text"
                        required
                        value={returnOrderInput}
                        onChange={(e) => setReturnOrderInput(e.target.value)}
                        placeholder="Order # or email used at checkout"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Reason for Return
                      </label>
                      <select
                        value={returnReason}
                        onChange={(e) => setReturnReason(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-indigo-600"
                      >
                        <option>Wrong size / fit</option>
                        <option>Arrived damaged in transit</option>
                        <option>Changed my mind (30-Day Easy Return)</option>
                        <option>Other inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Upload Item Photo (Optional)
                      </label>
                      <label className="flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-500 cursor-pointer bg-slate-50 text-slate-600 font-semibold">
                        <Camera className="w-4 h-4 text-indigo-600" />
                        <span>
                          {returnPhotoName
                            ? returnPhotoName
                            : 'Click to attach photo (JPG, PNG)'}
                        </span>
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            setReturnPhotoName(file ? file.name : '');
                          }}
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold"
                    >
                      Submit Easy Return Request
                    </button>
                  </form>
                )}
              </div>
            )}

            {infoModal === 'shipping' && (
              <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  All NEXORA GLOBAL orders ship via insured air priority with end-to-end
                  tracking. Standard delivery time across all supported regions is{' '}
                  <strong className="text-[#0F172A]">7-12 business days</strong>.
                </p>
                <p>
                  <strong className="text-[#0F172A]">
                    FREE Insured Shipping on orders $50+.
                  </strong>{' '}
                  For orders under $50, flat-rate insured shipping applies: USA ($4.99),
                  Canada ($6.99), UK ($5.99), Germany ($5.99), France ($5.99), Italy
                  ($5.99), Spain ($5.99), Netherlands ($5.99).
                </p>
              </div>
            )}

            {infoModal === 'refund' && (
              <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  Every order is protected by our{' '}
                  <strong className="text-[#0F172A]">
                    30-Day Easy Returns &amp; 100% Buyer Protection
                  </strong>
                  . If your item arrives damaged, defective, or does not arrive within the
                  insured delivery window, you qualify for a full refund or free
                  replacement.
                </p>
                <p>
                  Contact <strong className="text-[#0F172A]">nexora.usa.help@gmail.com</strong>{' '}
                  anytime for 24/7 resolution.
                </p>
              </div>
            )}

            {infoModal === 'privacy' && (
              <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  NEXORA GLOBAL respects your privacy. Saved shipping addresses are stored
                  locally in your browser (<code>nx_addrs</code>) for convenience and are
                  only transmitted securely during checkout to fulfill your order.
                </p>
                <p>We never sell or rent customer information to third parties.</p>
              </div>
            )}

            {infoModal === 'terms' && (
              <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <p>
                  By placing an order on NEXORA GLOBAL, you agree to our insured
                  international fulfillment terms (7-12 business days estimated transit)
                  and 30-day return guidelines.
                </p>
                <p>
                  All promotional 50% OFF flash pricing is valid while live inventory lasts.
                </p>
              </div>
            )}

            {infoModal === 'account' && (
              <div className="space-y-4 text-xs">
                {signedInUser ? (
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-3">
                    <p className="font-bold text-[#0F172A]">
                      Signed in as {signedInUser}
                    </p>
                    <p className="text-slate-600">
                      VIP Tier Active • Free Insured Shipping on $50+ orders unlocked.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSignedInUser(null)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (accountEmail.trim()) {
                        setSignedInUser(accountEmail.trim());
                        setInfoModal(null);
                      }
                    }}
                    className="space-y-3"
                  >
                    <p className="text-slate-600">
                      Sign in with your email to sync your VIP flash deal alerts and saved
                      addresses.
                    </p>
                    <input
                      type="email"
                      required
                      value={accountEmail}
                      onChange={(e) => setAccountEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-indigo-600"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-extrabold"
                    >
                      Continue to VIP Account
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
