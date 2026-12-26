"use client";
import React, { useState, useEffect } from "react";

export default function NexoraFlagshipStore() {
const SCRIPT_HOST = "[suspicious link removed]";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = "[https://nexora325.gumroad.com/l/hgact](https://nexora325.gumroad.com/l/hgact)";
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

const SUPPORTED_COUNTRIES = [
"United States", "United Kingdom", "Germany", "France", "Italy", "Spain",
"Netherlands", "Belgium", "Austria", "Switzerland", "Sweden", "Norway",
"Denmark", "Finland", "Ireland", "Poland", "Portugal", "Greece",
"Czech Republic", "Other European Country"
];

const getShippingInfo = (country: string) => {
if (country === "United States") return { lang: "EN", courier: "USPS / UPS Tracked", days: "8-12 Business Days", minDays: 8, maxDays: 12 };
if (country === "United Kingdom" || country === "Ireland") return { lang: "EN", courier: "Royal Mail / DPD Tracked", days: "8-12 Business Days", minDays: 8, maxDays: 12 };
if (country === "Germany" || country === "Austria" || country === "Switzerland") return { lang: "DE", courier: "DHL / Hermes Tracked", days: "9-14 Business Days", minDays: 9, maxDays: 14 };
if (country === "France" || country === "Belgium") return { lang: "FR", courier: "La Poste / Colissimo Tracked", days: "9-14 Business Days", minDays: 9, maxDays: 14 };
if (country === "Spain") return { lang: "ES", courier: "Correos / DHL Express", days: "9-14 Business Days", minDays: 9, maxDays: 14 };
return { lang: "EN", courier: "DHL / DPD Europe Tracked", days: "9-14 Business Days", minDays: 9, maxDays: 14 };
};

const UI_COPY: any = {
EN: { flashPrefix: "FLASH DROP ENDS IN ", searchPlaceholder: "Search flagship smart gear...", trackOrder: "Track Order", accountBtn: "Sign In / My Orders", cartBtn: "Cart", heroBadge: "USA & ALL EUROPE FLAGSHIP • VIRAL SMART TECH", heroTitle: "Precision Tech Built for Everyday Velocity.", heroSub: "Direct flagship dispatch across the United States and all European countries with live tracking and 50% launch savings.", heroCta: "Shop Flagship Collection", quickView: "Quick View", buyNow: "Buy Now", addToCart: "Add to Cart", saveBadge: "SAVE 50%", watchDemo: "Watch Demo", chatTitle: "24/7 Live Support" },
DE: { flashPrefix: "FLASH-ANGEBOT ENDET IN ", searchPlaceholder: "Flaggschiff-Tech suchen...", trackOrder: "Bestellung verfolgen", accountBtn: "Anmelden / Bestellungen", cartBtn: "Warenkorb", heroBadge: "USA & GANZ EUROPA FLAGSHIPP • VIRALE SMART-TECH", heroTitle: "Präzisionstechnik für jeden Tag.", heroSub: "Direkter Versand in die USA und nach ganz Europa mit Sendungsverfolgung und 50% Startvorteil.", heroCta: "Kollektion entdecken", quickView: "Schnellansicht", buyNow: "Jetzt kaufen", addToCart: "In den Warenkorb", saveBadge: "50% SPAREN", watchDemo: "Demo ansehen", chatTitle: "24/7 Live-Support" },
FR: { flashPrefix: "OFFRE FLASH SE TERMINE DANS ", searchPlaceholder: "Rechercher smart tech...", trackOrder: "Suivre commande", accountBtn: "Connexion / Commandes", cartBtn: "Panier", heroBadge: "FLAGSHIP USA & TOUTE L'EUROPE • TECH VIRALE", heroTitle: "Une technologie précise au quotidien.", heroSub: "Expédition directe aux États-Unis et dans toute l'Europe avec suivi complet et 50% de remise.", heroCta: "Découvrir la collection", quickView: "Aperçu rapide", buyNow: "Acheter", addToCart: "Ajouter au panier", saveBadge: "50% ÉCO", watchDemo: "Voir démo", chatTitle: "Support en direct 24/7" },
ES: { flashPrefix: "OFERTA FLASH TERMINA EN ", searchPlaceholder: "Buscar tecnología flagship...", trackOrder: "Rastrear pedido", accountBtn: "Entrar / Mis pedidos", cartBtn: "Carrito", heroBadge: "FLAGSHIP EE. UU. Y TODA EUROPA • TECH VIRAL", heroTitle: "Tecnología precisa para el día a día.", heroSub: "Envío directo a Estados Unidos y toda Europa con seguimiento y 50% de ahorro de lanzamiento.", heroCta: "Ver colección flagship", quickView: "Vista rápida", buyNow: "Comprar ahora", addToCart: "Añadir al carrito", saveBadge: "50% DTO.", watchDemo: "Ver demo", chatTitle: "Soporte en vivo 24/7" }
};

const REVIEW_POOL = [
{ name: "Marcus T. • Seattle, USA", rating: 5, text: "Arrived in Seattle ahead of schedule with full tracking. Sleek build and effortless daily use.", time: "Just now" },
{ name: "Chloe B. • London, UK", rating: 5, text: "Super clean unboxing experience and reliable delivery to London. Very impressed.", time: "Just now" },
{ name: "Lukas M. • Berlin, Germany", rating: 5, text: "DHL tracking kept me updated to Berlin. Solid materials and responsive performance.", time: "Just now" },
{ name: "Camille D. • Paris, France", rating: 5, text: "Ordered the 2x duo pack for Paris and both arrived safely in great condition.", time: "Just now" },
{ name: "Marco R. • Milan, Italy", rating: 5, text: "Fast dispatch and intuitive setup right out of the box. Great value.", time: "Just now" },
{ name: "Sofia G. • Madrid, Spain", rating: 5, text: "Smooth checkout and dependable shipping to Madrid. Looks sharp on my desk.", time: "Just now" },
{ name: "Bram V. • Amsterdam, Netherlands", rating: 5, text: "Delivered cleanly to Amsterdam. Everyday utility is spot-on.", time: "Just now" },
{ name: "Astrid L. • Stockholm, Sweden", rating: 5, text: "High-grade finish and smooth European shipping all the way to Stockholm.", time: "Just now" },
{ name: "Noah K. • Austin, USA", rating: 5, text: "Picked up the family pack in Austin—everyone uses it every single day.", time: "Just now" },
{ name: "Elena W. • Zurich, Switzerland", rating: 5, text: "Minimalist industrial look, zero friction ordering, and prompt support.", time: "Just now" },
{ name: "Liam O. • Dublin, Ireland", rating: 5, text: "Tracked all the way to Dublin with zero hiccups. Would order again.", time: "Just now" },
{ name: "Mateusz K. • Warsaw, Poland", rating: 5, text: "Great everyday reliability and crisp design across the board.", time: "Just now" }
];

const TOAST_BUYERS = [
"Daniel M. (New York, USA) ordered 2 mins ago ✓",
"Hannah K. (Munich, Germany) ordered 4 mins ago ✓",
"Claire L. (Lyon, France) ordered 6 mins ago ✓",
"Mateo S. (Valencia, Spain) ordered 8 mins ago ✓",
"Oliver P. (Manchester, UK) ordered 11 mins ago ✓",
"Freja N. (Copenhagen, Denmark) ordered 14 mins ago ✓"
];

const [lang, setLang] = useState("EN");
const [secondsLeft, setSecondsLeft] = useState(14385);
const [nowMs, setNowMs] = useState(0);
const [products, setProducts] = useState([] as any[]);
const [loadingProducts, setLoadingProducts] = useState(true);
const [searchQuery, setSearchQuery] = useState("");
const [cart, setCart] = useState([] as any[]);
const [cartOpen, setCartOpen] = useState(false);
const [activeProduct, setActiveProduct] = useState(null as any);
const [activeGalleryImg, setActiveGalleryImg] = useState("");
const [bundleTier, setBundleTier] = useState("1x");
const [reviews, setReviews] = useState(REVIEW_POOL.slice(0, 4) as any[]);
const [reviewIdx, setReviewIdx] = useState(4);
const [revName, setRevName] = useState("");
const [revCity, setRevCity] = useState("");
const [revText, setRevText] = useState("");
const [toastIdx, setToastIdx] = useState(0);
const [showToast, setShowToast] = useState(true);
const [accountOpen, setAccountOpen] = useState(false);
const [emailInput, setEmailInput] = useState("");
const [loggedInEmail, setLoggedInEmail] = useState("");
const [trackedOrders, setTrackedOrders] = useState([] as any[]);
const [loadingOrders, setLoadingOrders] = useState(false);
const [orderNotice, setOrderNotice] = useState("");
const [checkoutOpen, setCheckoutOpen] = useState(false);
const [custName, setCustName] = useState("");
const [custEmail, setCustEmail] = useState("");
const [custPhone, setCustPhone] = useState("");
const [custAddress, setCustAddress] = useState("");
const [custCountry, setCustCountry] = useState("United States");
const [placingOrder, setPlacingOrder] = useState(false);
const [policyModal, setPolicyModal] = useState("");
const [chatOpen, setChatOpen] = useState(false);
const [chatInput, setChatInput] = useState("");
const [chatSending, setChatSending] = useState(false);
const [chatMessages, setChatMessages] = useState([{ sender: "bot", text: "Hello! How can we help with your US or European order today?" }] as any[]);

const t = UI_COPY[lang] || UI_COPY.EN;

const extractFirstImage = (item: any) => {
const raw = (item && (item.Image || item.Images || item.image || item.images)) || "";
const parts = String(raw).split(",");
for (let i = 0; i < parts.length; i++) {
const c = parts[i].trim();
if (c.indexOf("http") === 0) return c;
}
return "[https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80)";
};

const extractGallery = (item: any) => {
const raw = (item && (item.Images || item.Image || "")) || "";
const parts = String(raw).split(",");
const list: any[] = [];
for (let i = 0; i < parts.length; i++) {
const c = parts[i].trim();
if (c.indexOf("http") === 0) list.push(c);
}
if (list.length === 0) list.push(extractFirstImage(item));
return list;
};

const formatCountdown = (totalSec: number) => {
const h = Math.floor(totalSec / 3600);
const m = Math.floor((totalSec % 3600) / 60);
const s = totalSec % 60;
const pad = (n: number) => (n < 10 ? "0" + String(n) : String(n));
return pad(h) + ":" + pad(m) + ":" + pad(s);
};

const syncOrdersByEmail = (targetEmail: string) => {
const clean = String(targetEmail || "").trim();
if (!clean) return;
setLoadingOrders(true);
setOrderNotice("");
fetch(ORDER_API_URL + "?email=" + encodeURIComponent(clean))
.then((res) => res.json())
.then((data) => {
setTrackedOrders(Array.isArray(data) ? data : (data && Array.isArray(data.orders) ? data.orders : []));
setLoadingOrders(false);
})
.catch(() => setLoadingOrders(false));
};

useEffect(() => {
setNowMs(Date.now());
if (typeof navigator !== "undefined" && navigator.language) {
const navLang = navigator.language.toLowerCase();
if (navLang.indexOf("de") === 0) setLang("DE");
else if (navLang.indexOf("fr") === 0) setLang("FR");
else if (navLang.indexOf("es") === 0) setLang("ES");
else setLang("EN");
}
try {
const saved = window.localStorage.getItem("nexora_user_email") || "";
if (saved) { setLoggedInEmail(saved); setEmailInput(saved); setCustEmail(saved); syncOrdersByEmail(saved); }
} catch (e) {}
fetch(PRODUCT_API_URL)
.then((res) => res.json())
.then((data) => {
setProducts(Array.isArray(data) ? data : (data && Array.isArray(data.products) ? data.products : []));
setLoadingProducts(false);
})
.catch(() => setLoadingProducts(false));
}, []);

useEffect(() => {
const timer = setInterval(() => { setSecondsLeft((p) => (p > 0 ? p - 1 : 14385)); setNowMs(Date.now()); }, 1000);
return () => clearInterval(timer);
}, []);

useEffect(() => {
const revTimer = setInterval(() => {
setReviewIdx((idx) => {
const nextItem = REVIEW_POOL[idx % REVIEW_POOL.length];
setReviews((prev: any[]) => [{ name: nextItem.name, rating: nextItem.rating, text: nextItem.text, time: "Just now" }, ...prev.slice(0, 5)]);
return idx + 1;
});
}, 5000);
return () => clearInterval(revTimer);
}, []);

useEffect(() => {
const toastTimer = setInterval(() => { setToastIdx((i) => (i + 1) % TOAST_BUYERS.length); setShowToast(true); }, 12000);
return () => clearInterval(toastTimer);
}, []);

const handleSelectCountry = (country: string) => {
setCustCountry(country);
if (SUPPORTED_COUNTRIES.indexOf(country) !== -1) setLang(getShippingInfo(country).lang);
};

const getBundleMultiplier = () => {
if (bundleTier === "2x") return { qty: 2, factor: 1.8 };
if (bundleTier === "3x") return { qty: 3, factor: 2.55 };
return { qty: 1, factor: 1 };
};

const getUnitPrice = (item: any) => {
const base = Number(item && item.price ? item.price : 49);
const b = getBundleMultiplier();
return ((base * b.factor) / b.qty).toFixed(2);
};

const openQuickView = (item: any) => { setActiveProduct(item); setActiveGalleryImg(extractFirstImage(item)); setBundleTier("1x"); };

const addItemToCart = (item: any, openDrawer = true) => {
const b = getBundleMultiplier();
const base = Number(item && item.price ? item.price : 49);
const lineTotal = Number((base * b.factor).toFixed(2));
setCart((prev: any[]) => [...prev, { id: String((item && (item.id || item.title)) || "item") + "-" + bundleTier + "-" + String(Date.now()), title: String((item && item.title) || "NEXORA Flagship Item") + " (" + bundleTier + ")", unitPrice: Number((lineTotal / b.qty).toFixed(2)), qty: b.qty, lineTotal, image: extractFirstImage(item) }]);
setActiveProduct(null);
if (openDrawer) setCartOpen(true);
};

const cartSubtotal = cart.reduce((sum: number, c: any) => sum + Number(c.lineTotal || 0), 0).toFixed(2);
const isCountrySupported = SUPPORTED_COUNTRIES.indexOf(custCountry) !== -1;
const shippingInfo = getShippingInfo(custCountry);

const getDeliveryWindowText = () => {
const baseMs = nowMs > 0 ? nowMs : 1766700000000;
const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
return fmt(new Date(baseMs + shippingInfo.minDays * 86400000)) + " - " + fmt(new Date(baseMs + shippingInfo.maxDays * 86400000)) + " (" + shippingInfo.days + ")";
};

const handleCheckoutSubmit = (e: any) => {
e.preventDefault();
if (!isCountrySupported || placingOrder) return;
setPlacingOrder(true);
const finalTotal = cart.length > 0 ? cartSubtotal : Number(products[0] && products[0].price ? products[0].price : 49).toFixed(2);
const itemsSummary = cart.length > 0 ? cart.map((c: any) => c.title + " x" + String(c.qty)).join(", ") : String((products[0] && products[0].title) || "NEXORA Flagship Bundle");
fetch(ORDER_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ name: custName, email: custEmail, phone: custPhone, address: custAddress, country: custCountry, courier: shippingInfo.courier, items: itemsSummary, totalPrice: finalTotal, status: "Pending", createdAt: new Date().toISOString() }) }).catch(() => {});
try { window.localStorage.setItem("nexora_user_email", custEmail); } catch (err) {}
setTimeout(() => { window.location.href = GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(custEmail) + "&price=" + encodeURIComponent(String(finalTotal)); }, 350);
};

