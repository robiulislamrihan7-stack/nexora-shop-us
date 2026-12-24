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
  const DELIVERY = "Priority Tracked Delivery via USPS, UPS, FedEx & DHL Express (5–9 Business Days to USA, UK, Canada, Australia, UAE & Select EU Countries)";
  const SALE_END = Date.parse("2026-12-31T23:59:59Z");
  const SUPPORTED_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Netherlands", "Sweden", "Switzerland", "United Arab Emirates"];
  // Add only genuine reviews from real buyers: { name, rating, text }
  const CUSTOMER_REVIEWS: any[] = [];
  const TIPS = ["Cancel within 12 hours of ordering.", "Tracked delivery in 5–9 days to supported countries.", "Returns accepted for 7 days."];
  const POLICIES: any = {
    "Shipping & Delivery": DELIVERY + ". Customs can add time.",
    "12-Hour Cancel Policy": "Request cancellation from Account within 12 hours of ordering. Our team confirms each request.",
    "7-Day Return Policy": "After the 12-hour window, request a return or refund from Account within 7 days of ordering.",
    "Privacy & Security": "Your name, email, phone and address are used to fulfil and support your order. Order data goes to our Google Apps Script service, payment is handled by Gumroad, and a copy is kept in this browser.",
    "Contact & Support": "Email our support team or chat with the 24/7 Live AI Concierge.",
  };

  const [nowMs, setNowMs] = useState<number>(0);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [cart, setCart] = useState<any[]>([]);
  const [direct, setDirect] = useState<any>(null);
  const [panel, setPanel] = useState<string>("");
  const [view, setView] = useState<any>(null);
  const [media, setMedia] = useState<string>("");
  const [tab, setTab] = useState<string>("Overview");
  const [country, setCountry] = useState<string>("United States");
  const [user, setUser] = useState<string>("");
  const [orders, setOrders] = useState<any[]>([]);
  const [tracked, setTracked] = useState<any>(null);
  const [busy, setBusy] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>("");
  const [tip, setTip] = useState<number>(-1);
  const [tipsOff, setTipsOff] = useState<boolean>(false);
  const [myReviews, setMyReviews] = useState<any[]>([]);
  const [slide, setSlide] = useState<number>(0);
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatText, setChatText] = useState<string>("");
  const [sending, setSending] = useState<boolean>(false);
  const [messages, setMessages] = useState<any[]>([{ me: false, text: "Hello, how can I help you today?" }]);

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
  const closed = (s: string) => /cancel|return/i.test(s);

  const normalize = (o: any, email: string) => ({
    id: String(o.id || o.orderId || o["Order ID"] || ""),
    email: email,
    name: o.name || o.Name || "",
    phone: o.phone || o.Phone || "",
    product: o.product || o["Product Name"] || "",
    price: String(o.price || o["Selling Price"] || "0.00"),
    date: o.date || o.orderDate || o.Date || "",
    status: String(o.status || o.Status || "Pending"),
    tracking: String(o.tracking || o["Tracking Number"] || "Pending"),
  });

  const fetchOrders = async (email: string) => {
    const local: any[] = read("nexora_orders", []).filter((o: any) => o.email === email);
    const map: any = {};
    local.forEach((o) => (map[o.id] = o));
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
    return Object.values(map) as any[];
  };

  useEffect(() => {
    const first = setTimeout(() => {
      setNowMs(Date.now());
      setMyReviews(read("nexora_reviews", []));
      const saved = read("nexora_session", "");
      if (saved) {
        setUser(saved);
        fetchOrders(saved).then(setOrders);
      }
    }, 0);
    const clockTimer = setInterval(() => setNowMs(Date.now()), 1000);
    const slideTimer = setInterval(() => setSlide((s) => s + 1), 5000);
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
      clearInterval(clockTimer);
      clearInterval(slideTimer);
    };
  }, []);

  useEffect(() => {
    if (tipsOff) return;
    let i = 0;
    let hide: any;
    const timer = setInterval(() => {
      setTip(i++ % TIPS.length);
      hide = setTimeout(() => setTip(-1), 5000);
    }, 14000);
    return () => {
      clearInterval(timer);
      clearTimeout(hide);
    };
  }, [tipsOff]);

  const left = nowMs ? Math.max(0, Math.floor((SALE_END - nowMs) / 1000)) : -1;
  const pad = (n: number) => String(n).padStart(2, "0");
  const clock = left < 0 ? "--:--:--" : pad(Math.floor(left / 3600)) + ":" + pad(Math.floor(left / 60) % 60) + ":" + pad(left % 60);
  const shown = products.filter((p) => (p.title + " " + (p.description || "")).toLowerCase().includes(query.toLowerCase()));
  const lines: any[] = direct ? [direct] : cart;
  const total = lines.reduce((s, l) => s + num(l.p.price) * l.qty, 0);
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const supported = SUPPORTED_COUNTRIES.includes(country);
  const reviews = myReviews.concat(CUSTOMER_REVIEWS);
  const visible = reviews.slice(0, 3).map((_, i) => reviews[(slide + i) % reviews.length]);
  const gallery: string[] = view ? [view.Image].concat(String(view.Images || "").split(",")).map((s: string) => String(s || "").trim()).filter((s: string, i: number, a: string[]) => s && a.indexOf(s) === i) : [];
  const hero = products[0];

  const btn = "relative overflow-hidden rounded-full bg-[#059669] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40";
  const ghost = "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:border-[#059669] disabled:opacity-40";
  const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#059669]";
  const card = "rounded-3xl border border-slate-200 bg-white p-4";
  const shimmer = <span className="animate-shimmerSweep pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />;

  const open = (name: string) => {
    setView(null);
    setNotice("");
    setPanel(name);
  };
  const close = () => {
    setPanel("");
    setView(null);
    setDirect(null);
    setNotice("");
  };
  const quickView = (p: any) => {
    setView(p);
    setMedia(p.Image);
    setTab("Overview");
  };
  const add = (p: any) => setCart((c) => (c.some((l) => l.p.title === p.title) ? c.map((l) => (l.p.title === p.title ? { p: l.p, qty: l.qty + 1 } : l)) : c.concat({ p: p, qty: 1 })));
  const qty = (title: string, d: number) => setCart((c) => c.map((l) => (l.p.title === title ? { p: l.p, qty: l.qty + d } : l)).filter((l) => l.qty > 0));
  const buy = (p: any) => {
    setDirect({ p: p, qty: 1 });
    open("checkout");
  };

  const placeOrder = async (e: any) => {
    e.preventDefault();
    if (!supported || !lines.length || busy) return;
    setBusy(true);
    const f: any = Object.fromEntries(new FormData(e.currentTarget));
    const order = {
      orderId: "NX-" + Math.floor(100000 + Math.random() * 900000),
      orderDate: new Date().toISOString(),
      name: f.name,
      email: String(f.email).trim().toLowerCase(),
      phone: f.phone,
      country: country,
      address: f.address,
      product: lines.map((l) => l.p.title + " x" + l.qty).join(", "),
      price: total.toFixed(2),
    };
    try {
      await fetch(ORDER_API_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify(order) });
      write("nexora_orders", [normalize(order, order.email)].concat(read("nexora_orders", [])));
      window.location.href = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(order.email) + "&price=" + encodeURIComponent(order.price);
    } catch {
      setNotice("Order not sent. Check your connection and try again.");
    }
    setBusy(false);
  };

  const orderAction = async (o: any, isCancel: boolean) => {
    const elapsed = Date.now() - new Date(o.date).getTime();
    const ok = isCancel ? elapsed >= 0 && elapsed <= 12 * 3600 * 1000 : elapsed <= 7 * 86400 * 1000;
    if (!ok) return setNotice("The time window for this request has closed.");
    const reason = window.prompt(isCancel ? "Why are you cancelling?" : "Why are you returning this order?");
    if (!reason || !reason.trim()) return;
    const body: any = { orderId: o.id, orderDate: o.date, name: o.name, email: o.email, phone: o.phone, product: o.product, price: o.price, reason: reason.trim() };
    if (!isCancel) body.type = "Return & Refund";
    try {
      await fetch(isCancel ? CANCEL_API_URL : RETURN_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body) });
      const status = isCancel ? "Cancellation Requested" : "Return Requested";
      const next = orders.map((x) => (x.id === o.id ? Object.assign({}, x, { status: status }) : x));
      setOrders(next);
      write("nexora_orders", next.concat(read("nexora_orders", []).filter((x: any) => x.email !== o.email)));
      setNotice(status + " for " + o.id + ". Our team will confirm it.");
    } catch {
      setNotice("Request not sent. Please try again.");
    }
  };

  const authenticate = async (form: any, signup: boolean) => {
    if (!form.reportValidity()) return;
    const f: any = Object.fromEntries(new FormData(form));
    const email = String(f.email).trim().toLowerCase();
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email + ":" + f.password));
    const digest = Array.from(new Uint8Array(bytes)).join("-");
    const users = read("nexora_users", {});
    if (signup && users[email]) return setNotice("That account already exists. Log in instead.");
    if (!signup && users[email] !== digest) return setNotice("No account on this device matches those details.");
    users[email] = digest;
    write("nexora_users", users);
    write("nexora_session", email);
    setUser(email);
    setNotice("");
    setOrders(await fetchOrders(email));
  };

  const track = async (e: any) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim().toLowerCase();
    setBusy(true);
    setTracked(await fetchOrders(email));
    setBusy(false);
  };

  const addReview = (e: any) => {
    e.preventDefault();
    const f: any = Object.fromEntries(new FormData(e.currentTarget));
    const next = [{ name: f.name, rating: Number(f.rating), text: f.text }].concat(myReviews);
    setMyReviews(next);
    write("nexora_reviews", next);
    setSlide(0);
    e.currentTarget.reset();
  };

  const sendChat = async (e: any) => {
    e.preventDefault();
    const text = chatText.trim();
    if (!text || sending) return;
    setMessages((m) => m.concat({ me: true, text: text }));
    setChatText("");
    setSending(true);
    let reply = "Support is unreachable right now. Please try again.";
    try {
      const res = await fetch(WEB_SUPPORT_API_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ email: user || "Website Visitor", message: text }) });
      const data = await res.json();
      if (data.reply) reply = String(data.reply);
    } catch {}
    setMessages((m) => m.concat({ me: false, text: reply }));
    setSending(false);
  };

  const priceTag = (p: any) => (
    <p className="flex items-baseline gap-2">
      <b className="text-2xl text-[#0F172A]">{money(num(p.price))}</b>
      <s className="text-sm text-slate-400">{"$" + (num(p.price) * 2).toFixed(2)}</s>
    </p>
  );

  const modal = (title: string, onClose: () => void, body: React.ReactNode, side?: boolean) => (
    <div className={"fixed inset-0 z-50 flex bg-slate-950/60 " + (side ? "justify-end" : "items-center justify-center p-3")} onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className={"w-full overflow-y-auto bg-white p-5 " + (side ? "h-full max-w-md" : "max-h-[92vh] max-w-2xl rounded-3xl")}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">{title}</h2>
          <button type="button" onClick={onClose} className={ghost}>Close</button>
        </div>
        {body}
      </div>
    </div>
  );

  const supportInfo = (
    <div className="space-y-2 text-sm">
      <p><b>Global Delivery Partners &amp; Dispatch: </b>{DELIVERY}</p>
      <p><b>Official Customer Support Email: </b><a href={"mailto:" + SUPPORT_EMAIL} className="break-all font-bold text-[#059669] underline">{SUPPORT_EMAIL}</a></p>
      <button type="button" onClick={() => { close(); setChatOpen(true); }} className={ghost}>24/7 Live AI Concierge</button>
    </div>
  );

  const orderList = (list: any[], actions: boolean) => (
    <div className="mt-4 space-y-3">
      {!list.length && <p>No orders found.</p>}
      {list.map((o) => {
        const elapsed = nowMs - new Date(o.date).getTime();
        const active = actions && nowMs > 0 && !closed(o.status);
        return (
          <div key={o.id} className={card + " text-sm"}>
            <b>{o.id + " · " + o.product}</b>
            <p>{money(num(o.price)) + " · " + String(o.date).slice(0, 10)}</p>
            <p className="text-[#059669]">{"Status: " + o.status + " · Tracking: " + o.tracking}</p>
            {active && elapsed >= 0 && elapsed <= 12 * 3600 * 1000 && <button type="button" onClick={() => orderAction(o, true)} className={ghost + " mt-2"}>Cancel Order (12h)</button>}
            {active && elapsed > 12 * 3600 * 1000 && elapsed <= 7 * 86400 * 1000 && <button type="button" onClick={() => orderAction(o, false)} className={ghost + " mt-2"}>Return / Refund (7d)</button>}
          </div>
        );
      })}
    </div>
  );

  const trust = "⚡ 50% OFF FLASH SALE • ✈️ 5–9 DAY TRACKED SHIPPING • 🛡️ 12-HOUR INSTANT CANCEL • 🔄 7-DAY HASSLE-FREE RETURN • 🔒 256-BIT ENCRYPTED CHECKOUT • ";

  return (
    <main className="min-h-screen bg-[#FFFFFF] pb-28 text-[#0F172A]">
      <style dangerouslySetInnerHTML={{ __html: "@keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } } @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } @keyframes marqueeScroll { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } .animate-floatSlow { animation: floatSlow 4s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.5s infinite; } .animate-marquee { display: flex; width: max-content; animation: marqueeScroll 22s linear infinite; } @media (prefers-reduced-motion: reduce) { .animate-floatSlow, .animate-shimmerSweep, .animate-marquee { animation: none; } }" }} />
      <div className="sticky top-0 z-40">
        <p className="bg-slate-950 px-3 py-2 text-center text-xs font-bold text-white">
          {left === 0 ? "This flash sale has ended" : "⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING • " + clock}
        </p>
        <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-xl">
          <b className="text-lg font-black">◆ NEXORA<span className="hidden text-[#059669] sm:inline"> GLOBAL</span></b>
          <input aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} className={field + " order-last md:order-none md:mx-auto md:max-w-sm"} />
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => open("track")} className={ghost}>Track Order</button>
            <button type="button" onClick={() => open("account")} className={ghost}>Account</button>
            <button type="button" onClick={() => open("cart")} className={ghost}>Cart <span key={count} className="rounded-full bg-[#059669] px-2 text-white">{count}</span></button>
          </div>
        </header>
      </div>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <p className="mb-4 flex items-center gap-2 text-xs font-bold"><span className="h-2 w-2 animate-ping rounded-full bg-[#059669]" />OFFICIAL FLAGSHIP STORE</p>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">Viral Smart Tech That Upgrades Your Everyday Life.</h1>
          <p className="my-5 text-slate-600">Tracked shipping, 12-hour cancel and 7-day returns.</p>
          <a href="#drops" className={btn + " inline-block"}>{shimmer}Claim 50% OFF Flash Drops</a>
        </div>
        <div className="animate-floatSlow rounded-3xl border border-slate-200 bg-[#F8FAFC] p-4 shadow-2xl">
          {hero ? (
            <>
              <span className="mb-3 inline-block rounded-full bg-[#DC2626] px-3 py-1 text-xs font-bold text-white">🔥 Featured Drop</span>
              {hero.Video ? <video src={hero.Video} poster={hero.Image} autoPlay muted loop playsInline className="aspect-square w-full rounded-2xl object-cover" /> : <img src={hero.Image} alt={hero.title} className="aspect-square w-full rounded-2xl object-cover" />}
              <h2 className="mt-3 font-bold">{hero.title}</h2>
              {priceTag(hero)}
              <button type="button" onClick={() => quickView(hero)} className={btn + " mt-3 w-full"}>Watch Demo &amp; Buy</button>
            </>
          ) : (
            <div className="flex aspect-square items-center justify-center text-slate-500">{loading ? "Loading featured drop" : "New drops coming soon"}</div>
          )}
        </div>
      </section>

      <div className="overflow-hidden border-y border-slate-200 bg-[#F8FAFC] py-3 text-sm font-bold">
        <div className="animate-marquee whitespace-nowrap"><span>{trust + trust}</span><span aria-hidden="true">{trust + trust}</span></div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <section id="drops" className="scroll-mt-36 py-14">
          <h2 className="mb-6 text-3xl font-black">Trending Viral Drops</h2>
          {loadError && <p>Products could not load. Refresh to try again.</p>}
          {!loading && !loadError && !shown.length && <p>No products match your search.</p>}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {loading && [1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse rounded-3xl bg-slate-100" />)}
            {shown.map((p, i) => (
              <article key={p.title + i} className={card + " group flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"}>
                <div className="relative overflow-hidden rounded-2xl">
                  <img src={p.Image} alt={p.title} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-black">SAVE 50%</span>
                  {p.Video && <button type="button" onClick={() => quickView(p)} className="absolute bottom-3 left-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">▶ Watch Video</button>}
                </div>
                <button type="button" onClick={() => quickView(p)} className="mt-3 text-left font-bold">{p.title}</button>
                {priceTag(p)}
                {num(p.stock) > 0 && num(p.stock) <= 10 && <p className="text-xs font-bold text-[#DC2626]">{"🔥 Low Stock: Only " + num(p.stock) + " units left"}</p>}
                <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
                  <button type="button" onClick={() => add(p)} className={ghost}>Add to Cart</button>
                  <button type="button" onClick={() => buy(p)} className={btn}>{shimmer}Buy Now — 50% OFF</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="py-8">
          <h2 className="mb-4 text-2xl font-black">Customer Reviews</h2>
          {!reviews.length && <p className="mb-4 text-slate-500">No reviews yet.</p>}
          <div className="grid gap-4 md:grid-cols-3">
            {visible.map((r, i) => (
              <figure key={i} className={card}>
                <p className="text-[#F59E0B]">{"★".repeat(r.rating)}</p>
                <blockquote>{r.text}</blockquote>
                <figcaption className="mt-2 text-sm text-slate-500">{r.name}</figcaption>
              </figure>
            ))}
          </div>
          <form onSubmit={addReview} className="mt-5 grid max-w-xl gap-2">
            <b>Write a Review</b>
            <input name="name" required placeholder="Your name" className={field} />
            <select name="rating" aria-label="Rating" className={field}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n + " stars"}</option>)}</select>
            <textarea name="text" required placeholder="Your review" className={field} />
            <button type="submit" className={ghost}>Save Review</button>
            <p className="text-xs text-slate-500">Saved in this browser only.</p>
          </form>
        </section>

        <footer className="mt-10 border-t border-slate-200 py-8 text-sm">
          <div className="mb-4 flex flex-wrap gap-2">
            {Object.keys(POLICIES).map((k) => <button key={k} type="button" onClick={() => open(k)} className={ghost}>{k}</button>)}
          </div>
          {supportInfo}
          <p className="mt-4">© 2026 NEXORA GLOBAL</p>
        </footer>
      </div>

      {view && modal(view.title, close, (
        <div>
          {view.Video && <video key={view.Video} src={view.Video} controls autoPlay muted loop playsInline className="mb-3 max-h-80 w-full rounded-2xl" />}
          <img src={media || view.Image} alt={view.title} className="max-h-72 w-full rounded-2xl object-contain" />
          <div className="my-3 flex gap-2 overflow-x-auto">
            {gallery.map((src) => (
              <button key={src} type="button" aria-label="Show photo" onClick={() => setMedia(src)} className={"shrink-0 rounded-xl border-2 " + (media === src ? "border-[#059669]" : "border-slate-200")}>
                <img src={src} alt="" className="h-16 w-16 rounded-lg object-cover" />
              </button>
            ))}
          </div>
          {priceTag(view)}
          <p className="my-3 rounded-xl bg-amber-50 p-3 text-sm font-bold">🎁 Every order ships with free insured tracking.</p>
          <div className="mb-3 flex flex-wrap gap-2">
            {["Overview", "Protection & Shipping", "Reviews"].map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={ghost + (tab === t ? " !border-[#059669]" : "")}>{t}</button>)}
          </div>
          <p className="mb-4 whitespace-pre-line text-sm">
            {tab === "Overview" && (view.description || "Description coming soon.")}
            {tab === "Protection & Shipping" && POLICIES["Shipping & Delivery"] + " " + POLICIES["7-Day Return Policy"]}
            {tab === "Reviews" && "See Customer Reviews on the main page."}
          </p>
          <button type="button" onClick={() => buy(view)} className={btn + " w-full"}>{shimmer}Buy Now — 50% OFF</button>
        </div>
      ))}

      {panel === "cart" && modal("Your Cart", close, (
        <div>
          <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-bold text-[#059669]">🎉 FREE Insured Tracked Shipping + 50% OFF Applied!</p>
          {!cart.length && <p>Your cart is empty. Add a product to get started.</p>}
          {cart.map((l) => (
            <div key={l.p.title} className="mb-3 flex items-center gap-2 text-sm">
              <img src={l.p.Image} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <p className="flex-1">{l.p.title + " · " + money(num(l.p.price) * l.qty)}</p>
              <button type="button" aria-label="Decrease quantity" onClick={() => qty(l.p.title, -1)} className={ghost}>−</button>
              <b>{l.qty}</b>
              <button type="button" aria-label="Increase quantity" onClick={() => qty(l.p.title, 1)} className={ghost}>+</button>
            </div>
          ))}
          <p className="my-4 font-bold">{"Total: " + money(total) + " · You save " + money(total)}</p>
          <button type="button" disabled={!cart.length} onClick={() => open("checkout")} className={btn + " w-full"}>Proceed to Express Checkout</button>
        </div>
      ), true)}

      {panel === "checkout" && modal("Express Checkout", close, (
        <form onSubmit={placeOrder} className="grid gap-3">
          <p className="text-sm font-bold text-[#DC2626]">{left > 0 ? "⏳ 50% OFF flash sale ends in " + clock : "Check the current price before paying."}</p>
          <p>{lines.map((l) => l.p.title + " x" + l.qty).join(", ") + " — " + money(total)}</p>
          <input name="name" required placeholder="Full name" className={field} />
          <input name="email" type="email" required placeholder="Enter your email address" defaultValue={user} className={field} />
          <input name="phone" type="tel" required placeholder="Phone" className={field} />
          <select aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
            {SUPPORTED_COUNTRIES.concat("Other Country").map((c) => <option key={c}>{c}</option>)}
          </select>
          {!supported && <p role="alert" className="text-sm font-bold text-[#DC2626]">⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE &amp; Select EU Countries.</p>}
          <textarea name="address" required rows={3} placeholder="Shipping address" className={field} />
          <button type="submit" disabled={!supported || busy || !lines.length} className={btn}>{busy ? "Sending order" : "Continue to Secure Payment"}</button>
          <p className="text-center text-xs text-slate-500">256-Bit SSL • Visa • Mastercard • Apple Pay • PayPal</p>
          {notice && <p role="alert" className="text-[#DC2626]">{notice}</p>}
        </form>
      ))}

      {panel === "track" && modal("Track Order", close, (
        <div>
          <form onSubmit={track} className="flex gap-2">
            <input name="email" type="email" required placeholder="Enter your email address" defaultValue={user} className={field} />
            <button type="submit" disabled={busy} className={btn}>{busy ? "Checking" : "Track"}</button>
          </form>
          {tracked && orderList(tracked, false)}
        </div>
      ))}

      {panel === "account" && modal("Account", close, (
        <div>
          {user ? (
            <div>
              <p className="mb-2 text-sm">{user}</p>
              <button type="button" onClick={() => { write("nexora_session", ""); setUser(""); setOrders([]); setNotice(""); }} className={ghost}>Log out</button>
              {orderList(orders, true)}
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); authenticate(e.currentTarget, false); }} className="grid gap-3">
              <input name="email" type="email" required placeholder="Enter your email address" className={field} />
              <input name="password" type="password" required minLength={8} placeholder="Password (8+ characters)" className={field} />
              <button type="submit" className={btn}>Log in</button>
              <button type="button" onClick={(e) => authenticate(e.currentTarget.form, true)} className={ghost}>Sign up</button>
            </form>
          )}
          {notice && <p role="status" className="mt-3 text-[#059669]">{notice}</p>}
        </div>
      ))}

      {POLICIES[panel] && modal(panel, close, (
        <div className="space-y-4">
          <p>{POLICIES[panel]}</p>
          {(panel === "Shipping & Delivery" || panel === "Contact & Support") && supportInfo}
        </div>
      ))}

      {tip >= 0 && !tipsOff && !chatOpen && (
        <div className="fixed bottom-4 left-4 z-30 flex max-w-[65vw] items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-xs shadow-xl">
          <span>{TIPS[tip]}</span>
          <button type="button" aria-label="Dismiss" onClick={() => setTipsOff(true)} className="text-lg">×</button>
        </div>
      )}

      {chatOpen && (
        <div className="fixed bottom-24 right-4 z-40 flex h-96 max-h-[60vh] w-80 max-w-[calc(100vw-2rem)] flex-col rounded-3xl border border-slate-200 bg-white p-3 text-sm shadow-2xl">
          <b className="mb-2">24/7 Live AI Concierge</b>
          <div aria-live="polite" className="flex-1 space-y-2 overflow-y-auto">
            {messages.map((m, i) => <p key={i} className={"w-fit max-w-[85%] rounded-2xl px-3 py-2 " + (m.me ? "ml-auto bg-[#059669] text-white" : "bg-slate-100")}>{m.text}</p>)}
            {sending && <p className="animate-pulse">Typing…</p>}
          </div>
          <form onSubmit={sendChat} className="mt-2 flex gap-2">
            <input aria-label="Message" placeholder="Type a message" value={chatText} onChange={(e) => setChatText(e.target.value)} className={field} />
            <button type="submit" disabled={sending} className={btn}>Send</button>
          </form>
        </div>
      )}
      <button type="button" aria-label="Toggle chat" onClick={() => setChatOpen((v) => !v)} className="fixed bottom-4 right-4 z-40 h-14 w-14 rounded-full bg-[#059669] text-2xl text-white shadow-2xl">{chatOpen ? "✕" : "💬"}</button>
    </main>
  );
}
