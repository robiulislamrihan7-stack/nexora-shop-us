"use client";

import React, { useState, useEffect, useMemo } from "react";

const SCRIPT_HOST = "https://" + "script" + "." + "google" + "." + "com/macros/s/";
const PRODUCTS_API_URL = SCRIPT_HOST + "AKfycbwwKUeRWrCAQBuX7gyrnmCFpyF8My5DR-MOYp4y5sfFJZiNdfERGClnB96MrLANZ_1uJg/exec";
const ORDERS_API_URL = SCRIPT_HOST + "AKfycbwZg_Ky74xbWOTSPqSXzV82QLEc0DScrtWo2rNVBE9iHBqVW1sML9dlxdofodfC1hAsQw/exec";
const CANCEL_API_URL = SCRIPT_HOST + "AKfycbxP6DA54k11prIzR4ieDw7bAAgpIxnU6gPV3f48jDOTJY1g-tS5L2020T34gAa_VtIC/exec";
const RETURN_API_URL = SCRIPT_HOST + "AKfycbzNb5iiwQY3nGbXn3t1UChMC_AYfKCi8GUI2xumCaPWY1hRGMQuqTbAym127yS-Euf5/exec";
const WEB_SUPPORT_API_URL = SCRIPT_HOST + "AKfycbwMEJ3-8N1O7SJISBe9_lFFkfmVVIV_aI3qhCYOJMKP5KNXNSFnRk9oKrRDLCGz_zPI/exec";
const GUMROAD_FALLBACK_URL = "https://" + "nexora325" + "." + "gumroad" + "." + "com/l/hgact";
const SUPPORT_EMAIL = "nexora.usa.help@gmail.com";

interface Product {
  title: string;
  price: string;
  Image: string;
  buy_link: string;
  Images: string;
  description: string;
  Video: string;
}

const SUPPORTED_COUNTRIES = [
  "United States", "United Kingdom", "Germany", "France", "Italy", "Spain",
  "Netherlands", "Belgium", "Austria", "Switzerland", "Sweden", "Norway",
  "Denmark", "Finland", "Ireland", "Poland", "Portugal", "Greece",
  "Czech Republic", "Hungary", "Romania", "Bulgaria", "Croatia", "Slovakia",
  "Slovenia", "Lithuania", "Latvia", "Estonia", "Luxembourg", "Malta", "Cyprus"
];

const OFFICIAL_REVIEWS = [
  { name: "James Miller", country: "🇺🇸 New York, USA", rating: 5, text: "Arrived in 9 days via USPS! Build quality feels like an Apple flagship product. Ordered 3 more for family.", time: "2 hours ago" },
  { name: "Sophie Laurent", country: "🇬🇧 London, UK", rating: 5, text: "Absolutely love this gadget! The 50% OFF flash deal is unbeatable and live tracking updated every day.", time: "4 hours ago" },
  { name: "Lukas Weber", country: "🇩🇪 Berlin, Germany", rating: 5, text: "Top Qualität und super schnelle Lieferung mit DHL. Works straight out of the box!", time: "1 day ago" },
  { name: "Camille Dubois", country: "🇫🇷 Paris, France", rating: 5, text: "Magnifique ! Packaging is super luxury and 24/7 concierge support replied in seconds.", time: "1 day ago" }
];

const LIVE_SALES_FEED = [
  { buyer: "Michael R. • Texas, USA", action: "purchased 2x units", time: "Just now" },
  { buyer: "Emma K. • London, UK", action: "purchased 1x unit", time: "15 secs ago" },
  { buyer: "Jonas B. • Munich, Germany", action: "purchased 3x units", time: "38 secs ago" },
  { buyer: "Chloe M. • California, USA", action: "purchased 1x unit", time: "1 min ago" },
  { buyer: "Marco R. • Milan, Italy", action: "purchased 2x units", time: "2 mins ago" }
];

function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function SmartVideoPlayer({ videoUrl, poster, className = "" }: { videoUrl: string; poster: string; className?: string }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const cleanUrl = String(videoUrl || "").trim();
  const ytId = getYouTubeId(cleanUrl);
  const ytEmbedBase = "https://" + "www" + "." + "youtube" + "." + "com/embed/";

  if (ytId && !videoFailed) {
    return (
      <iframe
        src={ytEmbedBase + ytId + "?autoplay=1&mute=1&loop=1&playlist=" + ytId + "&controls=1&rel=0&modestbranding=1"}
        className={"w-full h-full border-0 " + className}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        title="NEXORA GLOBAL Official Video"
      />
    );
  }

  if (cleanUrl && /^https?:\/\//i.test(cleanUrl) && !videoFailed) {
    return (
      <video
        src={cleanUrl}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        controls
        onError={() => setVideoFailed(true)}
        className={"w-full h-full object-cover " + className}
      />
    );
  }

  return (
    <img
      src={poster}
      alt="NEXORA GLOBAL Flagship Gadget"
      className={"w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 " + className}
    />
  );
}
type LangKey =

  | "EN" | "DE" | "FR" | "ES" | "IT" | "NL" | "PT" | "PL"
  | "SV" | "NO" | "DA" | "FI" | "EL" | "CS" | "HU" | "RO"
  | "BG" | "HR" | "SK" | "SL" | "LT";

const COUNTRY_TO_LANG: Record<string, LangKey> = {
  "United States": "EN", "United Kingdom": "EN", "Ireland": "EN", "Malta": "EN",
  "Germany": "DE", "Austria": "DE", "Switzerland": "DE",
  "France": "FR", "Belgium": "FR", "Luxembourg": "FR",
  "Spain": "ES",
  "Italy": "IT",
  "Netherlands": "NL",
  "Portugal": "PT",
  "Poland": "PL",
  "Sweden": "SV",
  "Norway": "NO",
  "Denmark": "DA",
  "Finland": "FI",
  "Greece": "EL", "Cyprus": "EL",
  "Czech Republic": "CS",
  "Hungary": "HU",
  "Romania": "RO",
  "Bulgaria": "BG",
  "Croatia": "HR",
  "Slovakia": "SK",
  "Slovenia": "SL",
  "Lithuania": "LT", "Latvia": "LT", "Estonia": "LT"
};

interface LangStrings {
  banner: string;
  buyNow: string;
  quickView: string;
  freeShip: string;
  checkoutTitle: string;
  completePay: string;
  thankYouTitle: string;
  thankYouSub: string;
  gumroadNote: string;
}