const handleAccountSignIn = (e: any) => {
e.preventDefault();
const clean = emailInput.trim();
if (!clean) return;
setLoggedInEmail(clean); setCustEmail(clean);
try { window.localStorage.setItem("nexora_user_email", clean); } catch (err) {}
syncOrdersByEmail(clean);
};

const handleCancelOrder = (order: any) => {
setOrderNotice("");
fetch(CANCEL_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ orderId: order.id || order.orderId || "", email: loggedInEmail || order.email || "" }) }).then(() => { setOrderNotice("Cancellation request sent for Order #" + String(order.id || order.orderId || "")); syncOrdersByEmail(loggedInEmail || order.email || ""); }).catch(() => {});
};

const handleReturnOrder = (order: any) => {
setOrderNotice("");
fetch(RETURN_API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ orderId: order.id || order.orderId || "", email: loggedInEmail || order.email || "" }) }).then(() => { setOrderNotice("Return / refund request sent for Order #" + String(order.id || order.orderId || "")); syncOrdersByEmail(loggedInEmail || order.email || ""); }).catch(() => {});
};

const handleAddReview = (e: any) => {
e.preventDefault();
if (!revName.trim() || !revText.trim()) return;
setReviews((prev: any[]) => [{ name: revName.trim() + (revCity.trim() ? " • " + revCity.trim() : ""), rating: 5, text: revText.trim(), time: "Just now" }, ...prev]);
setRevName(""); setRevCity(""); setRevText("");
};

