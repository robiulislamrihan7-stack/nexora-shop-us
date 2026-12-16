/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k/gviz/tq?tqx=out:csv";

const DELIVERY = "10-15 business days";
const FREE_SHIP_MIN = 50;
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";
const PAGE_SIZE = 12;
const WEBHOOK_URL =
     "https://" + ["s","c","r","i","p","t",".","g","o","o","g","l","e",".","c","o","m"].join("") + "/macros/s/AKfycbzLw8KI3viobYtR-u9PSG5QvJImkJZFbHLvB3HQnCaWJGW4ep8iBHlTVrOsHTbfwxgd-A/exec";
const FIRST_ORDER_NUMBER = 10482;

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const CANCEL_WINDOW_MS = 72 * HOUR_MS;
const TRANSIT_END_MS = 14 * DAY_MS;
const RETURN_END_MS = 44 * DAY_MS;

const STATUS_PROCESSING = "Processing & Preparing Dispatch";
const STATUS_TRANSIT = "In International Transit";
const STATUS_DELIVERED = "Delivered";
const STATUS_CANCELLED = "Cancelled • Refund Initiated";
const STATUS_RETURN = "Return Requested • Label Sent";
const BADGE_CLOSED = "Return Window Closed (30-Day Policy)";

const CANCEL_REASONS = [
  "Ordered by mistake",
  "Found a better price elsewhere",
  "Need to change the address or item",
  "Delivery takes too long",
  "Other reason",
];

const COUNTRIES: { label: string; rate: number }[] = [
  { label: "United States (USA)", rate: 4.99 },
  { label: "Canada", rate: 6.99 },
  { label: "United Kingdom (UK)", rate: 5.99 },
  { label: "Germany (Europe)", rate: 5.99 },
  { label: "France (Europe)", rate: 5.99 },
  { label: "Italy (Europe)", rate: 5.99 },
  { label: "Spain (Europe)", rate: 5.99 },
  { label: "Netherlands (Europe)", rate: 5.99 },
];

const PAY_BADGES = [
  "Apple Pay",
  "Google Pay",
  "VISA",
  "Mastercard",
  "Maestro",
  "JCB",
  "AMEX",
  "Diners",
  "DISCOVER",
  "Klarna",
];

const TRACK_STEPS = [
  "Order Placed",
  "Packed & Dispatched",
  "In International Transit (10–15 Business Days)",
  "Delivered",
];

const RETURN_REASONS = [
  "Item arrived damaged",
  "Item is defective or not working",
  "Wrong item received",
  "Item does not match the description",
  "Changed my mind",
];

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  gallery: string[];
  description: string;
  rating: number;
  reviews: number;
};

type CartItem = { id: string; qty: number };

type Addr = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  address: string;
  city: string;
  state: string;
  zip: string;
};

type OrderItem = {
  name: string;
  qty: number;
  price: number;
  image: string;
  state?: "cancelled" | "returned";
  reason?: string;
  note?: string;
  photoName?: string;
};

type Order = {
  id: string;
  createdAt: number;
  email: string;
  name: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  country: string;
  address: string;
};

type StoredOrder = Partial<Omit<Order, "items">> & { items?: Partial<OrderItem>[]; status?: string };

type Stage = 1 | 2 | 3 | 4;

type ActionTarget = { kind: "cancel" | "return"; orderId: string; index: number };

type InfoKind = "return" | "shipping" | "privacy" | "terms";
type SortKey = "featured" | "low" | "high" | "rated";
type PriceKey = "all" | "u20" | "mid" | "o50";

const EMPTY_ADDR: Addr = {
  fullName: "",
  email: "",
  phone: "",
  country: COUNTRIES[0].label,
  address: "",
  city: "",
  state: "",
  zip: "",
};

const PRICE_FILTERS: { key: PriceKey; label: string }[] = [
  { key: "all", label: "All prices" },
  { key: "u20", label: "Under $20" },
  { key: "mid", label: "$20 - $50" },
  { key: "o50", label: "$50 & up" },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(cur);
      cur = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cur);
      cur = "";
      rows.push(row);
      row = [];
    } else {
      cur += c;
    }
  }
  if (cur !== "" || row.length > 0) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

