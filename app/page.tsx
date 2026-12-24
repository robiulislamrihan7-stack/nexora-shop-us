Write a complete, standalone, zero-error Next.js 16 App Router client component for `app/page.tsx` using TypeScript (`TSX`) and Tailwind CSS for "NEXORA GLOBAL" (`nexora-shop-us.vercel.app`)—featuring high-converting viral YouTube Shorts flagship brand animations (floating product showcase, button light-sweep shimmer, pulsing live badges, smooth hover micro-interactions, and studio-white high-contrast luxury UI).

CRITICAL TYPESCRIPT & NEXT.JS 16 MODULE RULES (MANDATORY — ZERO ERRORS):
1. Line 1 MUST be `"use client";` (with semicolon) followed immediately on Line 2 by `import React, { useState, useEffect } from "react";` and a valid `export default function NexoraFlagshipStore()` component so TypeScript ALWAYS recognizes `app/page.tsx` as a valid ES module with zero TS2306 or TS2349 errors.
2. NEVER use template literals (`...`), `${...}` interpolation, OR multi-line single-quoted strings ANYWHERE in the file! Always concatenate strings using `+` (e.g., `String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0")`).
3. For custom CSS keyframes (`floatSlow` and `shimmerSweep`), NEVER use `<style>{' ... '}</style>`! Always use a single-line double-quoted string inside `dangerouslySetInnerHTML`:
   `<style dangerouslySetInnerHTML={{ __html: "@keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } } @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } .animate-floatSlow { animation: floatSlow 4s ease-in-out infinite; } .animate-shimmerSweep { animation: shimmerSweep 2.5s infinite; }" }} />`
4. Do NOT use the word "VIP" anywhere in the UI text—use high-trust brand terms: "OFFICIAL FLAGSHIP STORE", "50% OFF EXCLUSIVE FLASH SALE", "Account", "Track Order", "24/7 Live AI Concierge", and "Trending Viral Drops".
5. NEVER call `new Date()`, `Date.now()`, or `Math.random()` directly inside JSX or during initial render (hardcode `© 2026 NEXORA GLOBAL`, initialize `nowMs` state to `0`, and update timers/timestamps/social-proof popups ONLY inside `useEffect` or button `onClick` handlers).

EXACT API ENDPOINTS & GUMROAD URL (Define using `+` concatenation):
const SCRIPT_HOST = "https://script.google.com/macros/s/";
const PRODUCT_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDER_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54kl1prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2O2OT34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3tlUChMC_AYfKCi8GUi2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbznpbWxv28FzvR1pXkwm1_L6d2A8I2TXorvOwk8qadVdhEU2dL1KjErjob1uuOvlYjl/exec";
const GUMROAD_CHECKOUT_URL = "https://nexora325.gumroad.com/l/hgact";

Complete Flagship Design & Conversion Features:
1. Studio White Palette & Custom Animations:
  - Crisp Studio White (`#FFFFFF`) & Soft Pearl (`#F8FAFC`) canvas, Deep Carbon Slate (`#0F172A`) bold typography, Vibrant Emerald (`#059669`) primary buttons with animated light-sweep shimmer (`animate-shimmerSweep`), and Crimson/Amber (`#DC2626` / `#F59E0B`) flash-sale tags.
  - Live pulsing green dot (`animate-ping`) next to `"LIVE IN US & GLOBAL WAREHOUSES"`.
2. Sticky Top Urgency Bar + Floating Glass Header:
  - Top Bar (`bg-slate-950 text-white`): Live `useEffect` ticking countdown timer (`HH:MM:SS`) + `"⚡ 50% OFF EXCLUSIVE FLASH SALE • FREE INSURED TRACKED SHIPPING"`.
  - Sticky Header (`bg-white/90 backdrop-blur-xl border-b border-slate-200`): Geometric NEXORA GLOBAL logo, live search bar, `"Track Order"` button, `"Account"` button, and `"Cart"` button with emerald item count badge.