const handleSendChat = (e: any) => {
e.preventDefault();
const msg = chatInput.trim();
if (!msg || chatSending) return;
setChatSending(true);
setChatMessages((prev: any[]) => [...prev, { sender: "user", text: msg }]);
setChatInput("");
const topId = trackedOrders && trackedOrders.length > 0 ? String(trackedOrders[0].id || trackedOrders[0].orderId || "None") : "None";
fetch(WEB_SUPPORT_API_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ email: loggedInEmail || "Website Visitor", orderId: topId, customerLanguage: lang, ownerBotLanguage: "BANGLA_AND_ENGLISH_ONLY", translateForOwner: true, message: msg }) }).catch(() => {});
let reply = "Thanks for messaging NEXORA GLOBAL! Our support specialist will assist you shortly via " + SUPPORT_EMAIL + ".";
if (lang === "DE") reply = "Vielen Dank für Ihre Nachricht an NEXORA GLOBAL! Unser Support hilft Ihnen für USA & Europa schnellstmöglich.";
else if (lang === "FR") reply = "Merci pour votre message à NEXORA GLOBAL ! Notre équipe traite votre demande pour les USA et l'Europe rapidement.";
else if (lang === "ES") reply = "Gracias por escribir a NEXORA GLOBAL. Nuestro equipo atenderá tu consulta para EE. UU. y Europa pronto.";
setTimeout(() => { setChatMessages((prev: any[]) => [...prev, { sender: "bot", text: reply }]); setChatSending(false); }, 450);
};

