import { useState, useEffect } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Montserrat:wght@100;200;300;400;500&display=swap');
`;

const styles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --charcoal: #141414;
    --charcoal-mid: #1c1c1c;
    --charcoal-light: #252525;
    --gold: #c9a84c;
    --gold-light: #e2c97e;
    --gold-pale: #f0e0b0;
    --ivory: #f5f0e8;
    --beige: #e8e0d0;
    --text-dim: #888;
    --text-mid: #aaa;
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'Montserrat', sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--ivory);
    font-family: var(--sans);
    font-weight: 300;
    overflow-x: hidden;
  }

  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 28px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: background 0.6s ease, padding 0.4s ease;
  }
  nav.scrolled {
    background: rgba(10,10,10,0.93);
    backdrop-filter: blur(14px);
    padding: 18px 60px;
    border-bottom: 1px solid rgba(201,168,76,0.15);
  }
  .nav-logo {
    font-family: var(--serif);
    font-size: 1.5rem;
    font-weight: 400;
    letter-spacing: 0.12em;
    color: var(--gold-light);
    text-transform: uppercase;
  }
  .nav-logo span { font-style: italic; font-weight: 300; color: var(--ivory); }
  .nav-links { display: flex; gap: 44px; }
  .nav-links a {
    font-size: 0.65rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--text-mid);
    text-decoration: none;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--gold-light); }
  .nav-book {
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    border: 1px solid var(--gold);
    color: var(--gold);
    padding: 10px 24px;
    background: none;
    cursor: pointer;
    transition: all 0.3s;
    font-family: var(--sans);
  }
  .nav-book:hover { background: var(--gold); color: var(--black); }

  .hero {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute;
    inset: 0;
    background: url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=90') center/cover no-repeat;
    transform: scale(1.06);
    animation: heroZoom 22s ease-in-out infinite alternate;
    filter: brightness(0.4);
  }
  @keyframes heroZoom {
    from { transform: scale(1.06); }
    to { transform: scale(1.0); }
  }
  .hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.6) 100%);
  }
  .hero-content {
    position: relative;
    text-align: center;
    max-width: 920px;
    padding: 0 40px;
    animation: fadeUp 1.8s cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: 0.4s;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hero-eyebrow {
    font-family: var(--sans);
    font-size: 0.6rem;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 28px;
    display: block;
  }
  .hero-title {
    font-family: var(--serif);
    font-size: clamp(3rem, 6vw, 5.5rem);
    font-weight: 300;
    line-height: 1.1;
    letter-spacing: 0.02em;
    color: var(--ivory);
    margin-bottom: 24px;
  }
  .hero-title em { font-style: italic; color: var(--gold-pale); }
  .hero-sub {
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    color: rgba(245,240,232,0.62);
    margin-bottom: 56px;
    font-weight: 200;
  }
  .hero-ctas { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
  .btn-primary {
    font-family: var(--sans);
    font-size: 0.6rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    background: var(--gold);
    color: var(--black);
    border: none;
    padding: 16px 40px;
    cursor: pointer;
    transition: all 0.35s;
    font-weight: 500;
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); }
  .btn-ghost {
    font-family: var(--sans);
    font-size: 0.6rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    background: none;
    color: var(--ivory);
    border: 1px solid rgba(245,240,232,0.38);
    padding: 16px 40px;
    cursor: pointer;
    transition: all 0.35s;
    font-weight: 300;
  }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); }
  .scroll-indicator {
    position: absolute;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    animation: scrollPulse 2.6s ease-in-out infinite;
  }
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.3; transform: translateX(-50%) translateY(0); }
    50% { opacity: 0.65; transform: translateX(-50%) translateY(7px); }
  }
  .scroll-line { width: 1px; height: 50px; background: linear-gradient(to bottom, transparent, var(--gold)); }
  .scroll-text { font-size: 0.5rem; letter-spacing: 0.3em; color: var(--text-dim); text-transform: uppercase; }

  section { padding: 130px 0; }
  .container { max-width: 1300px; margin: 0 auto; padding: 0 60px; }
  .section-eyebrow { font-size: 0.58rem; letter-spacing: 0.4em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 20px; }
  .section-title { font-family: var(--serif); font-size: clamp(2.4rem, 4vw, 3.8rem); font-weight: 300; line-height: 1.15; color: var(--ivory); }
  .section-title em { font-style: italic; color: var(--gold-pale); }
  .gold-rule { width: 60px; height: 1px; background: var(--gold); margin: 32px 0; }
  .gold-rule-center { margin: 32px auto; }

  .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-d1 { transition-delay: 0.15s; }
  .reveal-d2 { transition-delay: 0.3s; }
  .reveal-d3 { transition-delay: 0.45s; }

  /* ABOUT */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; align-items: center; }
  .about-img-wrap { position: relative; overflow: hidden; aspect-ratio: 3/4; }
  .about-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s cubic-bezier(0.16,1,0.3,1); }
  .about-img-wrap:hover img { transform: scale(1.04); }
  .about-img-accent { position: absolute; top: -20px; right: -20px; width: 120px; height: 120px; border: 1px solid var(--gold); opacity: 0.28; pointer-events: none; }
  .about-text p { font-size: 0.85rem; line-height: 1.95; color: var(--text-mid); margin-bottom: 20px; }
  .stats-row { display: flex; gap: 50px; margin-top: 50px; padding-top: 40px; border-top: 1px solid rgba(201,168,76,0.15); }
  .stat-number { font-family: var(--serif); font-size: 3rem; font-weight: 300; color: var(--gold); line-height: 1; display: block; }
  .stat-label { font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--text-dim); margin-top: 6px; display: block; }

  /* SUITES */
  .suites-section { background: var(--charcoal); }
  .suites-header { text-align: center; margin-bottom: 80px; }
  .suites-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(201,168,76,0.08); }
  .suite-card { position: relative; overflow: hidden; background: var(--charcoal-mid); cursor: pointer; }
  .suite-card:first-child { grid-column: span 2; }
  .suite-img-wrap { overflow: hidden; aspect-ratio: 4/3; position: relative; }
  .suite-card:first-child .suite-img-wrap { aspect-ratio: 16/9; }
  .suite-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.6s; filter: brightness(0.78); }
  .suite-card:hover .suite-img-wrap img { transform: scale(1.07); filter: brightness(0.9); }
  .suite-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 55%); pointer-events: none; }
  .suite-info { padding: 28px 32px; border-top: 1px solid rgba(201,168,76,0.1); }
  .suite-name { font-family: var(--serif); font-size: 1.4rem; font-weight: 400; color: var(--ivory); margin-bottom: 8px; }
  .suite-desc { font-size: 0.7rem; line-height: 1.75; color: var(--text-dim); margin-bottom: 22px; }
  .suite-footer { display: flex; justify-content: space-between; align-items: center; }
  .suite-price { font-family: var(--serif); font-size: 1.5rem; color: var(--gold); font-weight: 300; }
  .suite-price span { font-family: var(--sans); font-size: 0.55rem; letter-spacing: 0.15em; color: var(--text-dim); display: block; margin-bottom: 2px; }
  .btn-reserve { font-family: var(--sans); font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; background: none; border: 1px solid var(--gold); color: var(--gold); padding: 10px 20px; cursor: pointer; transition: all 0.3s; }
  .btn-reserve:hover { background: var(--gold); color: var(--black); }

  /* AMENITIES */
  .amenities-header { text-align: center; margin-bottom: 80px; }
  .amenities-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(201,168,76,0.08); }
  .amenity-item { background: var(--charcoal); padding: 44px 32px; text-align: center; transition: background 0.35s; cursor: default; }
  .amenity-item:hover { background: var(--charcoal-light); }
  .amenity-icon { font-size: 1.6rem; margin-bottom: 18px; display: block; transition: transform 0.3s; }
  .amenity-item:hover .amenity-icon { transform: scale(1.2); }
  .amenity-name { font-family: var(--serif); font-size: 1.05rem; color: var(--ivory); margin-bottom: 10px; font-weight: 400; }
  .amenity-desc { font-size: 0.65rem; line-height: 1.75; color: var(--text-dim); }
  .amenity-line { width: 30px; height: 1px; background: var(--gold); margin: 16px auto 0; transition: width 0.35s; }
  .amenity-item:hover .amenity-line { width: 54px; }

  /* GALLERY */
  .gallery-section { background: var(--charcoal); padding: 0; }
  .gallery-header { padding: 100px 60px 60px; max-width: 1300px; margin: 0 auto; }
  .gallery-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; padding: 0 3px 3px; }
  .g-item { overflow: hidden; cursor: pointer; }
  .g-item img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.82) saturate(0.88); transition: filter 0.6s, transform 0.8s cubic-bezier(0.16,1,0.3,1); display: block; }
  .g-item:hover img { filter: brightness(1) saturate(1.08); transform: scale(1.04); }
  .g1 { grid-column: span 5; aspect-ratio: 4/3; }
  .g2 { grid-column: span 7; aspect-ratio: 16/9; }
  .g3 { grid-column: span 4; aspect-ratio: 1; }
  .g4 { grid-column: span 4; aspect-ratio: 1; }
  .g5 { grid-column: span 4; aspect-ratio: 1; }
  .g6 { grid-column: span 8; aspect-ratio: 16/7; }
  .g7 { grid-column: span 4; aspect-ratio: 16/7; }

  /* DINING */
  .dining-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: stretch; }
  .dining-img { position: relative; overflow: hidden; min-height: 600px; }
  .dining-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.58); transition: transform 0.8s cubic-bezier(0.16,1,0.3,1); }
  .dining-img:hover img { transform: scale(1.04); }
  .dining-content { background: var(--charcoal-mid); padding: 90px 80px; display: flex; flex-direction: column; justify-content: center; }
  .dining-content p { font-size: 0.83rem; line-height: 1.95; color: var(--text-mid); margin-bottom: 16px; }
  .chef-signature { font-family: var(--serif); font-size: 1.7rem; font-style: italic; color: var(--gold-pale); margin-top: 30px; }
  .chef-title { font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-dim); margin-top: 5px; }

  /* TESTIMONIALS */
  .testimonials-section { background: var(--charcoal-mid); }
  .testimonials-inner { max-width: 860px; margin: 0 auto; text-align: center; padding: 0 40px; }
  .testimonials-header { margin-bottom: 70px; }
  .t-item { padding: 60px 0; border-bottom: 1px solid rgba(201,168,76,0.1); }
  .t-item:last-child { border-bottom: none; }
  .q-mark { font-family: var(--serif); font-size: 5rem; color: var(--gold); opacity: 0.28; line-height: 0.5; margin-bottom: 28px; display: block; }
  .q-text { font-family: var(--serif); font-size: clamp(1.15rem, 2vw, 1.55rem); font-style: italic; font-weight: 300; line-height: 1.65; color: var(--ivory); margin-bottom: 30px; }
  .q-author { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); }
  .q-loc { font-size: 0.58rem; letter-spacing: 0.2em; color: var(--text-dim); margin-top: 4px; }
  .stars { color: var(--gold); font-size: 0.68rem; letter-spacing: 0.12em; margin-bottom: 18px; }

  /* BOOKING */
  .booking-section { background: url('https://images.unsplash.com/photo-1606402179428-a57976d71fa4?w=1920&q=80') center/cover no-repeat fixed; position: relative; }
  .booking-section::before { content: ''; position: absolute; inset: 0; background: rgba(10,10,10,0.9); }
  .booking-inner { position: relative; max-width: 1100px; margin: 0 auto; padding: 0 60px; }
  .booking-header { text-align: center; margin-bottom: 60px; }
  .form-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(201,168,76,0.15); margin-bottom: 1px; }
  .form-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(201,168,76,0.15); margin-bottom: 24px; }
  .f-group { background: rgba(18,18,18,0.98); padding: 24px 28px; transition: background 0.3s; }
  .f-group:hover { background: rgba(28,28,28,0.98); }
  .f-label { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 10px; }
  .f-input { width: 100%; background: none; border: none; color: var(--ivory); font-family: var(--sans); font-size: 0.85rem; font-weight: 300; outline: none; padding: 0; }
  .f-input option { background: var(--charcoal); }
  .btn-book-full { display: block; width: 100%; font-family: var(--sans); font-size: 0.65rem; letter-spacing: 0.3em; text-transform: uppercase; background: var(--gold); color: var(--black); border: none; padding: 22px; cursor: pointer; font-weight: 500; transition: all 0.35s; }
  .btn-book-full:hover { background: var(--gold-light); }

  /* CONTACT */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
  .c-detail { margin-bottom: 34px; }
  .c-label { font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 8px; }
  .c-val { font-family: var(--serif); font-size: 1.1rem; color: var(--ivory); font-weight: 300; line-height: 1.5; }
  .contact-ctas { display: flex; gap: 12px; margin-top: 50px; flex-wrap: wrap; }
  .contact-map { overflow: hidden; border: 1px solid rgba(201,168,76,0.15); }
  .contact-map iframe { display: block; width: 100%; height: 420px; filter: grayscale(1) invert(1) contrast(0.8) brightness(0.7); border: none; }
  .social-row { display: flex; gap: 24px; margin-top: 40px; }
  .s-link { font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-dim); text-decoration: none; transition: color 0.3s; }
  .s-link:hover { color: var(--gold); }

  footer { background: var(--charcoal); border-top: 1px solid rgba(201,168,76,0.1); padding: 60px; }
  .footer-inner { max-width: 1300px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
  .footer-logo { font-family: var(--serif); font-size: 1.3rem; color: var(--gold-light); letter-spacing: 0.12em; }
  .footer-copy { font-size: 0.58rem; letter-spacing: 0.15em; color: var(--text-dim); }
  .footer-links { display: flex; gap: 32px; }
  .footer-links a { font-size: 0.58rem; letter-spacing: 0.15em; color: var(--text-dim); text-decoration: none; transition: color 0.3s; }
  .footer-links a:hover { color: var(--gold); }

  @media (max-width: 1024px) {
    nav { padding: 20px 28px; }
    nav.scrolled { padding: 14px 28px; }
    .container { padding: 0 28px; }
    .nav-links { display: none; }
    .about-grid, .dining-grid, .contact-grid { grid-template-columns: 1fr; }
    .suites-grid { grid-template-columns: 1fr 1fr; }
    .suite-card:first-child { grid-column: span 2; }
    .amenities-grid { grid-template-columns: repeat(2, 1fr); }
    .form-grid-4 { grid-template-columns: 1fr 1fr; }
    .form-grid-3 { grid-template-columns: 1fr 1fr; }
    .footer-inner { flex-direction: column; gap: 20px; text-align: center; }
    .gallery-header { padding: 70px 28px 40px; }
  }
  @media (max-width: 640px) {
    .hero-title { font-size: 2.6rem; }
    .suites-grid { grid-template-columns: 1fr; }
    .suite-card:first-child { grid-column: span 1; }
    .form-grid-4, .form-grid-3 { grid-template-columns: 1fr; }
    .amenities-grid { grid-template-columns: 1fr; }
    .g1,.g2,.g3,.g4,.g5,.g6,.g7 { grid-column: span 12; aspect-ratio: 16/9; }
    .stats-row { flex-direction: column; gap: 24px; }
    .contact-ctas { flex-direction: column; }
    footer { padding: 40px 28px; }
    .footer-links { flex-direction: column; gap: 12px; }
  }
`;

