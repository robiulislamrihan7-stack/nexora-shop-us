"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useCallback, useEffect, useMemo, useState } from "react";

const SHEET_URL =
  "https://google.com";

const DELIVERY = "7-12 business days";
const FREE_SHIP_MIN = 50;
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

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
  "VISA",
  "Mastercard",
  "Maestro",
  "JCB",
  "AMEX",
  "Diners",
  "DISCOVER",
  "Klarna",
];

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

type InfoKind = "track" | "return" | "shipping" | "privacy" | "terms";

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
    const all = Array.from(new Set(.filter(Boolean)));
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

function PayBadges({ small = false }: { small?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {PAY_BADGES.map((b) => (
        <span
          key={b}
          className={`rounded border border-slate-200 bg-white font-bold tracking-wide text-slate-600 ${
            small ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
          }`}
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
  wide = false,
  label,
}: {
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
  label: string;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl ${
          wide ? "max-w-4xl" : "max-w-md"
        }`}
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

const INFO_COPY: Record<Exclude<InfoKind, "track">, { title: string; body: string[] }> = {
  return: {
    title: "Easy returns",
    body: [
      "Changed your mind? Request a return within 30 days of delivery and we will send you a prepaid label for eligible items.",
      "Items must be unused and in original packaging. Refunds go back to your original payment method within 5-7 business days of us receiving the parcel.",
      `To start a return, email ${SUPPORT_EMAIL} with your order email and the item name.`,
    ],
  },
  shipping: {
    title: "Shipping policy",
    body: [
      `Every order is delivered in ${DELIVERY}. Shipping is FREE on orders of $${FREE_SHIP_MIN} or more.`,
      "We ship to the United States ($4.99), Canada ($6.99), the United Kingdom ($5.99), and Germany, France, Italy, Spain and the Netherlands ($5.99).",
      "You will receive a tracking link by email once your parcel leaves our warehouse.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    body: [
      "We collect only what we need to deliver your order: your name, email, phone number and shipping address.",
      "Saved addresses stay in your own browser storage on this device. We never sell your personal data.",
      `Payments are completed on our secure payment partner's page. Questions? Email ${SUPPORT_EMAIL}.`,
    ],
  },
  terms: {
    title: "Terms of service",
    body: [
      "By placing an order you confirm that the details you provide are accurate and that you are authorised to use the chosen payment method.",
      "Prices are shown in USD. We may cancel and refund any order that cannot be fulfilled.",
      `Product warranty and return rights apply as described in our return policy. Contact ${SUPPORT_EMAIL} for help.`,
    ],
  },
};

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [query, setQuery] = useState<string>("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [activeImg, setActiveImg] = useState<string>("");
  const [signInOpen, setSignInOpen] = useState<boolean>(false);
  const [info, setInfo] = useState<InfoKind | null>(null);

  const [user, setUser] = useState<string>("");
  const [signInEmail, setSignInEmail] = useState<string>("");
  const [trackEmail, setTrackEmail] = useState<string>("");
  const [trackMsg, setTrackMsg] = useState<string>("");

  const [addr, setAddr] = useState<Addr>(EMPTY_ADDR);
  const [saved, setSaved] = useState<Addr[]>([]);
  const [toast, setToast] = useState<string>("");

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

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("nx_addrs");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setSaved(parsed as Addr[]);
      }
      const u = window.localStorage.getItem("nx_user");
      if (u) setUser(u);
    } catch {}
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const anyOpen = cartOpen || detail !== null || signInOpen || info !== null;
  const closeAll = useCallback(() => {
    setCartOpen(false);
    setDetail(null);
    setSignInOpen(false);
