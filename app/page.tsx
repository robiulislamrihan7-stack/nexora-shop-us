"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useCallback, useEffect, useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/19Q2LDhi4IbikDqnK6d1CJ1QlwWM4QeanBTg7LZ5Z5_k/gviz/tq?tqx=out:csv";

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
    // Skip a header row (price column is not numeric on the first row)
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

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
    try {
      const raw = window.localStorage.getItem("nx_addrs");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setSaved(parsed as Addr[]);
      }
      const u = window.localStorage.getItem("nx_user");
      if (u) setUser(u);
    } catch {
      /* ignore */
    }
  }, []);

  /* ---- toast auto-hide ---- */
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  /* ---- escape + scroll lock ---- */
  const anyOpen = cartOpen || detail !== null || signInOpen || info !== null;
  const closeAll = useCallback(() => {
    setCartOpen(false);
    setDetail(null);
    setSignInOpen(false);
    setInfo(null);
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
    if (!q) return products;
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }, [products, query]);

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

  /* ---- actions ---- */
  const addToCart = (id: string, qty = 1) => {
    setCart((prev) => {
      const hit = prev.find((c) => c.id === id);
      if (hit) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c));
      return [...prev, { id, qty }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const openDetail = (p: Product) => {
    setDetail(p);
    setActiveImg(p.image || p.gallery[0] || "");
  };

  const setField = (key: keyof Addr, value: string) => setAddr((a) => ({ ...a, [key]: value }));

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (lines.length === 0) return;
    const next = [addr, ...saved.filter((s) => !(s.address === addr.address && s.zip === addr.zip && s.email === addr.email))].slice(0, 5);
    try {
      window.localStorage.setItem("nx_addrs", JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setSaved(next);
    const totalStr = total.toFixed(2);
    const url = `https://nexora325.gumroad.com/l/hgact?price=${totalStr}&wanted=true&email=${encodeURIComponent(addr.email)}`;
    window.open(url, "_blank");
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
    setField("email", addr.email || em);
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

  const handleTrack = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const em = trackEmail.trim();
    if (!em) return;
    setTrackMsg(
      `Tracking links are emailed to ${em} once your parcel ships. Orders arrive in ${DELIVERY}. If nothing arrives, write to ${SUPPORT_EMAIL}.`
    );
  };

  const inputCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";
  const btnPrimary =
    "inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
  const btnGold =
    "inline-flex items-center justify-center rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:bg-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";

  /* ---------------------------------------------------------------- */
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]" style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-5">
          <a
            href="#"
            className="shrink-0 text-lg font-extrabold tracking-[0.18em] text-[#0F172A] sm:text-xl"
            style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}
          >
            NEXORA <span className="text-indigo-600">VIP</span> <span className="text-amber-500">GLOBAL</span>
          </a>
          <div className="relative min-w-0 flex-1">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search smart gadgets"
              aria-label="Search products"
              className="w-full rounded-full border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-slate-400" strokeWidth="2">
              <circle cx="9" cy="9" r="6" />
              <path d="M14 14l4 4" strokeLinecap="round" />
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {user ? "Account" : "Sign In"}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="shrink-0 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Cart ({count})
          </button>
        </div>
      </header>

      {/* Intro strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:py-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1
              className="text-3xl font-bold leading-tight sm:text-4xl"
              style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}
            >
              Smart gadgets, delivered worldwide.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Hand-picked devices for your home, desk and travel. Delivery in {DELIVERY} to the USA, Canada, the UK and
              five European countries. Free shipping on orders ${FREE_SHIP_MIN}+.
            </p>
          </div>
          <div className="lg:text-right">
            <p className="mb-2 text-xs font-semibold text-slate-500">Secure payment with</p>
            <PayBadges />
          </div>
        </div>
      </section>

      {/* Products */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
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
          <p className="py-16 text-center text-slate-500">No products match “{query}”. Try a different word.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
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
                    <h2 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">{p.name}</h2>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Stars value={p.rating} />
                      <span>({p.reviews})</span>
                    </div>
                    <p className="text-lg font-bold text-indigo-700">{money(p.price)}</p>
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
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold tracking-[0.18em]" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
              NEXORA GLOBAL
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Premium smart gadgets with delivery in {DELIVERY}. Free shipping on orders ${FREE_SHIP_MIN}+.
            </p>
            <p className="mt-3 text-sm">
              Support:{" "}
              <a className="font-semibold text-indigo-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
          <nav aria-label="Customer care">
            <p className="text-sm font-bold">Customer care</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" className="hover:text-indigo-700 hover:underline" onClick={() => { setTrackMsg(""); setInfo("track"); }}>
                  Track Order
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-indigo-700 hover:underline" onClick={() => setInfo("return")}>
                  Easy Return
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-indigo-700 hover:underline" onClick={() => setInfo("shipping")}>
                  Shipping Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-indigo-700 hover:underline" onClick={() => setInfo("privacy")}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="hover:text-indigo-700 hover:underline" onClick={() => setInfo("terms")}>
                  Terms of Service
                </button>
              </li>
            </ul>
          </nav>
          <div>
            <p className="text-sm font-bold">We ship to</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {COUNTRIES.map((c) => (
                <li key={c.label} className="flex justify-between gap-4 sm:max-w-xs">
                  <span>{c.label}</span>
                  <span className="font-semibold text-slate-800">{money(c.rate)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <PayBadges small />
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} NEXORA GLOBAL. All rights reserved.
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-xl"
        >
          {toast}
        </div>
      )}

      {/* Product detail modal */}
      {detail && (
        <Modal onClose={() => setDetail(null)} wide label={detail.name}>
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
              <h2 className="pr-10 text-2xl font-bold leading-snug" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
                {detail.name}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <Stars value={detail.rating} />
                <span className="font-semibold">{detail.rating.toFixed(1)}</span>
                <span>({detail.reviews} reviews)</span>
              </div>
              <p className="mt-3 text-3xl font-bold text-indigo-700">{money(detail.price)}</p>
              <p className="mt-1 text-sm font-medium text-amber-700">
                {detail.price >= FREE_SHIP_MIN ? "FREE shipping on this item" : `FREE shipping on orders $${FREE_SHIP_MIN}+`} · Delivery in {DELIVERY}
              </p>
              <div className="mt-4 max-h-48 overflow-y-auto text-sm leading-relaxed text-slate-700">
                {detail.description || "A premium smart gadget from the NEXORA collection."}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => {
                    addToCart(detail.id);
                    setToast("Added to cart");
                  }}
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  className={btnGold}
                  onClick={() => {
                    addToCart(detail.id);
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
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} role="dialog" aria-modal="true" aria-label="Shopping cart">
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
                            {c.label} — {money(c.rate)}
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
                    {!freeShip && (
                      <p className="text-xs text-amber-700">Add {money(FREE_SHIP_MIN - subtotal)} more for FREE shipping.</p>
                    )}
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-indigo-700">{money(total)}</span>
                    </div>
                  </section>

                  <div>
                    <button type="submit" className={`${btnGold} w-full py-3.5 text-base`}>
                      Secure checkout · {money(total)}
                    </button>
                    <p className="mt-2 text-center text-xs text-slate-500">Payment opens in a new tab on our secure partner page.</p>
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

      {/* Sign in modal */}
      {signInOpen && (
        <Modal onClose={() => setSignInOpen(false)} label="Sign in">
          <div className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
              {user ? "Your account" : "Sign in"}
            </h2>
            {user ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-slate-600">
                  Signed in as <span className="font-semibold text-slate-900">{user}</span>
                </p>
                <button type="button" className={`${btnPrimary} w-full`} onClick={handleSignOut}>
                  Sign out
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="mt-4 space-y-3">
                <p className="text-sm text-slate-600">Enter your email to save your details for faster checkout.</p>
                <input className={inputCls} type="email" required placeholder="Email" autoComplete="email" value={signInEmail} onChange={(e) => setSignInEmail(e.target.value)} />
                <button type="submit" className={`${btnPrimary} w-full`}>
                  Sign in
                </button>
              </form>
            )}
          </div>
        </Modal>
      )}

      {/* Info modals */}
      {info === "track" && (
        <Modal onClose={() => setInfo(null)} label="Track order">
          <div className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
              Track your order
            </h2>
            <form onSubmit={handleTrack} className="mt-4 space-y-3">
              <input className={inputCls} type="email" required placeholder="Email used at checkout" value={trackEmail} onChange={(e) => setTrackEmail(e.target.value)} />
              <button type="submit" className={`${btnPrimary} w-full`}>
                Track order
              </button>
            </form>
            {trackMsg && <p className="mt-4 rounded-lg bg-indigo-50 p-3 text-sm leading-relaxed text-indigo-900">{trackMsg}</p>}
          </div>
        </Modal>
      )}
      {info !== null && info !== "track" && (
        <Modal onClose={() => setInfo(null)} label={INFO_COPY[info].title}>
          <div className="p-6">
            <h2 className="pr-10 text-xl font-bold" style={{ fontFamily: "ui-serif, Georgia, serif" }}>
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