const suites = [
  {
    name: "Presidential Suite",
    desc: "The crown jewel of the property — an expansive sanctuary with panoramic city vistas, a private terrace, butler service, and bespoke interiors curated by world-renowned designers.",
    price: "4,800",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=85",
  },
  {
    name: "Penthouse Suite",
    desc: "Sky-high luxury with floor-to-ceiling glass and a private rooftop terrace — perfect for evenings under the stars above the city.",
    price: "3,600",
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=85",
  },
  {
    name: "Private Villa",
    desc: "A secluded sanctuary with lush private garden, plunge pool, and 24-hour personal attendant — absolute privacy, absolute luxury.",
    price: "5,200",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=85",
  },
  {
    name: "Infinity Pool Room",
    desc: "Step directly from your suite into your private infinity pool as city lights shimmer on the water at dusk.",
    price: "2,900",
    img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=85",
  },
  {
    name: "Deluxe Suite",
    desc: "Refined luxury in every detail. Veined marble bath, curated contemporary art, and a private lounge for evenings of quiet magnificence.",
    price: "1,800",
    img: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=85",
  },
];

const amenities = [
  { icon: "〰", name: "Infinity Rooftop Pool", desc: "An elevated oasis with panoramic city views, chaise lounges, and bespoke cocktail service at sundown." },
  { icon: "◎", name: "Private Spa & Wellness", desc: "Award-winning treatments by the world's foremost therapists in our hushed sanctuary of restoration." },
  { icon: "✦", name: "Fine Dining", desc: "Michelin-starred culinary journeys crafted from rare seasonal ingredients at Restaurant Céleste." },
  { icon: "♦", name: "Rooftop Bar Lounge", desc: "Rare vintages, artisanal cocktails, and live jazz suspended above the glittering cityscape." },
  { icon: "◇", name: "Private Concierge", desc: "Your personal lifestyle curator — available around the clock, anticipating every desire before it is spoken." },
  { icon: "⊕", name: "Chauffeur Service", desc: "Discreet, seamless transportation in our fleet of Rolls-Royce and Mercedes-Maybach vehicles." },
  { icon: "◈", name: "Event & Wedding Hall", desc: "Unforgettable celebrations composed with impeccable precision for the most discerning guests." },
  { icon: "□", name: "Business Conference", desc: "State-of-the-art facilities for private meetings and world-class gatherings in total confidentiality." },
];