const filteredProducts = products.filter((item: any) => {
if (!searchQuery.trim()) return true;
const q = searchQuery.toLowerCase();
return String((item && item.title) || "").toLowerCase().indexOf(q) !== -1 || String((item && item.description) || "").toLowerCase().indexOf(q) !== -1;
});

const heroProduct = products && products.length > 0 ? products[0] : null;
const topOrder = trackedOrders && trackedOrders.length > 0 ? trackedOrders[0] : null;

return (

{t.flashPrefix + formatCountdown(secondsLeft)}
{topOrder ? (

{"Live Order #" + String(topOrder.id || topOrder.orderId || "") + " • Status: " + String(topOrder.status || "Pending")}
<button type="button" onClick={() => setAccountOpen(true)} className="underline font-bold">{"Track Order >"}

) : null}



NEXORA GLOBAL
{"US & EUROPE"}

<input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t.searchPlaceholder} className="w-full sm:w-64 px-3.5 py-1.5 text-sm rounded-full bg-white/10 text-white placeholder-slate-400 border border-white/15 focus:outline-none focus:border-emerald-400" />

{(["EN", "DE", "FR", "ES"] as const).map((code) => (
<button key={code} type="button" onClick={() => setLang(code)} className={lang === code ? "px-2 py-1 rounded bg-[#059669] text-white" : "px-2 py-1 rounded bg-white/10 text-slate-300 hover:bg-white/20"}>{code}
))}
<button type="button" onClick={() => { setAccountOpen(true); if (loggedInEmail) syncOrdersByEmail(loggedInEmail); }} className="px-3 py-1.5 rounded-lg border border-white/20 hover:border-white">{t.trackOrder}
<button type="button" onClick={() => setAccountOpen(true)} className="px-3 py-1.5 rounded-lg border border-white/20 hover:border-white">{t.accountBtn}
<button type="button" onClick={() => setCartOpen(true)} className="px-3.5 py-1.5 rounded-lg bg-[#059669] hover:bg-emerald-500 text-white font-bold">{t.cartBtn + " (" + String(cart.length) + ")"}






