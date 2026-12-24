"use client";
import React, { useState, useEffect } from "react";
export default function NexoraFlagshipStore() {
  const SCRIPT_HOST = ["https:/", "script.google.com", "macros", "s"].join("/") + "/";
  const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
  const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
  const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
  const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
  const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
  const GUMROAD_CHECKOUT_URL = ["https:/", "nexora325.gumroad.com", "l", "hgact"].join("/");
  const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";
  const SALE_END = Date.parse("2026-12-31T23:59:59Z");
  const SHIPPING_REGIONS: any = {
    "United States": { courier: "USPS / UPS Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
    "Canada": { courier: "Canada Post Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
    "United Kingdom": { courier: "Royal Mail / Evri Tracked", days: "8–12 Business Days", minDays: 10, maxDays: 15 },
    "Australia": { courier: "Australia Post Tracked", days: "8–13 Business Days", minDays: 10, maxDays: 16 },
    "Germany": { courier: "DHL / Hermes Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 },
    "France": { courier: "La Poste / Colissimo Tracked", days: "9–14 Business Days", minDays: 11, maxDays: 18 }
  };
  const SUPPORTED_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France"];
  // Add only genuine reviews from real buyers: { name, rating, text }
  const REAL_REVIEWS: any[] = [];
  const BUNDLES = ["1x Single — 50% OFF", "2x Duo Pack — Extra 10% OFF", "3x Pack — Extra 15% OFF"];
  const POLICIES: any = {
    "Shipping & Delivery": "We ship tracked to the USA, Canada, UK, Australia, Germany and France. Delivery takes 8–14 business days depending on the country. Customs can add time.",
    "12-Hour Cancel Policy": "Request cancellation from My Orders within 12 hours of ordering. Our team confirms each request.",
    "7-Day Return Policy": "Return within 7 days of delivery. The Request Return button is available for up to 21 days after ordering. If it has closed and you are still within 7 days of delivery, email us.",
    "Privacy Policy": "Your name, email, phone and address are used to fulfil and support your order. Order data goes to our Google Apps Script service, payment is handled by Gumroad, and your email and orders are saved in this browser."
  };

  const [nowMs, setNowMs] = useState(0);
  const [products, setProducts] = useState([] as any[]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([] as any[]);
  const [direct, setDirect] = useState(null as any);
  const [panel, setPanel] = useState("");
  const [view, setView] = useState(null as any);
  const [media, setMedia] = useState("");
  const [bundle, setBundle] = useState(1);
  const [country, setCountry] = useState("United States");
  const [arrival, setArrival] = useState("");
  const [savedEmail, setSavedEmail] = useState("");
  const [trackedOrders, setTrackedOrders] = useState([] as any[]);
  const [found, setFound] = useState(null as any);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [reviews, setReviews] = useState([] as any[]);
  const [writing, setWriting] = useState(false);
  const [slide, setSlide] = useState(0);
  const [glide, setGlide] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatText, setChatText] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([] as any[]);

  const read = (key: string, fallback: any): any => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const write = (key: string, value: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };
  const num = (v: any) => Number(String(v).replace(/[^0-9.]/g, "")) || 0;
  const money = (v: number) => "$" + v.toFixed(2);
  const lineTotal = (l: any) => num(l.p.price) * l.qty * (l.qty >= 3 ? 0.85 : l.qty === 2 ? 0.9 : 1);
  const images = (item: any): string[] => (String(item.Image || "") + "," + String(item.Images || "")).split(",").map((s) => s.trim()).filter((s, i, a) => s.startsWith("http") && a.indexOf(s) === i);
  const closed = (s: string) => /cancel|return/i.test(s);
  const post = (url: string, body: any) => fetch(url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body) });

  const normalize = (o: any, email: string) => ({
    id: String(o.id || o.orderId || o["Order ID"] || ""),
    email: email,
    name: o.name || o.Name || "",
    phone: o.phone || o.Phone || "",
    product: o.product || o["Product Name"] || "",
    price: String(o.price || o["Selling Price"] || "0.00"),
    date: o.date || o.orderDate || o.Date || "",
    status: String(o.status || o.Status || "Pending"),
    tracking: String(o.tracking || o["Tracking Number"] || "Pending")
  });

  const fetchOrders = async (email: string) => {
    const map: any = {};
    read("nexora_orders", []).filter((o: any) => o.email === email).forEach((o: any) => (map[o.id] = o));
    try {
      const res = await fetch(ORDER_API_URL + "?email=" + encodeURIComponent(email));
      const data = await res.json();
      const rows: any[] = Array.isArray(data) ? data : data.orders || data.data || [];
      rows.forEach((row) => {
        const next: any = normalize(row, email);
        if (!next.id) return;
        const old = map[next.id];
        if (old && closed(old.status) && next.status === "Pending") next.status = old.status;
        map[next.id] = next;
      });
    } catch {}
    return (Object.values(map) as any[]).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  };

  const sync = async (email: string) => {
    if (email) setTrackedOrders(await fetchOrders(email));
  };

  useEffect(() => {
    const first = setTimeout(() => {
      setNowMs(Date.now());
      setReviews(read("nexora_reviews", []).concat(REAL_REVIEWS));
      const email = read("nexora_email", "");
      setSavedEmail(email);
      sync(email);
    }, 0);
    const clock = setInterval(() => setNowMs(Date.now()), 1000);
    const rotate = setInterval(() => setSlide((s) => s + 1), 6000);
    const drift = setInterval(() => setGlide((g) => !g), 4000);
    fetch(PRODUCT_API_URL)
      .then((r) => r.json())
      .then((d) => {
        const list: any[] = Array.isArray(d) ? d : d.products || d.data || [];
        setProducts(list.filter((p) => p && p.title));
      })
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
    return () => {
      clearTimeout(first);
      clearInterval(clock);
      clearInterval(rotate);
      clearInterval(drift);
    };
  }, []);

  useEffect(() => {
    const region = SHIPPING_REGIONS[country];
    if (!region) return setArrival("");
    const day = (n: number) => new Date(Date.now() + n * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    setArrival(day(region.minDays) + " – " + day(region.maxDays));
  }, [country, panel]);

  const secondsLeft = nowMs ? Math.max(0, Math.floor((SALE_END - nowMs) / 1000)) : -1;
  const formatCountdown = (s: number) => (s < 0 ? "--:--:--" : [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":"));
  const shown = products.filter((p) => String(p.title).toLowerCase().includes(query.toLowerCase()));
  const lines: any[] = direct ? [direct] : cart;
  const total = lines.reduce((s, l) => s + lineTotal(l), 0);
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const region = SHIPPING_REGIONS[country];
  const hero = products[0];

  const primary = "rounded-full bg-[#059669] px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-40";
  const plain = "rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400";
  const field = "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#059669]";

  const close = () => {
    setPanel("");
    setView(null);
    setDirect(null);
    setFound(null);
    setNotice("");
  };
  const openPanel = (name: string) => {
    setView(null);
    setFound(null);
    setNotice("");
    setPanel(name);
    if (name === "track" || name === "orders") sync(savedEmail);
  };
  const details = (p: any) => {
    setView(p);
    setMedia(images(p)[0] || "");
    setBundle(1);
  };
  const add = (p: any, q: number) => setCart((c) => (c.some((l) => l.p.title === p.title) ? c.map((l) => (l.p.title === p.title ? { p: p, qty: l.qty + q } : l)) : c.concat({ p: p, qty: q })));
  const changeQty = (title: string, d: number) => setCart((c) => c.map((l) => (l.p.title === title ? { p: l.p, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  const buy = (p: any, q: number) => {
    openPanel("checkout");
    setDirect({ p: p, qty: q });
  };

  const placeOrder = async (e: any) => {
    e.preventDefault();
    if (!region || !lines.length || busy) return;
    setBusy(true);
    const f: any = Object.fromEntries(new FormData(e.currentTarget));
    const order = { orderId: "NX-" + Math.floor(100000 + Math.random() * 900000), orderDate: new Date().toISOString(), name: f.name, email: String(f.email).trim().toLowerCase(), phone: f.phone, country: country, address: f.address, product: lines.map((l) => l.p.title + " x" + l.qty).join(", "), price: total.toFixed(2) };
    try {
      await post(ORDER_API_URL, order);
      write("nexora_email", order.email);
      write("nexora_orders", [normalize(order, order.email)].concat(read("nexora_orders", [])));
      window.location.href = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(order.email) + "&price=" + encodeURIComponent(order.price);
    } catch {
      setNotice("Order not sent. Check your connection and try again.");
    }
    setBusy(false);
  };

  const orderAction = async (o: any, isCancel: boolean) => {
    const age = Date.now() - Date.parse(o.date);
    if (!(isCancel ? age >= 0 && age <= 12 * 3600000 : age <= 21 * 86400000)) return setNotice("The time window for this request has closed.");
    const reason = window.prompt(isCancel ? "Why are you cancelling?" : "Why are you returning this order?");
    if (!reason || !reason.trim()) return;
    const body: any = { orderId: o.id, orderDate: o.date, name: o.name, email: o.email, phone: o.phone, product: o.product, price: o.price, reason: reason.trim() };
    if (!isCancel) body.type = "Return & Refund";
    try {
      await post(isCancel ? CANCEL_API_URL : RETURN_API_URL, body);
      const status = isCancel ? "Cancellation Requested" : "Return Requested";
      const next = trackedOrders.map((x) => (x.id === o.id ? Object.assign({}, x, { status: status }) : x));
      setTrackedOrders(next);
      write("nexora_orders", next.concat(read("nexora_orders", []).filter((x: any) => x.email !== o.email)));
      setNotice(status + ". Our team will confirm it.");
    } catch {
      setNotice("Request not sent. Please try again.");
    }
  };

  const search = async (e: any) => {
    e.preventDefault();
    const term = String(new FormData(e.currentTarget).get("term")).trim().toLowerCase();
    setBusy(true);
    if (term.includes("@")) setFound(await fetchOrders(term));
    else setFound(trackedOrders.filter((o) => o.id.toLowerCase().includes(term)));
    setBusy(false);
  };

  const addReview = (e: any) => {
    e.preventDefault();
    const f: any = Object.fromEntries(new FormData(e.currentTarget));
    const mine = [{ name: f.name, rating: Number(f.rating), text: f.text }].concat(read("nexora_reviews", []));
    write("nexora_reviews", mine);
    setReviews(mine.concat(REAL_REVIEWS));
    setSlide(0);
    setWriting(false);
  };

  const sendChat = async (e: any) => {
    e.preventDefault();
    const text = chatText.trim();
    if (!text || sending) return;
    setMessages((m) => m.concat({ me: true, text: text }));
    setChatText("");
    setSending(true);
    let reply = "Support is unreachable right now. Please email " + SUPPORT_EMAIL + ".";
    try {
      const res = await fetch(WEB_SUPPORT_API_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ email: savedEmail || "Website Visitor", message: text }) });
      const data = await res.json();
      if (data.reply) reply = String(data.reply);
    } catch {}
    setMessages((m) => m.concat({ me: false, text: reply }));
    setSending(false);
  };

  const picture = (src: string, alt: string, cls: string) => (src ? <img src={src} alt={alt} referrerPolicy="no-referrer" loading="lazy" className={cls} /> : <div className={cls + " bg-slate-100"} />);
  const priceTag = (p: any) => (
    <p className="flex items-baseline gap-2">
      <span className="text-3xl font-bold text-slate-900">{money(num(p.price))}</span>
      <s className="text-sm text-slate-400">{"$" + (num(p.price) * 2).toFixed(2)}</s>
    </p>
  );
  const modal = (title: string, body: React.ReactNode, wide?: boolean) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className={"max-h-[92vh] w-full overflow-y-auto rounded-3xl bg-white p-6 " + (wide ? "max-w-4xl" : "max-w-lg")}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" aria-label="Close" onClick={close} className="text-2xl text-slate-400">×</button>
        </div>
        {body}
      </div>
    </div>
  );

  const timeline = (list: any[], actions: boolean) => (
    <div className="mt-5 space-y-4">
      {!list.length && <p className="text-sm text-slate-500">No orders found.</p>}
      {list.map((o) => {
        const age = nowMs - Date.parse(o.date);
        const active = actions && o.email === savedEmail && nowMs > 0 && !closed(o.status);
        const step = /delivered/i.test(o.status) ? 3 : /ship|transit/i.test(o.status) || o.tracking !== "Pending" ? 2 : /process|confirm|paid/i.test(o.status) ? 1 : 0;
        return (
          <div key={o.id} className="rounded-2xl border border-slate-200 p-5 text-sm">
            <p className="font-bold">{"#" + o.id + " • " + money(num(o.price))}</p>
            <p className="text-slate-500">{o.product}</p>
            {closed(o.status) ? (
              <p className="my-3 font-semibold">{o.status}</p>
            ) : (
              <ol className="my-4 ml-1 border-l-2 border-slate-200">
                {["Order submitted", "Processing", "Shipped", "Delivered"].map((label, i) => (
                  <li key={label} className={"pb-3 pl-4 " + (i <= step ? "font-semibold text-[#059669]" : "text-slate-400")}>{(i <= step ? "● " : "○ ") + label}</li>
                ))}
              </ol>
            )}
            <p className="text-slate-500">{"Tracking: " + o.tracking}</p>
            {active && age >= 0 && age <= 12 * 3600000 && <button type="button" onClick={() => orderAction(o, true)} className={plain + " mt-3"}>Cancel Order (12h)</button>}
            {active && age > 12 * 3600000 && age <= 21 * 86400000 && <button type="button" onClick={() => orderAction(o, false)} className={plain + " mt-3"}>Request Return (7d)</button>}
          </div>
        );
      })}
    </div>
  );

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="bg-slate-950 px-3 py-2 text-center text-xs text-white">
        <span>{secondsLeft === 0 ? "This flash sale has ended" : "⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING • ENDS IN " + formatCountdown(secondsLeft)}</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-3 px-6 py-4">
          <span className="font-black tracking-widest">◆ <span className="hidden sm:inline">NEXORA GLOBAL</span><span className="hidden text-[10px] font-medium tracking-normal text-slate-500 sm:block">Official Flagship Store</span></span>
          <input aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} className="order-last w-full rounded-full bg-slate-100 px-5 py-2.5 text-sm outline-none md:order-none md:mx-auto md:max-w-sm" />
          <nav className="ml-auto flex items-center gap-4 text-sm font-semibold">
            <button type="button" onClick={() => openPanel("track")}>Track Order</button>
            <button type="button" onClick={() => openPanel("orders")}>My Orders</button>
            <button type="button" onClick={() => openPanel("cart")} className="rounded-full bg-slate-950 px-4 py-2 text-white">{"Cart " + count}</button>
          </nav>
        </div>
      </header>

      {trackedOrders.length > 0 && (
        <button type="button" onClick={() => openPanel("track")} className="block w-full bg-emerald-50 px-4 py-2 text-center text-xs font-semibold text-emerald-800">
          {"📦 Order #" + trackedOrders[0].id + " • " + trackedOrders[0].status + " • Track Package >"}
        </button>
      )}

      <section className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1536px] items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-slate-500"><span className="h-2 w-2 animate-ping rounded-full bg-[#059669] motion-reduce:animate-none" />OFFICIAL FLAGSHIP STORE</p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl xl:text-8xl">Smart Tech Designed for Effortless Living.</h1>
            <p className="my-8 max-w-xl text-xl text-slate-500 md:text-2xl">Everyday essentials with 50% OFF Flagship Pricing &amp; 8–14 business day tracked delivery.</p>
            <a href="#shop" className={primary + " inline-block !px-10 !py-5 !text-lg duration-300 hover:scale-105 hover:shadow-xl hover:shadow-emerald-600/25"}>Claim 50% OFF Flash Drops</a>
          </div>
          <div className="group rounded-3xl border border-slate-200/80 bg-white p-4 shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:scale-[1.03] hover:border-emerald-400 motion-reduce:transform-none">
            <div className="aspect-square overflow-hidden rounded-2xl bg-slate-50">
              {hero && hero.Video ? <video src={hero.Video} poster={images(hero)[0]} autoPlay muted loop playsInline className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /> : hero ? picture(images(hero)[0], hero.title, "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110") : <div className={"h-full w-full bg-slate-100 " + (loading ? "animate-pulse" : "")} />}
            </div>
            {hero && <button type="button" onClick={() => details(hero)} className="mt-4 w-full text-center font-semibold">{hero.title + " →"}</button>}
          </div>
        </div>
      </section>

      <div className="border-y border-slate-100 bg-white py-6">
        <div className="mx-auto grid max-w-[1536px] grid-cols-2 gap-6 px-6 text-center text-sm font-semibold md:grid-cols-4">
          {["🏷️ 50% OFF Direct Flagship Price", "📦 8–14 Day Insured Tracked Delivery", "⏱️ 12-Hour Instant Cancellation", "🛡️ 7-Day Money-Back Guarantee"].map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>

      <section id="shop" className="mx-auto max-w-[1536px] scroll-mt-24 px-6 py-16">
        {loadError && <p>Products could not load. Refresh to try again.</p>}
        {!loading && !loadError && !shown.length && <p>No products match your search.</p>}
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {loading && [1, 2, 3].map((n) => <div key={n} className="h-[32rem] animate-pulse rounded-3xl bg-slate-100" />)}
          {shown.map((p, i) => (
            <article key={p.title + i} className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-5 transition-all duration-500 hover:-translate-y-3 hover:border-emerald-400 hover:shadow-2xl motion-reduce:transform-none">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-50">
                {picture(images(p)[0], p.title, "h-full w-full object-cover transition-all duration-700 ease-out group-hover:rotate-1 group-hover:scale-110 motion-reduce:transform-none")}
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#DC2626]">50% OFF</span>
                {p.Video && <button type="button" onClick={() => details(p)} className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">▶ Video</button>}
              </div>
              <h3 className="my-5 line-clamp-2 text-2xl font-bold text-slate-900">{p.title}</h3>
              {num(p.rating) > 0 && <p className="mb-2 text-sm text-[#F59E0B]">{num(p.rating).toFixed(1) + " ★"}</p>}
              <div className="mt-auto">{priceTag(p)}</div>
              <p className="mt-2 text-xs text-[#059669]">● In Stock • Ships in 24–48h</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button type="button" onClick={() => details(p)} className={plain + " !py-4 !text-base"}>Details</button>
                <button type="button" onClick={() => buy(p, 1)} className={primary + " !py-4 !text-base duration-300 hover:scale-[1.03]"}>Buy Now</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1536px] px-6 py-16 text-center">
        <h2 className="text-4xl font-bold">Customer Reviews</h2>
        {!reviews.length && <p className="mt-3 text-slate-500">No reviews yet.</p>}
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {reviews.slice(0, 3).map((_, i) => {
            const r = reviews[(slide + i) % reviews.length];
            return (
              <figure key={i} className="rounded-3xl bg-slate-50 p-6">
                <p className="text-[#F59E0B]">{"★".repeat(r.rating)}</p>
                <blockquote className="my-3">{r.text}</blockquote>
                <figcaption className="text-sm text-slate-500">{r.name}</figcaption>
              </figure>
            );
          })}
        </div>
        <button type="button" onClick={() => setWriting(!writing)} className={plain + " mt-8"}>Write a Review</button>
        {writing && (
          <form onSubmit={addReview} className="mx-auto mt-5 grid max-w-md gap-3">
            <input name="name" required placeholder="Your name" className={field} />
            <select name="rating" aria-label="Rating" className={field}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n + " stars"}</option>)}</select>
            <textarea name="text" required placeholder="Your review" className={field} />
            <button type="submit" className={primary}>Save Review</button>
            <p className="text-xs text-slate-500">Saved in this browser only.</p>
          </form>
        )}
      </section>

      <div className="overflow-hidden border-t border-slate-100 py-10">
        <div className={"flex items-baseline justify-center gap-10 whitespace-nowrap text-2xl text-slate-300 transition-transform duration-[4000ms] ease-in-out motion-reduce:transform-none " + (glide ? "translate-x-8" : "-translate-x-8")}>
          <span className="font-serif italic">Nexora Global</span>
          <span className="font-black tracking-widest">NEXORA GLOBAL</span>
          <span className="font-mono">nexora global</span>
          <span className="font-thin uppercase tracking-[0.4em]">Nexora Global</span>
          <span className="font-serif font-bold uppercase">Nexora Global</span>
        </div>
      </div>

      <footer className="bg-slate-950 px-6 py-12 text-sm text-slate-400">
        <div className="mx-auto max-w-[1536px] space-y-4">
          <p>Shipping to USA, Canada, UK, Australia, Germany &amp; France</p>
          <p>Couriers: USPS, UPS, Royal Mail, Canada Post, Australia Post &amp; DHL</p>
          <div className="flex flex-wrap gap-5 text-white">
            {Object.keys(POLICIES).map((k) => <button key={k} type="button" onClick={() => openPanel(k)}>{k}</button>)}
          </div>
          <p><a href={"mailto:" + SUPPORT_EMAIL} className="break-all underline">{SUPPORT_EMAIL}</a></p>
          <p>© 2026 NEXORA GLOBAL</p>
        </div>
      </footer>

      {view && modal(view.title, (
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            {view.Video && <video key={view.Video} src={view.Video} controls autoPlay muted loop playsInline className="mb-3 w-full rounded-2xl" />}
            {picture(media, view.title, "aspect-square w-full rounded-2xl object-contain")}
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images(view).map((src) => <button key={src} type="button" aria-label="Show photo" onClick={() => setMedia(src)} className={"shrink-0 rounded-xl border-2 " + (media === src ? "border-[#059669]" : "border-transparent")}>{picture(src, "", "h-14 w-14 rounded-lg object-cover")}</button>)}
            </div>
          </div>
          <div className="space-y-5">
            {priceTag(view)}
            <p className="whitespace-pre-line text-sm text-slate-500">{view.description || "Description coming soon."}</p>
            <div className="flex flex-wrap gap-2">
              {BUNDLES.map((label, i) => <button key={label} type="button" aria-pressed={bundle === i + 1} onClick={() => setBundle(i + 1)} className={plain + (bundle === i + 1 ? " !border-[#059669] !bg-emerald-50" : "")}>{label}</button>)}
            </div>
            <p className="font-bold">{"Total: " + money(lineTotal({ p: view, qty: bundle }))}</p>
            <p className="text-sm text-slate-500">📦 8–14 Business Days Tracked via USPS, Royal Mail, Canada Post, AusPost &amp; DHL</p>
            <p className="text-xs font-semibold text-slate-500">256-Bit SSL • 12h Cancel • 7d Return</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => buy(view, bundle)} className={primary}>Buy Now</button>
              <button type="button" onClick={() => { add(view, bundle); openPanel("cart"); }} className={plain}>Add to Cart</button>
            </div>
          </div>
        </div>
      ), true)}

      {panel === "cart" && modal("Your Cart", (
        <div className="space-y-4">
          {!cart.length && <p className="text-slate-500">Your cart is empty.</p>}
          {cart.map((l) => (
            <div key={l.p.title} className="flex items-center gap-3 text-sm">
              {picture(images(l.p)[0], "", "h-14 w-14 rounded-xl object-cover")}
              <p className="flex-1">{l.p.title + " • " + money(lineTotal(l))}</p>
              <button type="button" aria-label="Decrease quantity" onClick={() => changeQty(l.p.title, -1)} className="px-2 text-xl">−</button>
              <span>{l.qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => changeQty(l.p.title, 1)} className="px-2 text-xl">+</button>
            </div>
          ))}
          <p className="font-bold">{"Total: " + money(total)}</p>
          <button type="button" disabled={!cart.length} onClick={() => openPanel("checkout")} className={primary + " w-full"}>Checkout</button>
        </div>
      ))}

      {panel === "checkout" && modal("Checkout", (
        <form onSubmit={placeOrder} className="grid gap-3">
          <p className="text-sm font-semibold">{lines.map((l) => l.p.title + " x" + l.qty).join(", ") + " • " + money(total)}</p>
          <input name="name" required placeholder="Full name" className={field} />
          <input name="email" type="email" required placeholder="Enter your email address" defaultValue={savedEmail} className={field} />
          <input name="phone" type="tel" required placeholder="Phone" className={field} />
          <select aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
            {SUPPORTED_COUNTRIES.concat("Other Country").map((c) => <option key={c}>{c}</option>)}
          </select>
          {region ? <p className="text-sm text-slate-500">{region.courier + " • " + region.days + " • Estimated " + arrival}</p> : <p role="alert" className="text-sm font-semibold text-[#DC2626]">We cannot ship to this country yet. We currently ship to the USA, Canada, UK, Australia, Germany and France.</p>}
          <textarea name="address" required rows={3} placeholder="Shipping address" className={field} />
          <button type="submit" disabled={!region || busy || !lines.length} className={primary}>{busy ? "Sending order" : "Continue to Secure Payment"}</button>
          <p className="text-center text-xs text-slate-400">Payment on Gumroad. Check the amount before you pay.</p>
          {notice && <p role="alert" className="text-[#DC2626]">{notice}</p>}
        </form>
      ))}

      {(panel === "track" || panel === "orders") && modal(panel === "track" ? "Track Order" : "My Orders", (
        <div>
          <form onSubmit={search} className="flex gap-2">
            <input name="term" required placeholder="Order ID or email address" className={field} />
            <button type="submit" disabled={busy} className={primary}>Search</button>
          </form>
          {timeline(found || trackedOrders, true)}
          {notice && <p role="status" className="mt-3 text-sm text-[#059669]">{notice}</p>}
        </div>
      ))}

      {POLICIES[panel] && modal(panel, (
        <div className="space-y-4 text-sm">
          <p>{POLICIES[panel]}</p>
          <p><a href={"mailto:" + SUPPORT_EMAIL} className="break-all text-[#059669] underline">{SUPPORT_EMAIL}</a></p>
        </div>
      ))}

      {chatOpen && (
        <div className="fixed bottom-24 right-4 z-40 flex h-96 max-h-[60vh] w-80 max-w-[calc(100vw-2rem)] flex-col rounded-3xl border border-slate-200 bg-white p-4 text-sm shadow-2xl">
          <p className="mb-3 font-bold">24/7 Live AI Concierge</p>
          <div aria-live="polite" className="flex-1 space-y-2 overflow-y-auto">
            <p className="w-fit rounded-2xl bg-slate-100 px-3 py-2">Hello, how can I help you today?</p>
            {messages.map((m, i) => <p key={i} className={"w-fit max-w-[85%] rounded-2xl px-3 py-2 " + (m.me ? "ml-auto bg-[#059669] text-white" : "bg-slate-100")}>{m.text}</p>)}
            {sending && <p className="animate-pulse">Typing…</p>}
          </div>
          <form onSubmit={sendChat} className="mt-3 flex gap-2">
            <input aria-label="Message" placeholder="Type a message" value={chatText} onChange={(e) => setChatText(e.target.value)} className={field} />
            <button type="submit" disabled={sending} className={primary}>Send</button>
          </form>
        </div>
      )}
      <button type="button" aria-label="Toggle chat" onClick={() => setChatOpen((v) => !v)} className="fixed bottom-4 right-4 z-40 h-14 w-14 rounded-full bg-slate-950 text-xl text-white shadow-xl">{chatOpen ? "✕" : "💬"}</button>
    </main>
  );
}