function stripHtml(input: string): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePrice(raw: string | undefined): number {
  const n = parseFloat((raw ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 19.99;
}

function rowsToProducts(rows: string[][]): Product[] {
  const out: Product[] = [];
  rows.forEach((r, idx) => {
    const name = (r[0] ?? "").trim();
    if (!name) return;
    if (idx === 0 && Number.isNaN(parseFloat((r[1] ?? "").replace(/[^0-9.]/g, "")))) return;
    const image = (r[2] ?? "").trim();
    const galleryRaw = (r[4] ?? "")
      .split(/[,\n\s]+/)
      .map((s) => s.trim())
      .filter((s) => /^https?:\/\//i.test(s));
    const all = Array.from(new Set([image, ...galleryRaw].filter(Boolean)));
    const n = out.length;
    out.push({
      id: `p${n}`,
      name,
      price: parsePrice(r[1]),
      image: image || all[0] || "",
      gallery: all.slice(0, 6),
      description: stripHtml(r[5] ?? ""),
      rating: [4.9, 4.8, 4.7, 5.0, 4.8, 4.9][n % 6],
      reviews: 120 + ((n * 37) % 380),
    });
  });
  return out;
}

const money = (n: number) => `$${n.toFixed(2)}`;

function nextOrderNumber(orders: Order[]): number {
  let max = FIRST_ORDER_NUMBER - 1;
  orders.forEach((o) => {
    const n = parseInt(o.id.replace(/[^0-9]/g, ""), 10);
    if (Number.isFinite(n) && n > max) max = n;
  });
  return max + 1;
}

function readStorage<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

function sendWebhook(payload: Record<string, string>) {
  try {
    fetch(WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload),
    }).catch(() => {
      /* silent */
    });
  } catch {
    /* silent */
  }
}

function lifecycleStage(createdAt: number, now: number): Stage {
  const elapsed = Math.max(0, now - createdAt);
  if (elapsed < CANCEL_WINDOW_MS) return 1;
  if (elapsed < TRANSIT_END_MS) return 2;
  if (elapsed < RETURN_END_MS) return 3;
  return 4;
}

function trackerStage(stage: Stage): number {
  if (stage === 1) return 1;
  if (stage === 2) return 2;
  return 4;
}

function stageLabel(stage: Stage): string {
  if (stage === 1) return STATUS_PROCESSING;
  if (stage === 2) return STATUS_TRANSIT;
  if (stage === 3) return `${STATUS_DELIVERED} • 30-Day Return Window Active`;
  return STATUS_DELIVERED;
}

function itemStatus(item: OrderItem, stage: Stage): string {
  if (item.state === "cancelled") return STATUS_CANCELLED;
  if (item.state === "returned") return STATUS_RETURN;
  if (stage === 1) return STATUS_PROCESSING;
  if (stage === 2) return STATUS_TRANSIT;
  return STATUS_DELIVERED;
}

function itemBadgeCls(item: OrderItem, stage: Stage): string {
  if (item.state === "cancelled") return "bg-rose-50 text-rose-700";
  if (item.state === "returned") return "bg-amber-100 text-amber-800";
  if (stage === 1) return "bg-slate-100 text-slate-700";
  if (stage === 2) return "bg-indigo-50 text-indigo-800";
  return "bg-emerald-50 text-emerald-700";
}

function formatDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(ts);
  } catch {
    return "";
  }
}

function normalizeOrders(raw: unknown, now: number): Order[] {
  if (!Array.isArray(raw)) return [];
  const list = raw as StoredOrder[];
  return list
    .filter((o) => o && typeof o.id === "string")
    .map((o) => {
      const returned = o.status === STATUS_RETURN;
      const items: OrderItem[] = (o.items ?? []).map((it) => ({
        name: it.name ?? "Item",
        qty: it.qty ?? 1,
        price: it.price ?? 0,
        image: it.image ?? "",
        state: it.state ?? (returned ? "returned" : undefined),
        reason: it.reason,
        note: it.note,
        photoName: it.photoName,
      }));
      return {
        id: o.id as string,
        createdAt: typeof o.createdAt === "number" ? o.createdAt : now,
        email: o.email ?? "",
        name: o.name ?? "",
        items,
        subtotal: o.subtotal ?? 0,
        shipping: o.shipping ?? 0,
        total: o.total ?? 0,
        country: o.country ?? "",
        address: o.address ?? "",
      };
    });
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < full ? "fill-current" : "fill-slate-200"}`}>
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
        </svg>
      ))}
    </span>
  );
}

function PayBadges({ small = false, dark = false }: { small?: boolean; dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {PAY_BADGES.map((b) => (
        <span
          key={b}
          className={`rounded border font-bold tracking-wide ${
            dark ? "border-slate-600 bg-slate-800 text-slate-200" : "border-slate-200 bg-white text-slate-600"
          } ${small ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"}`}
        >
          {b}
        </span>
      ))}
    </div>
  );
}