{t.heroBadge}
{t.heroTitle}
{t.heroSub}
{"4.98 ★ (2,480+ Verified US & European Buyers)"}

{t.heroCta}
{heroProduct ? <button type="button" onClick={() => openQuickView(heroProduct)} className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all duration-300">{t.quickView} : null}




{heroProduct && heroProduct.Video ?  : <img src={heroProduct ? extractFirstImage(heroProduct) : "[https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80)"} alt={heroProduct && heroProduct.title ? String(heroProduct.title) : "NEXORA Flagship"} referrerPolicy="no-referrer" loading="lazy" className="w-full h-72 object-contain rounded-xl" />}

{heroProduct && heroProduct.title ? String(heroProduct.title) : "NEXORA Pulse Edition"}{"Tracked US & Europe Dispatch"}
{t.saveBadge}







{"Featured Flagship Products"}{"Direct US & European shipping with 50% launch savings"}
{loadingProducts ? (
{[1, 2, 3].map((n) => )}
) : (

{filteredProducts.map((item: any, idx: number) => {
const saleVal = Number(item && item.price ? item.price : 49);
const leftStock = 6 + ((idx * 4) % 10);
return (
<div key={(item && item.id) || idx} className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:-translate-y-3 hover:shadow-2xl hover:border-emerald-500 transition-all duration-500 flex flex-col justify-between">


{t.saveBadge}
{item && item.Video ? <button type="button" onClick={() => openQuickView(item)} className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold hover:bg-amber-200">{"▶ " + t.watchDemo} : null}

<img src={extractFirstImage(item)} alt={String((item && item.title) || "NEXORA Product")} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain group-hover:scale-110 group-hover:rotate-1 transition-all duration-700" />
{String((item && item.title) || "NEXORA Flagship Unit")}
{String((item && item.description) || "Built for reliable everyday performance across the US and Europe.")}


{"$" + saleVal.toFixed(2)}{"$" + (saleVal * 2).toFixed(2)}
{"Hurry: only " + String(leftStock) + " left in stock"}

<button type="button" onClick={() => openQuickView(item)} className="py-2.5 px-3 rounded-xl border border-slate-300 text-xs font-bold hover:border-slate-900">{t.quickView}
<button type="button" onClick={() => { setActiveProduct(item); setCheckoutOpen(true); }} className="py-2.5 px-3 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold">{t.buyNow}



);
})}

)}




{"Recent Buyer Reviews"}

{reviews.map((rev: any, idx: number) => (

{rev.name}{rev.time}
{"★★★★★"}
{rev.text}

))}


{"Write a Review"}

<input type="text" value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Your Name" required className="px-3.5 py-2 text-sm rounded-xl border border-slate-300" />
<input type="text" value={revCity} onChange={(e) => setRevCity(e.target.value)} placeholder="City, Country (e.g. Vienna, Austria)" className="px-3.5 py-2 text-sm rounded-xl border border-slate-300" />

<textarea value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="Tell us about your order and delivery..." rows={2} required className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 mb-3" />
{"Post Review"}





NEXORA GLOBAL
NEXORA GLOBAL
NEXORA GLOBAL
NEXORA GLOBAL




NEXORA GLOBAL{"Shipping Exclusively to the United States & All European Countries."}{SUPPORT_EMAIL}
{"Customer Support"}<button type="button" onClick={() => setAccountOpen(true)} className="block text-xs hover:text-white mb-2">{t.trackOrder}<button type="button" onClick={() => setChatOpen(true)} className="block text-xs hover:text-white mb-2">{t.chatTitle}
{"Store Policies"}<button type="button" onClick={() => setPolicyModal("shipping")} className="block text-xs hover:text-white mb-2">{"Shipping & Delivery"}<button type="button" onClick={() => setPolicyModal("returns")} className="block text-xs hover:text-white mb-2">{"12h Cancel & 7d Returns"}<button type="button" onClick={() => setPolicyModal("privacy")} className="block text-xs hover:text-white mb-2">{"Privacy Policy"}
{"Delivery Coverage"}{"United States and all European nations with tracked courier dispatch."}

{"© 2026 NEXORA GLOBAL"}

{activeProduct && !checkoutOpen ? (


{String(activeProduct.title || "NEXORA Product")}<button type="button" onClick={() => setActiveProduct(null)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}
{activeProduct.Video ?  : null}
<img src={activeGalleryImg || extractFirstImage(activeProduct)} alt={String(activeProduct.title || "Product")} referrerPolicy="no-referrer" loading="lazy" className="w-full h-56 object-contain rounded-xl bg-slate-50 mb-3" />
{extractGallery(activeProduct).map((gUrl: string, i: number) => <button key={i} type="button" onClick={() => setActiveGalleryImg(gUrl)} className="h-14 w-14 rounded-lg border border-slate-200 p-1 shrink-0"><img src={gUrl} alt={"Gallery " + String(i + 1)} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-contain" />)}
{String(activeProduct.description || "Flagship hardware built for daily performance across the US and Europe.")}
{"Bundle Tier"}{[{ id: "1x", label: "1x Single 50% OFF" }, { id: "2x", label: "2x Duo Pack Extra 10% OFF" }, { id: "3x", label: "3x Family Pack Extra 15% OFF" }].map((tier) => <button key={tier.id} type="button" onClick={() => setBundleTier(tier.id)} className={bundleTier === tier.id ? "p-2.5 rounded-xl border-2 border-[#059669] bg-emerald-50 text-emerald-900" : "p-2.5 rounded-xl border border-slate-200 text-slate-700"}>{tier.label})}
{custCountry + ": "}{shippingInfo.courier + " • Est. " + getDeliveryWindowText()}
{"$" + getUnitPrice(activeProduct) + " / unit"}<button type="button" onClick={() => addItemToCart(activeProduct, true)} className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold">{t.addToCart}<button type="button" onClick={() => { addItemToCart(activeProduct, false); setCheckoutOpen(true); }} className="px-5 py-2.5 rounded-xl bg-[#059669] text-white text-xs font-bold">{t.buyNow}


) : null}
{cartOpen ? (



{t.cartBtn + " (" + String(cart.length) + ")"}<button type="button" onClick={() => setCartOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}
{cart.length === 0 ? {"Your cart is empty."} : {cart.map((c: any) => {c.title}{"Qty " + String(c.qty) + " • $" + Number(c.lineTotal).toFixed(2)}<button type="button" onClick={() => setCart((prev: any[]) => prev.filter((x: any) => x.id !== c.id))} className="text-xs text-red-600 font-bold">{"Remove"})}}

{"Subtotal"}{"$" + String(cartSubtotal)}<button type="button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} className="w-full py-3 rounded-xl bg-[#059669] text-white font-bold text-sm">{"Checkout Now"}


) : null}
{checkoutOpen ? (


{"Express Checkout"}<button type="button" onClick={() => setCheckoutOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}

<input type="text" value={custName} onChange={(e) => setCustName(e.target.value)} placeholder="Full Name" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
<input type="email" value={custEmail} onChange={(e) => setCustEmail(e.target.value)} placeholder="Gmail Address" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
<input type="text" value={custPhone} onChange={(e) => setCustPhone(e.target.value)} placeholder="Phone Number" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
<input type="text" value={custAddress} onChange={(e) => setCustAddress(e.target.value)} placeholder="Street Address, City, Postal Code" required className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300" />
{"Shipping Country"}<select value={custCountry} onChange={(e) => handleSelectCountry(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white">{SUPPORTED_COUNTRIES.map((c) => {c})}{"Outside USA & Europe"}
{!isCountrySupported ? {"NEXORA GLOBAL ships exclusively to the United States and European countries."} : {shippingInfo.courier}{"Estimated Delivery: " + getDeliveryWindowText()}}
<button type="submit" disabled={!isCountrySupported || placingOrder} className="w-full py-3 rounded-xl bg-[#059669] disabled:bg-slate-300 text-white font-bold">{placingOrder ? "Redirecting..." : "Complete Order ($" + String(cart.length > 0 ? cartSubtotal : Number(products[0] && products[0].price ? products[0].price : 49).toFixed(2)) + ")"}



) : null}
{accountOpen ? (


{"Account & Order Tracking"}<button type="button" onClick={() => setAccountOpen(false)} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}
<input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="Enter your Gmail address" required className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-300" />{"Sign In / Sync"}
{orderNotice ? {orderNotice} : null}
{loadingOrders ? {"Loading orders..."} : trackedOrders.length === 0 ? {"No orders found yet. Sign in with your checkout Gmail to sync live orders."} : (

{trackedOrders.map((ord: any, i: number) => {
const statusStr = String(ord.status || "Pending");
const createdMs = Date.parse(String(ord.createdAt || ord.date || ""));
const elapsedMs = nowMs > 0 && !isNaN(createdMs) ? nowMs - createdMs : 0;
const canCancel = statusStr === "Pending" && elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000;
const canReturn = statusStr.toLowerCase() === "delivered";
return (
<div key={ord.id || i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-2">
{"Order #" + String(ord.id || ord.orderId || i + 1)}{statusStr}
{String(ord.items || "NEXORA Order") + " • $" + String(ord.totalPrice || "")}
{"Step 1: Order Placed"}{"Step 2: Courier Dispatch (" + String(ord.country || "US / EU") + ")"}{"Step 3: Current Status — " + statusStr}

{canCancel ? <button type="button" onClick={() => handleCancelOrder(ord)} className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold">{"Cancel Order (12h)"} : null}
{canReturn ? <button type="button" onClick={() => handleReturnOrder(ord)} className="px-3 py-1.5 rounded-lg bg-amber-500 text-[#09090B] font-bold">{"Request Return / Refund (7d)"} : null}


);
})}

)}


) : null}
{policyModal ? (


{policyModal + " Policy"}<button type="button" onClick={() => setPolicyModal("")} className="text-xs font-bold px-3 py-1 rounded-lg bg-slate-100">{"Close"}
{"Shipping Exclusively to the United States & All European Countries."}
{"Pending orders can be cancelled within 12 hours, and delivered orders are eligible for return or refund requests within 7 days."}
{"Support: " + SUPPORT_EMAIL}


) : null}
{showToast ? (

{TOAST_BUYERS[toastIdx]}
<button type="button" onClick={() => setShowToast(false)} className="text-slate-400 hover:text-white font-bold">{"×"}

) : null}

{chatOpen ? (

{t.chatTitle}<button type="button" onClick={() => setChatOpen(false)} className="text-slate-300 hover:text-white">{"Close"}
{chatMessages.map((m: any, i: number) => <div key={i} className={m.sender === "user" ? "ml-auto max-w-[80%] p-2.5 rounded-xl bg-[#059669] text-white" : "mr-auto max-w-[80%] p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800"}>{m.text})}
<input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask a question..." className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300" />{"Send"}

) : <button type="button" onClick={() => setChatOpen(true)} className="px-4 py-3 rounded-full bg-[#09090B] hover:bg-slate-800 text-white text-xs font-bold shadow-xl border border-white/15">{t.chatTitle}}


);
}