const testimonials = [
  {
    quote: "Aurelia is not merely a hotel — it is an experience that permanently redefines one's understanding of what luxury truly means.",
    author: "Charlotte Whitmore",
    location: "London, United Kingdom",
  },
  {
    quote: "We have stayed at the finest properties across three continents. Nothing has approached the silent perfection of Aurelia's Presidential Suite.",
    author: "Alexander & Sofia Petrov",
    location: "Monaco",
  },
  {
    quote: "The attention to detail is almost unsettling in the most magnificent way. Every moment feels orchestrated by someone who truly understands desire.",
    author: "Kenji Tanaka",
    location: "Tokyo, Japan",
  },
];

export default function LuxuryHotel() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    setTimeout(() => {
      document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    }, 100);

    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{FONTS + styles}</style>

      {/* NAV */}
      <nav className={navScrolled ? "scrolled" : ""}>
        <div className="nav-logo">Aurelia <span>Grand</span></div>
        <div className="nav-links">
          {["about","suites","dining","amenities","contact"].map(id => (
            <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>
              {id === "about" ? "The Hotel" : id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
        <button className="nav-book" onClick={() => scrollTo("booking")}>Reserve</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-eyebrow">Est. 1998 · Dubai</span>
          <h1 className="hero-title">Where Luxury Meets<br /><em>Timeless Elegance</em></h1>
          <p className="hero-sub">An extraordinary stay in the heart of the city.</p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => scrollTo("booking")}>Book Your Stay</button>
            <button className="btn-ghost" onClick={() => scrollTo("suites")}>Explore Suites</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{background: "var(--black)"}}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img-wrap reveal">
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&q=85" alt="Aurelia Grand" loading="lazy" />
              <div className="about-img-accent"></div>
            </div>
            <div className="about-text">
              <span className="section-eyebrow reveal">Our Story</span>
              <h2 className="section-title reveal reveal-d1">A Legacy of<br /><em>Unrivalled Excellence</em></h2>
              <div className="gold-rule reveal reveal-d2"></div>
              <p className="reveal reveal-d2">For over two decades, Aurelia Grand has stood as the pinnacle of hospitality — a place where the art of service is practised with devotion bordering on the obsessive. Our doors opened in 1998 with a singular ambition: to create spaces where time slows and every guest feels like the only one.</p>
              <p className="reveal reveal-d2">Conceived by visionary architect Elara Montclair and adorned with rare materials sourced from four continents, every corridor, suite, and garden terrace carries the weight of intention. We do not manufacture luxury — we breathe it.</p>
              <div className="stats-row reveal reveal-d3">
                {[["27", "Years of Excellence"], ["98", "Suites & Villas"], ["14", "Global Awards"]].map(([n, l]) => (
                  <div key={l}>
                    <span className="stat-number">{n}</span>
                    <span className="stat-label">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUITES */}
      <section className="suites-section" id="suites">
        <div className="container">
          <div className="suites-header">
            <span className="section-eyebrow reveal">Accommodations</span>
            <h2 className="section-title reveal reveal-d1">Signature <em>Suites & Residences</em></h2>
            <div className="gold-rule gold-rule-center reveal reveal-d2"></div>
          </div>
        </div>
        <div className="suites-grid reveal">
          {suites.map((s, i) => (
            <div className="suite-card" key={i}>
              <div className="suite-img-wrap">
                <img src={s.img} alt={s.name} loading="lazy" />
                <div className="suite-overlay"></div>
              </div>
              <div className="suite-info">
                <div className="suite-name">{s.name}</div>
                <p className="suite-desc">{s.desc}</p>
                <div className="suite-footer">
                  <div className="suite-price">
                    <span>From per night</span>
                    ${s.price}
                  </div>
                  <button className="btn-reserve">Reserve Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" style={{background: "var(--black)"}}>
        <div className="container">
          <div className="amenities-header">
            <span className="section-eyebrow reveal">The Experience</span>
            <h2 className="section-title reveal reveal-d1">Curated <em>Privileges</em></h2>
            <div className="gold-rule gold-rule-center reveal reveal-d2"></div>
          </div>
          <div className="amenities-grid reveal">
            {amenities.map((a, i) => (
              <div className="amenity-item" key={i}>
                <span className="amenity-icon">{a.icon}</span>
                <div className="amenity-name">{a.name}</div>
                <p className="amenity-desc">{a.desc}</p>
                <div className="amenity-line"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section">
        <div className="gallery-header">
          <span className="section-eyebrow reveal">Visual Journey</span>
          <h2 className="section-title reveal reveal-d1">The <em>Aurelia Aesthetic</em></h2>
          <div className="gold-rule reveal reveal-d2"></div>
        </div>
        <div className="gallery-grid reveal">
          <div className="g-item g1"><img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&q=80" alt="Suite" loading="lazy" /></div>
          <div className="g-item g2"><img src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=80" alt="Hotel" loading="lazy" /></div>
          <div className="g-item g3"><img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80" alt="Bedroom" loading="lazy" /></div>
          <div className="g-item g4"><img src="https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=600&q=80" alt="Spa" loading="lazy" /></div>
          <div className="g-item g5"><img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80" alt="Penthouse" loading="lazy" /></div>
          <div className="g-item g6"><img src="https://images.unsplash.com/photo-1561501878-aabd62634533?w=1200&q=80" alt="Pool" loading="lazy" /></div>
          <div className="g-item g7"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="Dining" loading="lazy" /></div>
        </div>
      </section>

      {/* DINING */}
      <section id="dining" style={{background: "var(--black)", padding: 0}}>
        <div className="dining-grid">
          <div className="dining-img">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=85" alt="Fine Dining" loading="lazy" />
          </div>
          <div className="dining-content">
            <span className="section-eyebrow reveal">Culinary Artistry</span>
            <h2 className="section-title reveal reveal-d1">Restaurant<br /><em>Céleste</em></h2>
            <div className="gold-rule reveal reveal-d2"></div>
            <p className="reveal reveal-d2">At Céleste, dining transcends nourishment and becomes ceremony. Our two-Michelin-starred kitchen, led by Chef Armand Deschamps, presents a nightly performance of seasonal ingredients transformed into sculptural dishes that command silence before the first bite.</p>
            <p className="reveal reveal-d2">Reserve the Chef's Table for an intimate conversation with the kitchen — a rare privilege extended to only six guests per evening. The wine cellar holds over 4,000 references, each selected with the same obsession applied to every detail of the Aurelia experience.</p>
            <div className="chef-signature reveal reveal-d3">Armand Deschamps</div>
            <div className="chef-title reveal reveal-d3">Executive Chef · Two Michelin Stars</div>
            <div style={{marginTop: "40px"}} className="reveal reveal-d3">
              <button className="btn-primary">Reserve a Table</button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="testimonials-inner">
          <div className="testimonials-header">
            <span className="section-eyebrow reveal">Guest Reflections</span>
            <h2 className="section-title reveal reveal-d1">Words of <em>Our Guests</em></h2>
            <div className="gold-rule gold-rule-center reveal reveal-d2"></div>
          </div>
          {testimonials.map((t, i) => (
            <div className="t-item reveal" key={i}>
              <div className="stars">★ ★ ★ ★ ★</div>
              <span className="q-mark">"</span>
              <p className="q-text">{t.quote}</p>
              <div className="q-author">{t.author}</div>
              <div className="q-loc">{t.location}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="booking">
        <div className="booking-inner">
          <div className="booking-header">
            <span className="section-eyebrow reveal">Reservations</span>
            <h2 className="section-title reveal reveal-d1">Begin Your <em>Journey</em></h2>
            <div className="gold-rule gold-rule-center reveal reveal-d2"></div>
          </div>
          <div className="reveal">
            <div className="form-grid-4">
              {[
                { label: "Check-in Date", type: "date" },
                { label: "Check-out Date", type: "date" },
              ].map(f => (
                <div className="f-group" key={f.label}>
                  <label className="f-label">{f.label}</label>
                  <input type={f.type} className="f-input" />
                </div>
              ))}
              <div className="f-group">
                <label className="f-label">Guests</label>
                <select className="f-input">
                  {["1 Guest","2 Guests","3 Guests","4+ Guests"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="f-group">
                <label className="f-label">Room Type</label>
                <select className="f-input">
                  {suites.map(s => <option key={s.name}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-grid-3">
              {[
                { label: "Full Name", placeholder: "Your full name", type: "text" },
                { label: "Email Address", placeholder: "your@email.com", type: "email" },
                { label: "Special Requests", placeholder: "Anniversary, dietary needs…", type: "text" },
              ].map(f => (
                <div className="f-group" key={f.label}>
                  <label className="f-label">{f.label}</label>
                  <input type={f.type} className="f-input" placeholder={f.placeholder} />
                </div>
              ))}
            </div>
            <button className="btn-book-full">Confirm Reservation</button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{background: "var(--black)"}}>
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="section-eyebrow reveal">Find Us</span>
              <h2 className="section-title reveal reveal-d1"><em>Contact</em> & Location</h2>
              <div className="gold-rule reveal reveal-d2"></div>
              {[
                { label: "Address", val: "One Aurelia Boulevard, Downtown Dubai,\nUnited Arab Emirates" },
                { label: "Reservations", val: "+971 4 800 2800" },
                { label: "Email", val: "concierge@aureliagrand.com" },
                { label: "Hours", val: "Concierge Available 24 Hours" },
              ].map((d, i) => (
                <div className={`c-detail reveal reveal-d${Math.min(i+1,3)}`} key={d.label}>
                  <span className="c-label">{d.label}</span>
                  <span className="c-val" style={{whiteSpace:"pre-line"}}>{d.val}</span>
                </div>
              ))}
              <div className="contact-ctas reveal reveal-d2">
                <button className="btn-primary">📞 Call Now</button>
                <button className="btn-ghost">💬 WhatsApp</button>
              </div>
              <div className="social-row reveal reveal-d3">
                {["Instagram","Facebook","LinkedIn"].map(s => <a key={s} className="s-link" href="#">{s}</a>)}
              </div>
            </div>
            <div className="contact-map reveal reveal-d1">
              <iframe
                title="Aurelia Grand Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178!2d55.2707!3d25.1972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1700000000000"
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-logo">Aurelia Grand</div>
          <span className="footer-copy">© 2025 Aurelia Grand. All rights reserved.</span>
          <div className="footer-links">
            {["Privacy","Terms","Careers","Press"].map(l => <a key={l} href="#">{l}</a>)}
          </div>
        </div>
      </footer>
    </>
  );
}