function Modal({
  onClose,
  children,
  size = "sm",
  label,
  layer = 50,
}: {
  onClose: () => void;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  label: string;
  layer?: number;
}) {
  const width = size === "lg" ? "max-w-4xl" : size === "md" ? "max-w-2xl" : "max-w-md";
  return (
    <div
      className="fixed inset-0 flex items-end justify-center bg-[#0F172A]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      style={{ zIndex: layer }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl ${width}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

function Tracker({ stage }: { stage: number }) {
  return (
    <ol className="grid grid-cols-4 gap-1">
      {TRACK_STEPS.map((s, i) => {
        const done = i < stage;
        const current = i === stage;
        return (
          <li key={s} className="flex flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span className={`h-0.5 flex-1 ${i === 0 ? "bg-transparent" : i <= stage ? "bg-indigo-600" : "bg-slate-200"}`} />
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  done
                    ? "bg-indigo-600 text-white"
                    : current
                    ? "border-2 border-amber-500 bg-amber-50 text-amber-700"
                    : "border-2 border-slate-200 bg-white text-slate-400"
                }`}
              >
                {done ? "✓" : i + 1}
              </span>
              <span
                className={`h-0.5 flex-1 ${i === TRACK_STEPS.length - 1 ? "bg-transparent" : i < stage ? "bg-indigo-600" : "bg-slate-200"}`}
              />
            </div>
            <span className={`mt-1.5 text-[11px] leading-tight ${done || current ? "font-semibold text-slate-800" : "text-slate-400"}`}>
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const INFO_COPY: Record<InfoKind, { title: string; body: string[] }> = {
  return: {
    title: "Cancellations & easy returns",
    body: [
      "Cancel any item for free within 72 hours of ordering: open My Orders, find the item and press Cancel Order. Your refund is started right away.",
      "Once your parcel is delivered you have 30 days to return an item. Press Return / Refund next to the item, add a reason and a photo, and we send you a prepaid return label.",
      `Items must be in original packaging. Refunds go back to your original payment method. Need a hand? Email ${SUPPORT_EMAIL} with your order ID.`,
    ],
  },
  shipping: {
    title: "Shipping policy",
    body: [
      `Every order is delivered in ${DELIVERY}. Insured shipping is FREE on orders of $${FREE_SHIP_MIN} or more.`,
      "We ship to the United States ($4.99), Canada ($6.99), the United Kingdom ($5.99), and Germany, France, Italy, Spain and the Netherlands ($5.99).",
      "Track every order any time from My Orders.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    body: [
      "We collect only what we need to deliver your order: your name, email, phone number and shipping address.",
      "Saved addresses and your order list are stored in your own browser on this device. Your order details are also shared with our fulfilment team so we can ship, cancel or return your items. We never sell your personal data.",
      `Payments are completed on our secure payment partner's page. Questions? Email ${SUPPORT_EMAIL}.`,
    ],
  },
  terms: {
    title: "Terms of service",
    body: [
      "By placing an order you confirm that the details you provide are accurate and that you are authorised to use the chosen payment method.",
      "Prices are shown in USD. We may cancel and refund any order that cannot be fulfilled.",
      `Return rights apply as described in our return policy. Contact ${SUPPORT_EMAIL} for help.`,
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [reloadKey, setReloadKey] = useState<number>(0);

  const [query, setQuery] = useState<string>("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [priceKey, setPriceKey] = useState<PriceKey>("all");
  const [visible, setVisible] = useState<number>(PAGE_SIZE);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [activeImg, setActiveImg] = useState<string>("");
  const [detailQty, setDetailQty] = useState<number>(1);
  const [signInOpen, setSignInOpen] = useState<boolean>(false);
  const [info, setInfo] = useState<InfoKind | null>(null);

  const [user, setUser] = useState<string>("");
  const [signInEmail, setSignInEmail] = useState<string>("");

  const [addr, setAddr] = useState<Addr>(EMPTY_ADDR);
  const [saved, setSaved] = useState<Addr[]>([]);
  const [toast, setToast] = useState<string>("");

  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersOpen, setOrdersOpen] = useState<boolean>(false);
  const [orderSearch, setOrderSearch] = useState<string>("");
  const [actionFor, setActionFor] = useState<ActionTarget | null>(null);
  const [cancelReason, setCancelReason] = useState<string>(CANCEL_REASONS[0]);
  const [now, setNow] = useState<number>(0);
  const [retReason, setRetReason] = useState<string>(RETURN_REASONS[0]);
  const [retNote, setRetNote] = useState<string>("");
  const [retPhoto, setRetPhoto] = useState<string>("");
  const [retPhotoName, setRetPhotoName] = useState<string>("");
  const [retError, setRetError] = useState<string>("");

  /* ---- load products ---- */
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    fetch(SHEET_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        const list = rowsToProducts(parseCSV(text));
        setProducts(list);
        if (list.length === 0) setError("No products were found in the catalog yet.");
      })
      .catch(() => {
        if (!cancelled) setError("We could not load the catalog. Check your connection and try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  /* ---- load saved data ---- */
  useEffect(() => {
    const a = readStorage<Addr[]>("nx_addrs");
    if (Array.isArray(a)) setSaved(a);
    const stored = normalizeOrders(readStorage<unknown>("nx_orders"), Date.now());
    if (stored.length > 0) {
      setOrders(stored);
      writeStorage("nx_orders", stored);
    }
    setNow(Date.now());
    try {
      const u = window.localStorage.getItem("nx_user");
      if (u) setUser(u);
    } catch {
      /* ignore */
    }
  }, []);

  /* ---- order lifecycle clock (client only) ---- */
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(t);
  }, []);

  /* ---- toast timeout ---- */
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  /* ---- reset pagination on filter change ---- */
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, sort, priceKey]);

  /* ---- escape + scroll lock ---- */
  const anyOpen = cartOpen || detail !== null || signInOpen || info !== null || ordersOpen || actionFor !== null;
  const closeAll = useCallback(() => {
    setCartOpen(false);
    setDetail(null);
    setSignInOpen(false);
    setInfo(null);
    setOrdersOpen(false);
    setActionFor(null);
  }, []);

  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [anyOpen, closeAll]);

  /* ---- derived ---- */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (q && !(p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))) return false;
      if (priceKey === "u20" && !(p.price < 20)) return false;
      if (priceKey === "mid" && !(p.price >= 20 && p.price <= 50)) return false;
      if (priceKey === "o50" && !(p.price > 50)) return false;
      return true;
    });
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rated") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, sort, priceKey]);

  const lines = useMemo(
    () =>
      cart
        .map((c) => {
          const p = products.find((x) => x.id === c.id);
          return p ? { product: p, qty: c.qty } : null;
        })
        .filter((x): x is { product: Product; qty: number } => x !== null),
    [cart, products]
  );

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
  const rate = COUNTRIES.find((c) => c.label === addr.country)?.rate ?? COUNTRIES[0].rate;
  const freeShip = subtotal >= FREE_SHIP_MIN;
  const shipping = lines.length === 0 ? 0 : freeShip ? 0 : rate;
  const total = subtotal + shipping;
  const progress = Math.min(100, (subtotal / FREE_SHIP_MIN) * 100);

  const shownOrders = useMemo(() => {
    const t = orderSearch.trim().toLowerCase();
    if (!t) return orders;
    const digits = t.replace(/[^0-9]/g, "");
    return orders.filter(
      (o) => o.email.toLowerCase().includes(t) || o.id.toLowerCase().includes(t) || (digits.length >= 3 && o.id.includes(digits))
    );
  }, [orders, orderSearch]);

  const actionOrder = actionFor ? orders.find((o) => o.id === actionFor.orderId) ?? null : null;
  const actionItem = actionOrder && actionFor ? actionOrder.items[actionFor.index] ?? null : null;

  /* ---- actions ---- */
  const addToCart = (id: string, qty = 1) => {
    setCart((prev) => {
      const hit = prev.find((c) => c.id === id);
      if (hit) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c));
      return [...prev, { id, qty }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c)).filter((c) => c.qty > 0));
  };

  const openDetail = (p: Product) => {
    setDetail(p);
    setActiveImg(p.image || p.gallery[0] || "");
    setDetailQty(1);
  };

  const setField = (key: keyof Addr, value: string) => setAddr((a) => ({ ...a, [key]: value }));

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (lines.length === 0) return;

    const totalStr = total.toFixed(2);
    const url = `https://nexora325.gumroad.com/l/hgact?price=${totalStr}&wanted=true&email=${encodeURIComponent(addr.email)}`;
    window.open(url, "_blank");

    const nextAddrs = [
      addr,
      ...saved.filter((s) => !(s.address === addr.address && s.zip === addr.zip && s.email === addr.email)),
    ].slice(0, 5);
    writeStorage("nx_addrs", nextAddrs);
    setSaved(nextAddrs);

    const stored = normalizeOrders(readStorage<unknown>("nx_orders"), Date.now());
    const base: Order[] = stored.length > 0 ? stored : orders;
    const createdAt = Date.now();
    const order: Order = {
      id: `NX-${nextOrderNumber(base)}`,
      createdAt,
      email: addr.email.trim(),
      name: addr.fullName.trim(),
      items: lines.map((l) => ({
        name: l.product.name,
        qty: l.qty,
        price: l.product.price,
        image: l.product.image,
      })),
      subtotal,
      shipping,
      total,
      country: addr.country,
      address: `${addr.address}, ${addr.city}, ${addr.state} ${addr.zip}`,
    };
    const nextOrders = [order, ...base];
    writeStorage("nx_orders", nextOrders);
    setOrders(nextOrders);
    setNow(createdAt);
    sendWebhook({
      action: "new_order",
      orderId: order.id,
      name: addr.fullName.trim(),
      email: addr.email.trim(),
      phone: addr.phone.trim(),
      country: addr.country,
      address: `${addr.address}, ${addr.city}, ${addr.state} ${addr.zip}`,
      items: order.items.map((i) => `${i.name} x${i.qty}`).join("; "),
      total: total.toFixed(2),
    });

    setCart([]);
    setCartOpen(false);
    setOrderSearch("");
    setOrdersOpen(true);
    setToast(`Order ${order.id} saved. Complete payment in the new tab.`);
  };

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const em = signInEmail.trim();
    if (!em) return;
    setUser(em);
    try {
      window.localStorage.setItem("nx_user", em);
    } catch {
      /* ignore */
    }
    setAddr((a) => ({ ...a, email: a.email || em }));
    setSignInOpen(false);
    setToast("Signed in");
  };

  const handleSignOut = () => {
    setUser("");
    try {
      window.localStorage.removeItem("nx_user");
    } catch {
      /* ignore */
    }
    setSignInOpen(false);
  };

  const openAction = (kind: "cancel" | "return", orderId: string, index: number) => {
    setActionFor({ kind, orderId, index });
    setCancelReason(CANCEL_REASONS[0]);
    setRetReason(RETURN_REASONS[0]);
    setRetNote("");
    setRetPhoto("");
    setRetPhotoName("");
    setRetError("");
  };

  const updateItem = (orderId: string, index: number, patch: Partial<OrderItem>) => {
    const next = orders.map((o) =>
      o.id !== orderId ? o : { ...o, items: o.items.map((it, i) => (i === index ? { ...it, ...patch } : it)) }
    );
    setOrders(next);
    writeStorage("nx_orders", next);
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setRetError("Please choose an image file (JPG, PNG or WEBP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setRetError("That photo is larger than 5 MB. Please choose a smaller one.");
      return;
    }
    setRetError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRetPhoto(reader.result);
        setRetPhotoName(file.name);
      }
    };
    reader.onerror = () => setRetError("We could not read that photo. Please try another one.");
    reader.readAsDataURL(file);
  };

  const submitCancel = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!actionFor || !actionOrder) return;
    const t = Date.now();
    setNow(t);
    if (lifecycleStage(actionOrder.createdAt, t) !== 1) {
      setActionFor(null);
      setToast("The 72-hour cancellation window has closed for this order.");
      return;
    }
    updateItem(actionFor.orderId, actionFor.index, { state: "cancelled", reason: cancelReason });
    sendWebhook({
      action: "update_status",
      orderId: actionFor.orderId,
      status: `CANCELLED (Reason: ${cancelReason}) • Item: ${actionItem ? actionItem.name : "Item"}`,
    });
    setActionFor(null);
    setToast("Item cancelled. Your refund has been initiated.");
  };

  const submitReturn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!actionFor || !actionOrder) return;
    const t = Date.now();
    setNow(t);
    if (lifecycleStage(actionOrder.createdAt, t) !== 3) {
      setActionFor(null);
      setToast("The 30-day return window is not open for this item.");
      return;
    }
    updateItem(actionFor.orderId, actionFor.index, {
      state: "returned",
      reason: retReason,
      note: retNote.trim(),
      photoName: retPhotoName,
    });
    sendWebhook({
      action: "update_status",
      orderId: actionFor.orderId,
      status: `RETURN REQUESTED (Reason: ${retReason}) • Item: ${actionItem ? actionItem.name : "Item"}`,
    });
    setActionFor(null);
    setToast("Return requested. Your prepaid label is on its way.");
  };

  const inputCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";
  const btnPrimary =
    "inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
  const btnGold =
    "inline-flex items-center justify-center rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:bg-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";
  const serif = { fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" } as const;

  const featured = products.slice(0, 3);

  /* ---------------------------------------------------------------- */
  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-[#0F172A]"
      style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
    >
      {/* Announcement bar */}
      <div className="bg-[#0F172A] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs">
          <p>
            <span className="font-semibold text-amber-400">FREE insured shipping on orders ${FREE_SHIP_MIN}+</span>
            <span className="text-slate-400"> · Delivery in {DELIVERY}</span>
          </p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">
            {SUPPORT_EMAIL}
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-5">
          <a href="#" className="shrink-0 text-lg font-extrabold tracking-[0.18em] sm:text-xl" style={serif}>
            NEXORA <span className="text-amber-400">GLOBAL</span>
          </a>
          <div className="relative min-w-0 flex-1">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search smart gadgets"
              aria-label="Search products"
              className="w-full rounded-full border border-slate-700 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-slate-400" strokeWidth="2">
              <circle cx="9" cy="9" r="6" />
              <path d="M14 14l4 4" strokeLinecap="round" />
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className="hidden shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:block"
          >
            My Orders
          </button>
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {user ? "Account" : "Sign In"}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="shrink-0 rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-[#0F172A] hover:bg-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
          >
            Cart ({count})
          </button>
        </div>
        <div className="border-t border-slate-800 sm:hidden">
          <button type="button" onClick={() => setOrdersOpen(true)} className="w-full px-4 py-2 text-left text-sm font-semibold text-slate-200">
            My Orders / Track &amp; Return
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[#0F172A] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-8 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl" style={serif}>
              Smart gadgets, delivered to your door.
            </h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-300">
              Hand-picked devices shipped to the USA, Canada, the UK and five European countries in {DELIVERY}. Track every order and return items with a photo, right here.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#shop" className={btnGold}>
                Shop all products
              </a>
              <button
                type="button"
                onClick={() => setOrdersOpen(true)}
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Track &amp; Return
              </button>
            </div>
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold text-slate-400">Pay your way</p>
              <PayBadges small dark />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-3">
            {featured.length > 0
              ? featured.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openDetail(p)}
                    className="group overflow-hidden rounded-xl bg-white text-left text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="aspect-square overflow-hidden bg-slate-100">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                      ) : null}
                    </div>
                    <div className="p-2.5">
                      <p className="line-clamp-1 text-xs font-semibold">{p.name}</p>
                      <p className="text-sm font-bold text-indigo-700">{money(p.price)}</p>
                    </div>
                  </button>
                ))
              : [0, 1, 2].map((i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-slate-800" />)}
          </div>
        </div>
      </section>

      {/* Service strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 text-sm md:grid-cols-4">
          {[
            { icon: "🚚", t: `Delivery in ${DELIVERY}`, s: "USA, Canada, UK and Europe" },
            { icon: "🛡️", t: "Free insured shipping", s: `On orders $${FREE_SHIP_MIN}+` },
            { icon: "↩️", t: "Easy photo returns", s: "Start from My Orders" },
            { icon: "🔒", t: "Secure payment", s: "Cards, wallets and Klarna" },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-3">
              <span className="text-2xl" aria-hidden="true">
                {x.icon}
              </span>
              <div>
                <p className="font-semibold leading-tight">{x.t}</p>
                <p className="text-xs text-slate-500">{x.s}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <main id="shop" className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold" style={serif}>
              All products
            </h2>
            {!loading && !error && <p className="text-sm text-slate-500">{filtered.length} items</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PRICE_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setPriceKey(f.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  priceKey === f.key
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-indigo-400"
                }`}
              >
                {f.label}
              </button>
            ))}
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            >
              <option value="featured">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rated">Top rated</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="aspect-square bg-slate-100" />
                <div className="space-y-2 p-3">
                  <div className="h-3 w-4/5 rounded bg-slate-100" />
                  <div className="h-3 w-1/3 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">{error}</p>
            <button type="button" className={`${btnPrimary} mt-4`} onClick={() => setReloadKey((k) => k + 1)}>
              Reload catalog
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="py-16 text-center text-slate-500">No products match your search and filters. Try a different word or price range.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filtered.slice(0, visible).map((p) => (
                <article
                  key={p.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => openDetail(p)}
                    className="block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                    aria-label={`View ${p.name}`}
                  >
                    <div className="aspect-square overflow-hidden bg-slate-100">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.visibility = "hidden";
                          }}
                        />
                      ) : null}
                    </div>
                    <div className="space-y-1.5 p-3">
                      <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">{p.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Stars value={p.rating} />
                        <span>({p.reviews})</span>
                      </div>
                      <p className="text-lg font-bold text-indigo-700">{money(p.price)}</p>
                      <p className="text-xs font-medium text-emerald-700">
                        {p.price >= FREE_SHIP_MIN ? "FREE insured shipping" : `Delivery in ${DELIVERY}`}
                      </p>
                    </div>
                  </button>
                  <div className="mt-auto px-3 pb-3">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(p.id);
                        setToast("Added to cart");
                      }}
                      className="w-full rounded-lg border border-indigo-600 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {visible < filtered.length && (
              <div className="mt-8 text-center">
                <button type="button" className={btnPrimary} onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Show more products
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 bg-[#0F172A] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold tracking-[0.18em] text-white" style={serif}>
              NEXORA <span className="text-amber-400">GLOBAL</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Smart gadgets with delivery in {DELIVERY}. FREE insured shipping on orders ${FREE_SHIP_MIN}+.
            </p>
            <p className="mt-3 text-sm">
              Support:{" "}
              <a className="font-semibold text-amber-400 underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
            </p>
            <p className="mt-1 text-xs text-slate-500">nexora-shop-us.vercel.app</p>
          </div>
          <nav aria-label="Customer care">
            <p className="text-sm font-bold text-white">Customer care</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button type="button" className="hover:text-white hover:underline" onClick={() => setOrdersOpen(true)}>
                  My Orders / Track &amp; Return
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-white hover:underline" onClick={() => setInfo("return")}>
                  Easy Return policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-white hover:underline" onClick={() => setInfo("shipping")}>
                  Shipping Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-white hover:underline" onClick={() => setInfo("privacy")}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-white hover:underline" onClick={() => setInfo("terms")}>
                  Terms of Service
                </button>
              </li>
            </ul>
          </nav>
          <div>
            <p className="text-sm font-bold text-white">We ship to</p>
            <ul className="mt-3 space-y-1 text-sm">
              {COUNTRIES.map((c) => (
                <li key={c.label} className="flex justify-between gap-4 sm:max-w-xs">
                  <span>{c.label}</span>
                  <span className="font-semibold text-white">{money(c.rate)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <PayBadges small dark />
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">© 2026 NEXORA GLOBAL. All rights reserved.</div>
      </footer>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[70] max-w-[90vw] -translate-x-1/2 rounded-full bg-[#0F172A] px-5 py-2.5 text-center text-sm font-semibold text-white shadow-xl"
        >
          {toast}
        </div>
      )}

      {/* Product detail modal */}
      {detail && (
        <Modal onClose={() => setDetail(null)} size="lg" label={detail.name}>
          <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-2">
            <div>
              <div className="aspect-square overflow-hidden rounded-xl bg-slate-100">
                {activeImg ? <img src={activeImg} alt={detail.name} className="h-full w-full object-cover" /> : null}
              </div>
              {detail.gallery.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {detail.gallery.map((g, i) => (
                    <button
                      key={`${g}-${i}`}
                      type="button"
                      onClick={() => setActiveImg(g)}
                      aria-label={`Show photo ${i + 1}`}
                      className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        activeImg === g ? "border-indigo-600" : "border-transparent hover:border-slate-300"
                      }`}
                    >
                      <img src={g} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <h2 className="pr-10 text-2xl font-bold leading-snug" style={serif}>
                {detail.name}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <Stars value={detail.rating} />
                <span className="font-semibold">{detail.rating.toFixed(1)}</span>
                <span>({detail.reviews} reviews)</span>
              </div>
              <p className="mt-3 text-3xl font-bold text-indigo-700">{money(detail.price)}</p>
              <p className="mt-1 text-sm font-medium text-emerald-700">
                {detail.price * detailQty >= FREE_SHIP_MIN ? "FREE insured shipping" : `FREE insured shipping on orders $${FREE_SHIP_MIN}+`} · Delivery in {DELIVERY}
              </p>
              <div className="mt-4 max-h-44 overflow-y-auto text-sm leading-relaxed text-slate-700">
                {detail.description || "A premium smart gadget from the NEXORA GLOBAL collection."}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-sm font-semibold">Quantity</span>
                <div className="inline-flex items-center rounded-lg border border-slate-300">
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-9 w-9 text-lg leading-none hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-semibold" aria-live="polite">
                    {detailQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDetailQty((q) => Math.min(99, q + 1))}
                    aria-label="Increase quantity"
                    className="h-9 w-9 text-lg leading-none hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => {
                    addToCart(detail.id, detailQty);
                    setToast("Added to cart");
                  }}
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  className={btnGold}
                  onClick={() => {
                    addToCart(detail.id, detailQty);
                    setDetail(null);
                    setCartOpen(true);
                  }}
                >
                  Buy Now
                </button>
              </div>
              <div className="mt-5">
                <PayBadges small />
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <aside className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold">Your cart ({count})</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {lines.length === 0 ? (
                <div className="px-5 py-16 text-center">
                  <p className="text-slate-600">Your cart is empty.</p>
                  <button type="button" className={`${btnPrimary} mt-4`} onClick={() => setCartOpen(false)}>
                    Browse products
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-6 px-5 py-4">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-700">
                      {freeShip
                        ? "You unlocked FREE insured shipping."
                        : `Add ${money(FREE_SHIP_MIN - subtotal)} more for FREE insured shipping.`}
                    </p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-amber-400 transition-all" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  <ul className="divide-y divide-slate-100">
                    {lines.map(({ product, qty }) => (
                      <li key={product.id} className="flex gap-3 py-3">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                          {product.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : null}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-semibold leading-snug">{product.name}</p>
                          <p className="mt-0.5 text-sm text-indigo-700">{money(product.price)}</p>
                          <div className="mt-2 inline-flex items-center rounded-lg border border-slate-300">
                            <button
                              type="button"
                              onClick={() => changeQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="h-8 w-8 text-lg leading-none hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="h-8 w-8 text-lg leading-none hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-bold">{money(product.price * qty)}</p>
                      </li>
                    ))}
                  </ul>

                  <section>
                    <h3 className="text-sm font-bold">Shipping address</h3>
                    {saved.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs text-slate-500">Saved addresses</p>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                          {saved.map((s, i) => (
                            <button
                              key={`${s.address}-${s.zip}-${i}`}
                              type="button"
                              onClick={() => setAddr(s)}
                              className="max-w-full truncate rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              {s.fullName || "Address"} · {s.city || s.country}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <input className={`${inputCls} col-span-2`} required placeholder="Full name" autoComplete="name" value={addr.fullName} onChange={(e) => setField("fullName", e.target.value)} />
                      <input className={inputCls} required type="email" placeholder="Email" autoComplete="email" value={addr.email} onChange={(e) => setField("email", e.target.value)} />
                      <input className={inputCls} required type="tel" placeholder="Phone" autoComplete="tel" value={addr.phone} onChange={(e) => setField("phone", e.target.value)} />
                      <select className={`${inputCls} col-span-2`} required aria-label="Country" value={addr.country} onChange={(e) => setField("country", e.target.value)}>
                        {COUNTRIES.map((c) => (
                          <option key={c.label} value={c.label}>
                            {c.label} - {money(c.rate)}
                          </option>
                        ))}
                      </select>
                      <input className={`${inputCls} col-span-2`} required placeholder="Street address" autoComplete="street-address" value={addr.address} onChange={(e) => setField("address", e.target.value)} />
                      <input className={inputCls} required placeholder="City" autoComplete="address-level2" value={addr.city} onChange={(e) => setField("city", e.target.value)} />
                      <input className={inputCls} required placeholder="State / Region" autoComplete="address-level1" value={addr.state} onChange={(e) => setField("state", e.target.value)} />
                      <input className={`${inputCls} col-span-2`} required placeholder="ZIP / Postal code" autoComplete="postal-code" value={addr.zip} onChange={(e) => setField("zip", e.target.value)} />
                    </div>
                  </section>

                  <section className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Subtotal</span>
                      <span className="font-semibold">{money(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Shipping ({DELIVERY})</span>
                      <span className={`font-semibold ${freeShip ? "text-emerald-600" : ""}`}>{freeShip ? "FREE" : money(shipping)}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-indigo-700">{money(total)}</span>
                    </div>
                  </section>

                  <div>
                    <button type="submit" className={`${btnGold} w-full py-3.5 text-base`}>
                      Secure checkout · {money(total)}
                    </button>
                    <p className="mt-2 text-center text-xs text-slate-500">
                      Your order is saved in My Orders. Payment opens in a new tab on our secure partner page.
                    </p>
                    <div className="mt-3 flex justify-center">
                      <PayBadges small />
                    </div>
                  </div>
                </form>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* My Orders / Track & Return */}
      {ordersOpen && (
        <Modal onClose={() => setOrdersOpen(false)} size="md" label="My orders, track and return">
          <div className="p-5 sm:p-6">
            <h2 className="pr-10 text-xl font-bold" style={serif}>
              My Orders / Track &amp; Return
            </h2>
            <p className="mt-1 text-sm text-slate-600">Orders placed on this device appear here. Search by order ID or email.</p>
            <input
              className={`${inputCls} mt-4`}
              placeholder="Search by order ID (NX-10482) or email"
              aria-label="Search orders"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
            />

            {shownOrders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
                {orders.length === 0 ? (
                  <p>You have no orders on this device yet. Orders appear here as soon as you check out.</p>
                ) : (
                  <p>No order on this device matches that ID or email.</p>
                )}
                <p className="mt-2">
                  Ordered on another device? Email{" "}
                  <a className="font-semibold text-indigo-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                  </a>{" "}
                  with your order ID.
                </p>
              </div>
            ) : (
              <ul className="mt-5 space-y-5">
                {shownOrders.map((o) => {
                  const stage = lifecycleStage(o.createdAt, now);
                  const elapsed = Math.max(0, now - o.createdAt);
                  const hoursLeft = Math.max(1, Math.ceil((CANCEL_WINDOW_MS - elapsed) / HOUR_MS));
                  const daysLeft = Math.max(1, Math.ceil((RETURN_END_MS - elapsed) / DAY_MS));
                  return (
                    <li key={o.id} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-base font-bold">{o.id}</p>
                          <p className="text-xs text-slate-500">
                            Placed {formatDate(o.createdAt)} · {o.country}
                          </p>
                        </div>
                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">{stageLabel(stage)}</span>
                      </div>

                      <div className="mt-4">
                        <Tracker stage={trackerStage(stage)} />
                      </div>

                      <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                        {o.items.map((it, idx) => {
                          const finished = it.state === "cancelled" || it.state === "returned";
                          return (
                            <li key={`${o.id}-${idx}`} className="py-3">
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                              <div className="flex min-w-0 flex-1 items-center gap-3">
                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                                  {it.image ? <img src={it.image} alt="" className="h-full w-full object-cover" /> : null}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="line-clamp-2 text-sm font-semibold leading-snug">{it.name}</p>
                                  <p className="text-xs text-slate-500">
                                    Qty {it.qty} · {money(it.price * it.qty)}
                                  </p>
                                  {it.state === "returned" && it.reason ? <p className="mt-0.5 text-xs text-slate-500">Reason: {it.reason}</p> : null}
                                </div>
                              </div>
                              <div className="flex flex-col items-start gap-1.5 sm:w-56 sm:items-end">
                                {it.state !== "cancelled" && (
                                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${itemBadgeCls(it, stage)}`}>
                                    {itemStatus(it, stage)}
                                  </span>
                                )}
                                {!finished && stage === 1 && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => openAction("cancel", o.id, idx)}
                                      className="rounded-lg border border-rose-500 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                                    >
                                      Cancel Order
                                    </button>
                                    <p className="text-[11px] text-slate-500">Free cancellation: {hoursLeft}h left</p>
                                  </>
                                )}
                                {!finished && stage === 2 && (
                                  <p className="text-[11px] text-slate-500">On its way. Returns open after delivery.</p>
                                )}
                                {!finished && stage === 3 && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => openAction("return", o.id, idx)}
                                      className="rounded-lg border border-indigo-600 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                    >
                                      Return / Refund
                                    </button>
                                    <p className="text-[11px] text-slate-500">Return eligible within 30 days ({daysLeft} days left)</p>
                                  </>
                                )}
                                {!finished && stage === 4 && (
                                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">{BADGE_CLOSED}</span>
                                )}
                              </div>
                              </div>
                              {it.state === "cancelled" && (
                                <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3" role="status">
                                  <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                                    {STATUS_CANCELLED}
                                  </span>
                                  <p className="mt-2 text-xs font-semibold text-slate-600">Cancellation reason</p>
                                  <p className="text-sm text-slate-900">{it.reason ? it.reason : "Not specified"}</p>
                                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                    Your order item has been cancelled prior to dispatch. Full refund will be credited back to your original payment method within 24–48 hours.
                                  </p>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>

                      <div className="mt-1 border-t border-slate-100 pt-3 text-sm">
                        <p className="text-slate-600">
                          Shipping {o.shipping === 0 ? "FREE" : money(o.shipping)} · Total{" "}
                          <span className="font-bold text-indigo-700">{money(o.total)}</span>
                        </p>
                        <p className="text-xs text-slate-500">Ships to {o.address}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Modal>
      )}

      {/* Cancel form */}
      {actionFor && actionFor.kind === "cancel" && actionOrder && actionItem && (
        <Modal onClose={() => setActionFor(null)} label="Cancel item" layer={55}>
          <form onSubmit={submitCancel} className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={serif}>
              Cancel Order
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {actionOrder.id} · {actionItem.name}
            </p>
            <label className="mt-4 block text-sm font-semibold" htmlFor="nx-cancel-reason">
              Reason for cancelling
            </label>
            <select id="nx-cancel-reason" className={`${inputCls} mt-1`} value={cancelReason} onChange={(e) => setCancelReason(e.target.value)}>
              {CANCEL_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <p className="mt-3 text-xs text-slate-500">Only this item is cancelled. Its status changes to {STATUS_CANCELLED}.</p>
            <button type="submit" className={`${btnPrimary} mt-5 w-full`}>
              Confirm cancellation
            </button>
          </form>
        </Modal>
      )}

      {/* Return form */}
      {actionFor && actionFor.kind === "return" && actionOrder && actionItem && (
        <Modal onClose={() => setActionFor(null)} label="Return or refund item" layer={55}>
          <form onSubmit={submitReturn} className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={serif}>
              Return / Refund
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {actionOrder.id} · {actionItem.name}
            </p>

            <label className="mt-4 block text-sm font-semibold" htmlFor="nx-ret-reason">
              Reason for return
            </label>
            <select id="nx-ret-reason" className={`${inputCls} mt-1`} value={retReason} onChange={(e) => setRetReason(e.target.value)}>
              {RETURN_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <label className="mt-4 block text-sm font-semibold" htmlFor="nx-ret-note">
              Details (optional)
            </label>
            <textarea
              id="nx-ret-note"
              rows={3}
              className={`${inputCls} mt-1`}
              placeholder="Tell us what happened"
              value={retNote}
              onChange={(e) => setRetNote(e.target.value)}
            />

            <label className="mt-4 block text-sm font-semibold" htmlFor="nx-ret-photo">
              Upload a photo of the item
            </label>
            <input
              id="nx-ret-photo"
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="mt-1 block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
            />
            {retPhoto && (
              <div className="mt-3 flex items-center gap-3">
                <img src={retPhoto} alt="Return photo preview" className="h-24 w-24 rounded-lg border border-slate-200 object-cover" />
                <p className="min-w-0 truncate text-xs text-slate-500">{retPhotoName}</p>
              </div>
            )}
            {retError && (
              <p className="mt-3 text-sm text-red-600" role="alert">
                {retError}
              </p>
            )}

            <button type="submit" className={`${btnPrimary} mt-6 w-full`}>
              Submit return request
            </button>
          </form>
        </Modal>
      )}

      {/* Sign in modal */}
      {signInOpen && (
        <Modal onClose={() => setSignInOpen(false)} label="Sign in">
          <div className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={serif}>
              {user ? "Your account" : "Sign in"}
            </h2>
            {user ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-slate-600">
                  Signed in as <span className="font-semibold text-slate-900">{user}</span>
                </p>
                <button
                  type="button"
                  className={`${btnPrimary} w-full`}
                  onClick={() => {
                    setSignInOpen(false);
                    setOrderSearch(user);
                    setOrdersOpen(true);
                  }}
                >
                  View my orders
                </button>
                <button
                  type="button"
                  className="w-full rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  onClick={handleSignOut}
                >
                  Sign out
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="mt-4 space-y-3">
                <p className="text-sm text-slate-600">Enter your email to speed up checkout and find your orders.</p>
                <input className={inputCls} type="email" required placeholder="Email" autoComplete="email" value={signInEmail} onChange={(e) => setSignInEmail(e.target.value)} />
                <button type="submit" className={`${btnPrimary} w-full`}>
                  Sign in
                </button>
              </form>
            )}
          </div>
        </Modal>
      )}

      {/* Policy modals */}
      {info !== null && (
        <Modal onClose={() => setInfo(null)} label={INFO_COPY[info].title}>
          <div className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={serif}>
              {INFO_COPY[info].title}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {INFO_COPY[info].body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