3. Animated Spotlight Hero + Trust Bar:
  - 2-column studio hero: Left side has `"OFFICIAL FLAGSHIP STORE"` badge, bold headline (`"Viral Smart Tech That Upgrades Your Everyday Life."`), `4.98 ★ (2,480+ Verified US & Global Buyers)`, and shimmer CTA (`"Claim 50% OFF Flash Drops"`). Right side showcases a gently levitating (`animate-floatSlow`) 3D-shadowed showcase card of the #1 product (auto-playing muted loop `<video>` if `Video` exists, otherwise crisp high-res image) with `"Watch Demo & Buy"` CTA.
  - Trust strip highlighting: `"50% OFF Flash Sale"`, `"5–9 Day Tracked Shipping"`, `"12-Hour Instant Cancel"`, `"7-Day Hassle-Free Return"`.
4. Interactive Animated Product Grid + Video Quick-View Modal:
  - Fetch products in `useEffect` from `PRODUCT_API_URL` (`title`, `price`, `Image`, `buy_link`, `Images`, `description`, `Video`).
  - Cards elevate smoothly on hover (`hover:-translate-y-2 hover:shadow-2xl transition-all duration-500`) with image zoom (`group-hover:scale-110 transition-transform duration-700`), `"SAVE 50%"` badge, `"▶ Video Demo"` pill when `Video` exists, strikethrough original price (`(Number(price) * 2).toFixed(2)`) vs. bold active price (`price`), `"Add to Cart"`, and animated shimmer `"Buy Now — 50% OFF"` button.
  - Quick-View Modal: Large interactive media stage with HTML5 `<video controls autoPlay muted loop playsInline>` when `Video` exists + clickable image gallery thumbnails (`Images` split by comma), `"16 shoppers viewing this right now"` pulsing indicator, and tabbed details (`Overview`, `Specs`, `Verified Reviews`).
5. Slide-Out Cart Drawer & Express Checkout Modal (With Supported Country Check & Gumroad Prefill):
  - Supported countries constant: `const SUPPORTED_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Netherlands", "Sweden", "Switzerland", "United Arab Emirates"];`
  - Country `<select>` dropdown includes `SUPPORTED_COUNTRIES` + `"Other Country"`. If NOT in `SUPPORTED_COUNTRIES`, immediately show a prominent red alert box: `"⚠️ Unsupported Shipping Region: NEXORA GLOBAL currently ships exclusively to USA, UK, Canada, Australia, UAE & Select EU Countries."` and disable the submit button (`disabled={true}`).
  - On valid submit (inside `onClick`), generates `orderId = "NX-" + Math.floor(100000 + Math.random() * 900000)` and `orderDate = new Date().toISOString()`, sends `POST` (`mode: "no-cors"`, `headers: { "Content-Type": "text/plain" }`, JSON `{orderId, orderDate, name, email, phone, country, address, product, price}`) to `ORDER_API_URL`, saves to `localStorage`, and redirects to `GUMROAD_CHECKOUT_URL + "?wanted=true&email=" + encodeURIComponent(email) + "&price=" + encodeURIComponent(totalPrice)`.
6. Track Order & My Orders Portal (With Fixed Price & Mutually Exclusive 12h Cancel / 7d Return Buttons):
  - Map fields safely: `id = o.orderId || o["Order ID"] || o.id`, `product = o.product || o["Product Name"]`, `price = o.price || o["Selling Price"] || "0.00"`, `date = o.orderDate || o.Date || ""`, `status = o.status || o.Status || "Pending"`, `tracking = o.tracking || o["Tracking Number"] || "Pending"`.
  - When `status !== "Cancelled"` and `status !== "Return Requested"`, calculate `elapsedMs = nowMs - new Date(date).getTime()`:
    - `elapsedMs >= 0 && elapsedMs <= 12 * 3600 * 1000`: Show ONLY `"Cancel Order (12h)"` button (`POST` to `CANCEL_API_URL`).
    - `elapsedMs > 12 * 3600 * 1000 && elapsedMs <= 7 * 86400 * 1000`: Show ONLY `"Return / Refund (7d)"` button (`POST` to `RETURN_API_URL`).
7. 24/7 Floating Live AI Concierge Chat Widget + Clean Light Footer:
  - Bottom-right animated emerald/slate chat bubble sending `POST` (`text/plain` JSON `{email: loggedInEmail || "Website Visitor", message: userText}`) to `WEB_SUPPORT_API_URL` and displaying `reply`, plus clickable Policy Modals and `© 2026 NEXORA GLOBAL`.