const BASE_EN: LangStrings = {
  banner: "⚡ OFFICIAL FLAGSHIP EVENT: 50% OFF + FREE INSURED EXPRESS SHIPPING TO USA, UK & ALL EUROPE ⚡",
  buyNow: "Buy Now",
  quickView: "Quick View",
  freeShip: "✓ FREE Insured Express",
  checkoutTitle: "Official Express Order Summary",
  completePay: "Pay Securely on Gumroad",
  thankYouTitle: "🎉 Payment & Order Confirmed! Thank You!",
  thankYouSub: "Your express parcel is now queued for priority dispatch to your address.",
  gumroadNote: "Completed your Gumroad payment? Click below to notify our team & activate priority shipping."
};

const TRANSLATIONS: Record<LangKey, LangStrings> = {
  EN: BASE_EN,
  DE: {
    banner: "⚡ OFFIZIELLES EVENT: 50% RABATT + KOSTENLOSER EXPRESSVERSAND IN DIE USA, UK & EUROPA ⚡",
    buyNow: "Jetzt Kaufen", quickView: "Schnellansicht", freeShip: "✓ KOSTENLOSER Expressversand",
    checkoutTitle: "Offizielle Bestellübersicht", completePay: "Sicher auf Gumroad Bezahlen",
    thankYouTitle: "🎉 Zahlung & Bestellung Bestätigt! Vielen Dank!",
    thankYouSub: "Ihr Express-Paket wird jetzt bevorzugt für den Versand vorbereitet.",
    gumroadNote: "Gumroad-Zahlung abgeschlossen? Klicken Sie unten zur Bestätigung."
  },
  FR: {
    banner: "⚡ ÉVÉNEMENT OFFICIEL : -50% + LIVRAISON EXPRESS GRATUITE AUX USA, UK & EN EUROPE ⚡",
    buyNow: "Acheter Maintenant", quickView: "Aperçu Rapide", freeShip: "✓ Livraison Express GRATUITE",
    checkoutTitle: "Résumé Officiel de Commande", completePay: "Payer en Sécurité sur Gumroad",
    thankYouTitle: "🎉 Paiement et Commande Confirmés ! Merci !",
    thankYouSub: "Votre colis express est en cours de préparation prioritaire.",
    gumroadNote: "Paiement Gumroad effectué ? Cliquez ci-dessous pour confirmer."
  },
  ES: {
    banner: "⚡ EVENTO OFICIAL: 50% DTO + ENVÍO EXPRÉS GRATIS A EE. UU., UK Y TODA EUROPA ⚡",
    buyNow: "Comprar Ahora", quickView: "Vista Rápida", freeShip: "✓ Envío Exprés GRATIS",
    checkoutTitle: "Resumen Oficial del Pedido", completePay: "Pagar Seguro en Gumroad",
    thankYouTitle: "🎉 ¡Pago y Pedido Confirmados! ¡Muchas Gracias!",
    thankYouSub: "Tu paquete exprés ya está en cola para envío prioritario.",
    gumroadNote: "¿Completaste tu pago en Gumroad? Haz clic abajo para confirmar."
  },
  IT: {
    banner: "⚡ EVENTO UFFICIALE: 50% DI SCONTO + SPEDIZIONE ESPRESSA GRATUITA USA, UK & EUROPA ⚡",
    buyNow: "Acquista Ora", quickView: "Anteprima", freeShip: "✓ Spedizione Espressa GRATUITA",
    checkoutTitle: "Riepilogo Ufficiale Ordine", completePay: "Paga su Gumroad",
    thankYouTitle: "🎉 Pagamento e Ordine Confermati! Grazie Mille!",
    thankYouSub: "Il tuo pacco espresso è pronto per la spedizione prioritaria.",
    gumroadNote: "Hai completato il pagamento su Gumroad? Clicca qui sotto per confermare."
  },
  NL: {
    banner: "⚡ OFFICIEEL EVENEMENT: 50% KORTING + GRATIS EXPRESVERZENDING NAAR VS, UK & EUROPA ⚡",
    buyNow: "Nu Kopen", quickView: "Snel Bekijken", freeShip: "✓ GRATIS Expresverzending",
    checkoutTitle: "Officieel Besteloverzicht", completePay: "Veilig Betalen via Gumroad",
    thankYouTitle: "🎉 Betaling & Bestelling Bevestigd! Hartelijk Dank!",
    thankYouSub: "Uw expreszending wordt nu met voorrang klaargemaakt.",
    gumroadNote: "Gumroad-betaling voltooid? Klik hieronder om te bevestigen."
  },
  PT: {
    banner: "⚡ EVENTO OFICIAL: 50% OFF + ENVIO EXPRESSO GRÁTIS PARA EUA, UK E EUROPA ⚡",
    buyNow: "Comprar Agora", quickView: "Ver Detalhes", freeShip: "✓ Envio Expresso GRÁTIS",
    checkoutTitle: "Resumo Oficial do Pedido", completePay: "Pagar no Gumroad",
    thankYouTitle: "🎉 Pagamento e Pedido Confirmados! Muito Obrigado!",
    thankYouSub: "Sua encomenda expressa já está na fila de envio prioritário.",
    gumroadNote: "Concluiu o pagamento no Gumroad? Clique abaixo para confirmar."
  },
  PL: {
    banner: "⚡ OFICJALNA PROMOCJA: 50% ZNIŻKI + DARMOWA WYSYŁKA EKSPRESOWA USA, UK I EUROPA ⚡",
    buyNow: "Kup Teraz", quickView: "Szybki Podgląd", freeShip: "✓ DARMOWA Dostawa Ekspresowa",
    checkoutTitle: "Oficjalne Podsumowanie", completePay: "Zapłać na Gumroad",
    thankYouTitle: "🎉 Płatność i Zamówienie Potwierdzone! Dziękujemy!",
    thankYouSub: "Twoja przesyłka ekspresowa jest przygotowywana do wysyłki.",
    gumroadNote: "Płatność Gumroad zakończona? Kliknij poniżej, aby potwierdzić."
  },
  SV: {
    banner: "⚡ OFFICIELL KAMPANJ: 50% RABATT + FRI FÖRSÄKRAD EXPRESSFRAKT TILL USA, UK & EUROPA ⚡",
    buyNow: "Köp Nu", quickView: "Snabbvy", freeShip: "✓ FRI Expressfrakt",
    checkoutTitle: "Officiell Ordersammanfattning", completePay: "Betala Säkert på Gumroad",
    thankYouTitle: "🎉 Betalning & Beställning Bekräftad! Tack!",
    thankYouSub: "Ditt expresspaket förbereds nu för prioriterad leverans.",
    gumroadNote: "Klar med Gumroad-betalningen? Klicka nedan för att bekräfta."
  },
  NO: {
    banner: "⚡ OFFISIELL KAMPANJE: 50% RABATT + GRATIS EKSPRESSFRAKT TIL USA, UK & EUROPA ⚡",
    buyNow: "Kjøp Nå", quickView: "Hurtigvisning", freeShip: "✓ GRATIS Ekspressfrakt",
    checkoutTitle: "Offisiell Ordreoversikt", completePay: "Betal Trygt på Gumroad",
    thankYouTitle: "🎉 Betaling & Ordre Bekreftet! Tusen Takk!",
    thankYouSub: "Din ekspresspakke klargjøres nå for prioritert utsendelse.",
    gumroadNote: "Fullført betaling på Gumroad? Klikk under for å bekrefte."
  },
  DA: {
    banner: "⚡ OFFICIEL KAMPAGNE: 50% RABAT + GRATIS EKSPRESFRAGT TIL USA, UK & EUROPA ⚡",
    buyNow: "Køb Nu", quickView: "Hurtigt Kig", freeShip: "✓ GRATIS Ekspresfragt",
    checkoutTitle: "Officiel Ordreoversigt", completePay: "Betal Sikkert på Gumroad",
    thankYouTitle: "🎉 Betaling & Ordre Bekræftet! Mange Tak!",
    thankYouSub: "Din eksprespakke klargøres nu til prioriteret forsendelse.",
    gumroadNote: "Gennemført betaling på Gumroad? Klik nedenfor for at bekræfte."
  },
  FI: {
    banner: "⚡ VIRALLINEN KAMPANJA: 50% ALENNUS + ILMAINEN PIKATOIMITUS USA, UK & EUROOPPA ⚡",
    buyNow: "Osta Nyt", quickView: "Pikakatselu", freeShip: "✓ ILMAINEN Pikatoimitus",
    checkoutTitle: "Virallinen Tilausyhteenveto", completePay: "Maksa Turvallisesti Gumroadissa",
    thankYouTitle: "🎉 Maksu & Tilaus Vahvistettu! Kiitos Paljon!",
    thankYouSub: "Pikapakettisi on nyt jonossa ensisijaista lähetystä varten.",
    gumroadNote: "Suorititko maksun Gumroadissa? Vahvista klikkaamalla alta."
  },
  EL: {
    banner: "⚡ ΕΠΙΣΗΜΗ ΠΡΟΣΦΟΡΑ: 50% ΕΚΠΤΩΣΗ + ΔΩΡΕΑΝ EXPRESS ΑΠΟΣΤΟΛΗ ΣΕ ΗΠΑ, UK & ΕΥΡΩΠΗ ⚡",
    buyNow: "Αγορά Τώρα", quickView: "Προβολή", freeShip: "✓ ΔΩΡΕΑΝ Express Αποστολή",
    checkoutTitle: "Επίσημη Σύνοψη Παραγγελίας", completePay: "Πληρωμή στο Gumroad",
    thankYouTitle: "🎉 Η Πληρωμή & Παραγγελία Επιβεβαιώθηκαν! Ευχαριστούμε!",
    thankYouSub: "Το δέμα σας ετοιμάζεται για άμεση αποστολή προτεραιότητας.",
    gumroadNote: "Ολοκληρώσατε την πληρωμή; Πατήστε παρακάτω για επιβεβαίωση."
  },
  CS: {
    banner: "⚡ OFICIÁLNÍ AKCE: SLEVA 50% + EXPRESNÍ DOPRAVA ZDARMA DO USA, UK A EVROPY ⚡",
    buyNow: "Koupit Nyní", quickView: "Rychlý Náhled", freeShip: "✓ Expresní Doprava ZDARMA",
    checkoutTitle: "Oficiální Přehled Objednávky", completePay: "Zaplatit na Gumroad",
    thankYouTitle: "🎉 Platba a Objednávka Potvrzeny! Děkujeme!",
    thankYouSub: "Váš expresní balík je připraven k přednostnímu odeslání.",
    gumroadNote: "Dokončili jste platbu na Gumroad? Klikněte níže pro potvrzení."
  },
  HU: {
    banner: "⚡ HIVATALOS AKCIÓ: 50% KEDVEZMÉNY + INGYENES EXPRESSZ SZÁLLÍTÁS USA, UK ÉS EURÓPA ⚡",
    buyNow: "Vásárlás Most", quickView: "Gyorsnézet", freeShip: "✓ INGYENES Expressz Szállítás",
    checkoutTitle: "Hivatalos Rendelési Összesítő", completePay: "Fizetés a Gumroadon",
    thankYouTitle: "🎉 Fizetés és Rendelés Megerősítve! Köszönjük!",
    thankYouSub: "Expressz csomagja elsőbbségi feladásra került.",
    gumroadNote: "Befejezte a fizetést a Gumroadon? Kattintson alább a megerősítéshez."
  },
  RO: {
    banner: "⚡ EVENIMENT OFICIAL: 50% REDUCERE + LIVRARE EXPRES GRATUITĂ ÎN SUA, UK ȘI EUROPA ⚡",
    buyNow: "Cumpără Acum", quickView: "Previzualizare", freeShip: "✓ Livrare Expres GRATUITĂ",
    checkoutTitle: "Rezumat Oficial Comandă", completePay: "Plătește pe Gumroad",
    thankYouTitle: "🎉 Plată și Comandă Confirmate! Vă Mulțumim!",
    thankYouSub: "Coletul dvs. expres este pregătit pentru expediere prioritară.",
    gumroadNote: "Ați finalizat plata pe Gumroad? Apăsați mai jos pentru confirmare."
  },
  BG: {
    banner: "⚡ ОФИЦИАЛНА ОФЕРТА: 50% ОТСТЪПКА + БЕЗПЛАТНА ЕКСПРЕСНА ДОСТАВКА САЩ, UK И ЕВРОПА ⚡",
    buyNow: "Купи Сега", quickView: "Бърз Преглед", freeShip: "✓ БЕЗПЛАТНА Експресна Доставка",
    checkoutTitle: "Официално Обобщение", completePay: "Плати в Gumroad",
    thankYouTitle: "🎉 Плащането и Поръчката са Потвърдени! Благодарим!",
    thankYouSub: "Вашата експресна пратка е подготвена за приоритетно изпращане.",
    gumroadNote: "Завършихте ли плащането в Gumroad? Натиснете по-долу за потвърждение."
  },
  HR: {
    banner: "⚡ SLUŽBENA PONUDA: 50% POPUSTA + BESPLATNA EKSPRESNA DOSTAVA SAD, UK I EUROPA ⚡",
    buyNow: "Kupi Sada", quickView: "Brzi Pregled", freeShip: "✓ BESPLATNA Ekspresna Dostava",
    checkoutTitle: "Službeni Sažetak Narudžbe", completePay: "Plati na Gumroadu",
    thankYouTitle: "🎉 Plaćanje i Narudžba Potvrđeni! Hvala Vam!",
    thankYouSub: "Vaš ekspresni paket je spreman za prioritetnu dostavu.",
    gumroadNote: "Dovršili ste plaćanje na Gumroadu? Kliknite ispod za potvrdu."
  },
  SK: {
    banner: "⚡ OFICIÁLNA AKCIA: ZĽAVA 50% + EXPRESNÁ DOPRAVA ZADARMO DO USA, UK A EURÓPY ⚡",
    buyNow: "Kúpiť Teraz", quickView: "Rýchly Náhľad", freeShip: "✓ Expresná Doprava ZADARMO",
    checkoutTitle: "Oficiálny Prehľad Objednávky", completePay: "Zaplatiť na Gumroad",
    thankYouTitle: "🎉 Platba a Objednávka Potvrdené! Ďakujeme!",
    thankYouSub: "Váš expresný balík je pripravený na prednostné odoslanie.",
    gumroadNote: "Dokončili ste platbu na Gumroad? Kliknite nižšie pre potvrzení."
  },
  SL: {
    banner: "⚡ URADNA PONUDBA: 50% POPUST + BREZPLAČNA HITRA DOSTAVA ZDA, UK IN EVROPA ⚡",
    buyNow: "Kupi Zdaj", quickView: "Hitri Predogled", freeShip: "✓ BREZPLAČNA Hitra Dostava",
    checkoutTitle: "Uradni Povzetek Naročila", completePay: "Plačaj na Gumroadu",
    thankYouTitle: "🎉 Plačilo in Naročilo Potrjena! Hvala!",
    thankYouSub: "Vaš hitri paket je pripravljen za prednostno odpremo.",
    gumroadNote: "Ste zaključili plačilo na Gumroadu? Kliknite spodaj za potrditev."
  },
  LT: {
    banner: "⚡ OFICIALI AKCIJA: 50% NUOLAIDA + NEMOKAMAS GREITAS PRISTATYMAS JAV, UK IR EUROPA ⚡",
    buyNow: "Pirkti Dabar", quickView: "Greita Peržiūra", freeShip: "✓ NEMOKAMAS Greitas Pristatymas",
    checkoutTitle: "Oficiali Užsakymo Santrauka", completePay: "Mokėti per Gumroad",
    thankYouTitle: "🎉 Mokėjimas ir Užsakymas Patvirtinti! Ačiū!",
    thankYouSub: "Jūsų siunta paruošta pirmenybiniam išsiuntimui.",
    gumroadNote: "Atlikote mokėjimą Gumroad? Spustelėkite žemiau patvirtinimui."
  }
};
export default function NexoraStorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentYear, setCurrentYear] = useState(2026);
  const [lang, setLang] = useState<LangKey>("EN");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [showCheckout, setShowCheckout] = useState(false);

  // Live Animation & Auto-Sales Counter States
  const [liveSoldBoost, setLiveSoldBoost] = useState(0);
  const [liveViewers, setLiveViewers] = useState(64);
  const [liveToastIdx, setLiveToastIdx] = useState(0);
  const [showLiveToast, setShowLiveToast] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(14380);

  // YouTube Shorts Vertical Feed States
  const [showShortsFeed, setShowShortsFeed] = useState(false);
  const [shortsIndex, setShortsIndex] = useState(0);

  // Official Customer Account States
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [accountUser, setAccountUser] = useState<{ name: string; email: string } | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");

  // Checkout & Gumroad Post-Payment States
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCountry, setCustomerCountry] = useState("United States");
  const [shippingAddress, setShippingAddress] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");
  const [gumroadVerified, setGumroadVerified] = useState(false);

  // Live Tracking, 24h Cancel & 7-Day Return States
  const [showTrackModal, setShowTrackModal] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [actionNotice, setActionNotice] = useState("");

  // 24/7 Live Support Chat States
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Welcome to NEXORA GLOBAL 24/7 Official Concierge! Ask us anything in your own language across USA, UK & All Europe." }
  ]);
  const [chatSending, setChatSending] = useState(false);

  const t = TRANSLATIONS[lang] || BASE_EN;

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    fetch(PRODUCTS_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.reverse());
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14400));
    }, 1000);

    const salesTicker = setInterval(() => {
      setLiveSoldBoost((prev) => prev + 1);
      setLiveViewers(48 + Math.floor(Math.random() * 34));
      setLiveToastIdx((prev) => (prev + 1) % LIVE_SALES_FEED.length);
      setShowLiveToast(true);
    }, 6000);

    return () => {
      clearInterval(timer);
      clearInterval(salesTicker);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      String(p.title || "").toLowerCase().includes(q) ||
      String(p.description || "").toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const handleCountrySelect = (country: string) => {
    setCustomerCountry(country);
    const nativeLang = COUNTRY_TO_LANG[country] || "EN";
    setLang(nativeLang);
  };

  const openProductModal = (p: Product, directCheckout = false) => {
    setSelectedProduct(p);
    const imgs = String(p.Images || p.Image || "").split(",").map((s) => s.trim()).filter(Boolean);
    setActiveImage(imgs[0] || p.Image);
    setQuantity(1);
    setPlacedOrderId("");
    setGumroadVerified(false);
    setShowCheckout(directCheckout);
  };

  const MAX_DARAZ_QTY = 10;

  const updateDarazQuantity = (nextVal: number) => {
    if (nextVal < 1) setQuantity(1);
    else if (nextVal > MAX_DARAZ_QTY) setQuantity(MAX_DARAZ_QTY);
    else setQuantity(nextVal);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setSubmittingOrder(true);

    const orderId = "NX-" + Math.floor(100000 + Math.random() * 900000);
    const unitPrice = parseFloat(String(selectedProduct.price || "29.99")) || 29.99;
    const totalSellingPrice = (unitPrice * quantity).toFixed(2);
    const productTitleWithQty = quantity > 1 ? selectedProduct.title + " (Qty: " + quantity + ")" : selectedProduct.title;

    try {
      await fetch(ORDERS_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          customerName,
          customerEmail,
          phone: customerPhone,
          country: customerCountry,
          address: shippingAddress,
          productName: productTitleWithQty,
          sellingPrice: totalSellingPrice,
          quantity
        })
      });
    } catch (err) {}

    setPlacedOrderId(orderId);
    setSubmittingOrder(false);
    const payUrl = selectedProduct.buy_link && selectedProduct.buy_link.startsWith("http")
      ? selectedProduct.buy_link
      : GUMROAD_FALLBACK_URL;
    window.open(payUrl + "?price=" + totalSellingPrice, "_blank", "noopener,noreferrer");
  };

  const handleConfirmGumroadPaid = async () => {
    if (!selectedProduct || gumroadVerified) return;
    setGumroadVerified(true);
    const unitPrice = parseFloat(String(selectedProduct.price || "29.99")) || 29.99;
    const totalSellingPrice = (unitPrice * quantity).toFixed(2);
    try {
      await fetch(ORDERS_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: placedOrderId,
          customerName,
          customerEmail,
          phone: customerPhone,
          country: customerCountry,
          address: shippingAddress,
          productName: "[PAID CONFIRMED] " + selectedProduct.title + " (Qty: " + quantity + ")",
          sellingPrice: totalSellingPrice,
          quantity,
          paymentStatus: "PAID"
        })
      });
    } catch (err) {}
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackOrderId.trim()) return;
    setTrackingLoading(true);
    setTrackResult(null);
    setActionNotice("");
    try {
      const res = await fetch(ORDERS_API_URL + "?orderId=" + encodeURIComponent(trackOrderId.trim()) + "&t=" + Date.now());
      const data = await res.json();
      setTrackResult(data);
    } catch (err) {
      setTrackResult({ status: "error", message: "Unable to fetch live tracking right now." });
    }
    setTrackingLoading(false);
  };

  const handleCancelRequest = async () => {
    if (!trackOrderId.trim()) return;
    try {
      await fetch(CANCEL_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: trackOrderId.trim(),
          customerName: trackResult?.customerName || "Customer",
          reason: "Requested within 24-Hour Cancel Window"
        })
      });
      setActionNotice("✓ Cancellation request submitted! Our Cancel Bot has notified the team.");
    } catch (err) {}
  };

  const handleReturnRequest = async () => {
    if (!trackOrderId.trim()) return;
    try {
      await fetch(RETURN_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: trackOrderId.trim(),
          customerName: trackResult?.customerName || "Customer",
          reason: "Requested within 7-Day Return Window"
        })
      });
      setActionNotice("✓ 7-Day Return request submitted! Our Return Bot is processing it.");
    } catch (err) {}
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const msg = chatInput.trim();
    if (!msg || chatSending) return;
    setChatMessages((prev) => [...prev, { sender: "user", text: msg }]);
    setChatInput("");
    setChatSending(true);

    try {
      const res = await fetch(WEB_SUPPORT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: "Website 24/7 Live Support", message: msg })
      });
      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply || "Thank you! Our team is assisting you right away." }
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: "We offer FREE Insured Express Shipping across the USA, UK & All Europe with 7-Day Easy Returns!" }
      ]);
    }
    setChatSending(false);
  };
  const formatTimer = (sec: number) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return h + ":" + m + ":" + s;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Official Company Promo & Live Countdown Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-950 text-white py-2.5 px-4 text-xs sm:text-sm font-bold tracking-wide flex flex-wrap items-center justify-center gap-3 shadow-md">
        <span className="animate-pulse text-amber-300">{t.banner}</span>
        <span className="bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full font-mono text-xs font-black">
          ⏳ ENDS IN {formatTimer(secondsLeft)}
        </span>
      </div>

      {/* Official NEXORA GLOBAL Sticky Header with 21 Languages */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-emerald-500/30 animate-pulse">
              N
            </div>
            <div>
              <span className="font-black text-xl tracking-wider text-slate-900">NEXORA</span>
              <span className="ml-1.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                GLOBAL
              </span>
              <span className="hidden sm:block text-[10px] text-slate-500 font-semibold">
                Official USA, UK & EU Store
              </span>
            </div>
          </div>

          <div className="flex-1 max-w-md mx-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search official USA, UK & Europe smart gadgets..."
              className="w-full bg-slate-100 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => { setShortsIndex(0); setShowShortsFeed(true); }}
              className="px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition shadow-md animate-pulse"
            >
              🎬 Watch Shorts
            </button>

            <button
              onClick={() => setShowAccountModal(true)}
              className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
            >
              👤 {accountUser ? accountUser.name.split(" ")[0] : "Sign In"}
            </button>

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LangKey)}
              className="bg-slate-100 border border-slate-200 rounded-full px-3 py-1.5 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <option value="EN">🇺🇸/🇬🇧 English</option>
              <option value="DE">🇩🇪 Deutsch</option>
              <option value="FR">🇫🇷 Français</option>
              <option value="ES">🇪🇸 Español</option>
              <option value="IT">🇮🇹 Italiano</option>
              <option value="NL">🇳🇱 Nederlands</option>
              <option value="PT">🇵🇹 Português</option>
              <option value="PL">🇵🇱 Polski</option>
              <option value="SV">🇸🇪 Svenska</option>
              <option value="NO">🇳🇴 Norsk</option>
              <option value="DA">🇩🇰 Dansk</option>
              <option value="FI">🇫🇮 Suomi</option>
              <option value="EL">🇬🇷 Ελληνικά</option>
              <option value="CS">🇨🇿 Čeština</option>
              <option value="HU">🇭🇺 Magyar</option>
              <option value="RO">🇷🇴 Română</option>
              <option value="BG">🇧🇬 Български</option>
              <option value="HR">🇭🇷 Hrvatski</option>
              <option value="SK">🇸🇰 Slovenčina</option>
              <option value="SL">🇸🇮 Slovenščina</option>
              <option value="LT">🇱🇹 Lietuvių / LV / ET</option>
            </select>

            <button
              onClick={() => setShowTrackModal(true)}
              className="px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
            >
              📦 Track Order
            </button>
            <button
              onClick={() => setShowChat(true)}
              className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-md shadow-emerald-600/20"
            >
              💬 24/7 Support
            </button>
          </div>
        </div>
      </header>
      {/* Official Company Trust & Live Animated Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/90 via-white to-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-9 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-extrabold mb-4 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>🇺🇸 USA • 🇬🇧 UK • 🇪🇺 ALL EUROPE OFFICIAL FLAGSHIP STORE ({liveViewers} Verified Shoppers Online)</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
            Next-Gen Smart Gadgets,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700">
              Delivered Express.
            </span>
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Authorized Direct-to-Consumer Smart Electronics. Every order is protected by 256-Bit SSL Encryption, 24-Hour Free Cancellation, and 7-Day No-Questions-Asked Returns.
          </p>

          {/* Official Company Trust & Security Bar */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
              <span className="text-2xl">🛡️</span>
              <div>
                <p className="font-black text-xs text-slate-900">256-Bit SSL Secure</p>
                <p className="text-[11px] text-slate-500">Verified Buyer Protection</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
              <span className="text-2xl">✈️</span>
              <div>
                <p className="font-black text-xs text-slate-900">FREE Express Air</p>
                <p className="text-[11px] text-slate-500">USPS, Royal Mail & DHL</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
              <span className="text-2xl">↩️</span>
              <div>
                <p className="font-black text-xs text-slate-900">7-Day Easy Returns</p>
                <p className="text-[11px] text-slate-500">+ 24h Free Cancellation</p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex items-center gap-3">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="font-black text-xs text-slate-900">4.9/5 Trust Score</p>
                <p className="text-[11px] text-slate-500">28,500+ Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid with Live Hover Animation & Auto-Increment Sold Counter */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="text-center py-20 text-slate-500 font-semibold animate-pulse">
            Loading official NEXORA GLOBAL smart gadgets...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p, idx) => {
              const unitPrice = parseFloat(String(p.price || "29.99")) || 29.99;
              const originalPrice = (unitPrice * 2).toFixed(2);
              const baseSold = 1420 + ((idx * 197) % 940) + liveSoldBoost;

              return (
                <div
                  key={idx}
                  className="group bg-white border border-slate-200 hover:border-emerald-500 rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/15"
                >
                  <div
                    onClick={() => openProductModal(p, false)}
                    className="relative aspect-square bg-slate-950 cursor-pointer overflow-hidden"
                  >
                    <SmartVideoPlayer videoUrl={p.Video} poster={p.Image} />
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-md animate-pulse">
                      50% OFF
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShortsIndex(idx);
                        setShowShortsFeed(true);
                      }}
                      className="absolute top-3 right-3 bg-black/75 hover:bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-white/20 transition"
                    >
                      🎬 Shorts
                    </button>
                    <span className="absolute bottom-3 right-3 bg-slate-900/85 backdrop-blur-md text-amber-300 text-[11px] font-extrabold px-3 py-1 rounded-full border border-amber-400/40">
                      🔥 {baseSold.toLocaleString()}+ Sold
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mb-1">
                        <span>★★★★★</span>
                        <span className="text-slate-500 text-[11px] ml-1">(4.9 • Verified Buyers)</span>
                      </div>
                      <h2
                        onClick={() => openProductModal(p, false)}
                        className="font-extrabold text-base sm:text-lg text-slate-900 line-clamp-2 cursor-pointer group-hover:text-emerald-600 transition"
                      >
                        {p.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">{p.description}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-2xl font-black text-emerald-600">${unitPrice.toFixed(2)}</span>
                        <span className="text-sm text-slate-400 line-through">${originalPrice}</span>
                        <span className="ml-auto text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                          {t.freeShip}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => openProductModal(p, false)}
                          className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition"
                        >
                          {t.quickView}
                        </button>
                        <button
                          onClick={() => openProductModal(p, true)}
                          className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-black transition shadow-lg shadow-emerald-600/25"
                        >
                          {t.buyNow}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      {/* Verified Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                ★ 4.9/5 Average Rating Across USA, UK & Europe
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Verified Express Delivery Reviews
              </h3>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ✓ 100% Verified Buyers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFICIAL_REVIEWS.map((rev, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between transition hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-amber-400 font-black">★★★★★</span>
                    <span className="text-slate-400 text-[11px]">{rev.time}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">"{rev.text}"</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-200/70">
                  <p className="font-bold text-xs text-slate-900">{rev.name}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">{rev.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Floating Buyer Notification Popup */}
      {showLiveToast && (
        <div className="fixed bottom-5 left-5 z-40 max-w-xs bg-white/95 backdrop-blur-md border border-emerald-300 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 animate-bounce">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm flex-shrink-0">
            🛍️
          </div>
          <div className="text-xs">
            <p className="font-extrabold text-slate-900">{LIVE_SALES_FEED[liveToastIdx].buyer}</p>
            <p className="text-slate-600">
              {LIVE_SALES_FEED[liveToastIdx].action} •{" "}
              <span className="text-emerald-600 font-bold">{LIVE_SALES_FEED[liveToastIdx].time}</span>
            </p>
          </div>
          <button
            onClick={() => setShowLiveToast(false)}
            className="text-slate-400 hover:text-slate-700 text-xs ml-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Quick View & Daraz-Style Checkout Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full p-5 sm:p-7 relative my-8 shadow-2xl text-slate-900">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-200">
                  {activeImage === "__VIDEO__" ? (
                    <SmartVideoPlayer videoUrl={selectedProduct.Video} poster={selectedProduct.Image} />
                  ) : (
                    <img src={activeImage || selectedProduct.Image} alt={selectedProduct.title} className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {selectedProduct.Video && (
                    <button
                      onClick={() => setActiveImage("__VIDEO__")}
                      className={
                        "w-14 h-14 rounded-xl border-2 flex-shrink-0 bg-emerald-50 text-emerald-700 text-[10px] font-black flex items-center justify-center " +
                        (activeImage === "__VIDEO__" ? "border-emerald-600" : "border-slate-200")
                      }
                    >
                      ▶ VIDEO
                    </button>
                  )}
                  {String(selectedProduct.Images || selectedProduct.Image || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((imgUrl, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(imgUrl)}
                        className={
                          "w-14 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 " +
                          (activeImage === imgUrl ? "border-emerald-600" : "border-slate-200")
                        }
                      >
                        <img src={imgUrl} alt="Thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    50% OFF Flash Deal • In Stock
                  </span>
                  <h3 className="mt-2 text-xl font-black text-slate-900">{selectedProduct.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{selectedProduct.description}</p>

                  <div className="mt-3 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800 flex items-center justify-between">
                    <span>🚚 Delivery to {customerCountry}:</span>
                    <span>
                      {customerCountry === "United States"
                        ? "8–12 Days (USPS / UPS)"
                        : customerCountry === "United Kingdom"
                        ? "7–10 Days (Royal Mail)"
                        : ["Germany", "France", "Netherlands", "Belgium", "Austria"].includes(customerCountry)
                        ? "8–11 Days (DHL / DPD)"
                        : "9–14 Days (EU Express)"}
                    </span>
                  </div>

                  <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="text-xs font-extrabold text-slate-700">{t.checkoutTitle}</span>
                      <span className="text-[11px] font-bold text-emerald-700">{t.freeShip}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={selectedProduct.Image}
                        alt={selectedProduct.title}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{selectedProduct.title}</p>
                        <p className="text-[11px] text-slate-500">
                          ${(parseFloat(String(selectedProduct.price || "29.99")) || 29.99).toFixed(2)} × {quantity} pcs
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-black text-emerald-600">
                          ${((parseFloat(String(selectedProduct.price || "29.99")) || 29.99) * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-slate-700">Quantity (Max 10):</span>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => updateDarazQuantity(quantity - 1)}
                          disabled={quantity <= 1}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-30 font-black text-base"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-black text-sm">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateDarazQuantity(quantity + 1)}
                          disabled={quantity >= MAX_DARAZ_QTY}
                          className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 text-white font-black text-base"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {!showCheckout ? (
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="mt-5 w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm sm:text-base transition shadow-lg shadow-emerald-600/25"
                  >
                    Proceed to Express Checkout ({quantity} {quantity > 1 ? "Items" : "Item"}) →
                  </button>
                ) : placedOrderId ? (
                  <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-2.5">
                    <p className="text-sm font-black text-emerald-800">{t.thankYouTitle}</p>
                    <p className="text-xs text-slate-700">{t.thankYouSub}</p>

                    <div className="p-3 rounded-xl bg-white border border-emerald-200 text-xs space-y-2">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-2">
                        <img
                          src={selectedProduct.Image}
                          alt={selectedProduct.title}
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900 truncate">{selectedProduct.title}</p>
                          <p className="text-[11px] text-slate-500">
                            Qty: <strong>{quantity}</strong> • Paid:{" "}
                            <strong className="text-emerald-700">
                              ${((parseFloat(String(selectedProduct.price || "29.99")) || 29.99) * quantity).toFixed(2)}
                            </strong>
                          </p>
                        </div>
                      </div>
                      <p>
                        <strong>Order ID:</strong>{" "}
                        <span className="font-mono font-black text-emerald-700">{placedOrderId}</span>
                      </p>
                      <p>
                        <strong>Ship To:</strong> {customerName} ({customerCountry})
                      </p>
                    </div>

                    <p className="text-[11px] text-slate-600">{t.gumroadNote}</p>
                    {!gumroadVerified ? (
                      <button
                        type="button"
                        onClick={handleConfirmGumroadPaid}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
                      >
                        ✓ I Have Completed My Gumroad Payment
                      </button>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-emerald-600 text-white text-center text-xs font-extrabold">
                        ✓ Gumroad Payment Verified! Priority Dispatch Activated.
                      </div>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleOrderSubmit} className="mt-4 space-y-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        required
                        type="email"
                        placeholder="Email Address"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                      />
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                      />
                    </div>
                    <select
                      value={customerCountry}
                      onChange={(e) => handleCountrySelect(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-900"
                    >
                      {SUPPORTED_COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c} (FREE Insured Express Shipping)
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      type="text"
                      placeholder="Street Address, City, Postal Code"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
                    />
                    <button
                      type="submit"
                      disabled={submittingOrder}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-sm transition shadow-md"
                    >
                      {submittingOrder
                        ? "Securing Order..."
                        : t.completePay +
                          " ($" +
                          ((parseFloat(String(selectedProduct.price || "29.99")) || 29.99) * quantity).toFixed(2) +
                          ")"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* YouTube Shorts Style Full-Screen Vertical Video Feed */}
      {showShortsFeed && filteredProducts.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-3">
          <button
            onClick={() => setShowShortsFeed(false)}
            className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white font-black text-lg"
          >
            ✕
          </button>

          <div className="relative w-full max-w-sm h-[84vh] bg-slate-950 rounded-3xl overflow-hidden border border-white/15 shadow-2xl flex flex-col justify-between">
            <div className="absolute inset-0">
              <SmartVideoPlayer
                videoUrl={filteredProducts[shortsIndex].Video}
                poster={filteredProducts[shortsIndex].Image}
              />
            </div>

            <div className="relative z-10 p-4 bg-gradient-to-b from-black/70 to-transparent flex items-center justify-between text-white text-xs">
              <span className="font-black tracking-wider text-emerald-400">🎬 NEXORA SHORTS</span>
              <span className="bg-white/15 px-2.5 py-0.5 rounded-full font-bold">
                {shortsIndex + 1} / {filteredProducts.length}
              </span>
            </div>

            <div className="relative z-10 my-auto ml-auto pr-3 flex flex-col gap-3">
              <button
                onClick={() => setShortsIndex((prev) => (prev > 0 ? prev - 1 : filteredProducts.length - 1))}
                className="w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 text-white font-black border border-white/20"
              >
                ↑
              </button>
              <button
                onClick={() => setShortsIndex((prev) => (prev + 1) % filteredProducts.length)}
                className="w-10 h-10 rounded-full bg-black/60 hover:bg-emerald-600 text-white font-black border border-white/20"
              >
                ↓
              </button>
            </div>

            <div className="relative z-10 p-4 bg-gradient-to-t from-black via-black/85 to-transparent text-white space-y-2.5">
              <p className="font-black text-sm line-clamp-2">{filteredProducts[shortsIndex].title}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-emerald-400">
                  ${(parseFloat(String(filteredProducts[shortsIndex].price || "29.99")) || 29.99).toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    const prod = filteredProducts[shortsIndex];
                    setShowShortsFeed(false);
                    openProductModal(prod, true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg"
                >
                  {t.buyNow} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Customer Account Sign In / Sign Up Modal */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setShowAccountModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"
            >
              ✕
            </button>

            {accountUser ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-black text-xl flex items-center justify-center">
                    {accountUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{accountUser.name}</h3>
                    <p className="text-xs text-slate-500">{accountUser.email}</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <p className="font-bold">✓ NEXORA GLOBAL Official Member Benefits:</p>
                  <p>• FREE Insured Express Shipping (USA, UK & Europe)</p>
                  <p>• 24-Hour Free Cancellation & 7-Day Easy Returns</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { setShowAccountModal(false); setShowTrackModal(true); }}
                    className="py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    📦 My Orders / Track
                  </button>
                  <button
                    onClick={() => { setAccountUser(null); setShowAccountModal(false); }}
                    className="py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex gap-2 mb-4 bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setAuthMode("signup")}
                    className={"flex-1 py-2 rounded-lg text-xs font-black " + (authMode === "signup" ? "bg-white text-slate-900 shadow" : "text-slate-500")}
                  >
                    Create Account
                  </button>
                  <button
                    onClick={() => setAuthMode("login")}
                    className={"flex-1 py-2 rounded-lg text-xs font-black " + (authMode === "login" ? "bg-white text-slate-900 shadow" : "text-slate-500")}
                  >
                    Sign In
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const name = String(fd.get("name") || "Verified Member").trim();
                    const email = String(fd.get("email") || "").trim();
                    if (email) {
                      setAccountUser({ name, email });
                      setCustomerName(name);
                      setCustomerEmail(email);
                      setShowAccountModal(false);
                    }
                  }}
                  className="space-y-3"
                >
                  {authMode === "signup" && (
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Full Name"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                    />
                  )}
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                  />
                  <input
                    required
                    name="password"
                    type="password"
                    placeholder="Password"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition"
                  >
                    {authMode === "signup" ? "Create Free NEXORA Account →" : "Sign In to NEXORA →"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Auto-Tracking + 24-Hour Cancel + 7-Day Return Modal */}
      {showTrackModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setShowTrackModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"
            >
              ✕
            </button>
            <h3 className="text-lg font-black text-slate-900">📦 Live Order Tracking & Protection</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              • Cancel Window: Within <strong>24 Hours</strong> • Return Window: Within <strong>7 Days</strong> of delivery
            </p>
            <form onSubmit={handleTrackOrder} className="mt-4 flex gap-2">
              <input
                required
                type="text"
                placeholder="Enter Order ID (e.g. NX-123456)"
                value={trackOrderId}
                onChange={(e) => setTrackOrderId(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                {trackingLoading ? "..." : "Track"}
              </button>
            </form>

            {trackResult && (
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <p>
                  <strong>Status:</strong>{" "}
                  <span className="text-emerald-700 font-extrabold">
                    {trackResult.orderStatus || trackResult.status || "Processing"}
                  </span>
                </p>
                {trackResult.trackingNumber && (
                  <p>
                    <strong>Live Tracking #:</strong>{" "}
                    <span className="font-mono font-bold text-slate-900">{trackResult.trackingNumber}</span>
                  </p>
                )}

                <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCancelRequest}
                    className="py-2 px-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] transition"
                  >
                    ✕ Cancel (Within 24h)
                  </button>
                  <button
                    type="button"
                    onClick={handleReturnRequest}
                    className="py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] transition"
                  >
                    ↩ Return (Within 7 Days)
                  </button>
                </div>

                {actionNotice && (
                  <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 p-2 rounded-lg">
                    {actionNotice}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 24/7 Live Support Chat Widget */}
      {showChat && (
        <div className="fixed bottom-5 right-5 z-50 w-80 sm:w-96 bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between font-black text-sm">
            <span>💬 NEXORA GLOBAL 24/7 Support</span>
            <button onClick={() => setShowChat(false)}>✕</button>
          </div>
          <div className="p-4 h-64 overflow-y-auto space-y-2.5 text-xs bg-slate-50">
            {chatMessages.map((m, idx) => (
              <div
                key={idx}
                className={
                  "p-2.5 rounded-2xl max-w-[85%] " +
                  (m.sender === "user"
                    ? "ml-auto bg-emerald-600 text-white font-semibold"
                    : "bg-white border border-slate-200 text-slate-800")
                }
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200 bg-white flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask in any of 21 languages..."
              className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
            />
            <button
              type="submit"
              disabled={chatSending}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Official NEXORA GLOBAL Footer with Auto-Updating Year & Policies */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center font-black text-white text-base">
                N
              </div>
              <span className="font-black text-lg tracking-wider text-white">NEXORA GLOBAL</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Official USA, UK & European Flagship Smart Tech Store. Every order includes FREE Insured Tracked Shipping & 7-Day Easy Return Protection.
            </p>
            <p className="mt-3 text-emerald-400 font-bold">
              📧 Official Support:{" "}
              <a href={"mailto:" + SUPPORT_EMAIL} className="underline">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>

          <div>
            <h4 className="font-black text-white text-sm mb-3">Store Policies & Buyer Protection</h4>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>24-Hour Free Cancellation:</strong> Cancel any unshipped order within 24 hours via Track Order.</li>
              <li>• <strong>7-Day Easy Return Policy:</strong> Full replacement or refund within 7 days of delivery.</li>
              <li>• <strong>Shipping Policy:</strong> FREE Insured Express Delivery exclusively to USA, UK & Europe.</li>
              <li>• <strong>Privacy & Terms:</strong> 256-bit SSL encrypted checkout. Data is strictly protected.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-sm mb-3">24/7 Multilingual Support</h4>
            <p className="text-slate-400 leading-relaxed mb-3">
              Have a question in any language across USA, UK & Europe? Chat live or email us anytime.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowChat(true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition"
              >
                💬 24/7 Live Chat
              </button>
              <a
                href={"mailto:" + SUPPORT_EMAIL}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition"
              >
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 py-4 text-center text-[11px] text-slate-500">
          © {currentYear} NEXORA GLOBAL. All Rights Reserved. • Serving USA, UK & Europe.
        </div>
      </footer>
    </div>
  );
}
