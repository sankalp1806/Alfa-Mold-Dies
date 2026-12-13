'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Pause,
  Play,
  ShieldCheck,
  Tag,
  Zap,
  Award,
  PlayCircle,
} from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/jaibros-data';
import {
  MK_COMPANY,
  CIRCULAR_CATEGORIES,
  ENDMILL_55_PEDESTALS,
  BALLNOSE_PEDESTALS,
  HARDENED_PEDESTALS,
  SPECIALTY_PEDESTALS,
  CLIENTELE_BADGES,
  BRAND_PARTNER_LOGOS,
  TESTIMONIALS,
  CUTTER_SPOTLIGHT_REELS,
  DIRECTORY_GROUPS,
} from '@/lib/mk-tooling-data';
import { SPRING_DEFAULT, projectVelocity } from '@/lib/apple-motion';
import { useCart } from './CartContext';
import HomeSectionSlider from './HomeSectionSlider';
import ProductCard from './ProductCard';
import ValuePropositions from './ValuePropositions';

interface SlideItem {
  id: string;
  eyebrow: string;
  headline: string;
  promoPill: string;
  subline: string;
  disclaimer: string;
  ctaText: string;
  ctaHref: string;
  categoryFilter?: string;
  image: string;
  bgGradient: string;
  badges: { icon: typeof ShieldCheck; label: string }[];
}

const SLIDES: SlideItem[] = [
  {
    id: 'mk-discount',
    eyebrow: 'ON ALL MK TOOLING SOLID CARBIDE CUTTERS',
    headline: 'FIRST ORDER & B2B DISCOUNT',
    promoPill: 'FLAT ₹100 OFF · CODE MK100',
    subline: 'Plus 18% GST Input Tax Credit on all carbide cutter & bulk orders',
    disclaimer: 'Direct Noida & New Delhi Supplier · Est. 2010',
    ctaText: 'Shop Carbide Cutters',
    ctaHref: '/carbide-cutters',
    image: '/images/categories/endmill-55-hrc.jpg',
    bgGradient: 'from-[#5ba4cf] via-[#8cc8e6] to-[#d9eef8]',
    badges: [
      { icon: ShieldCheck, label: 'PREMIUM QUALITY' },
      { icon: Tag, label: 'BEST VALUE' },
      { icon: Zap, label: 'RELIABLE PERFORMANCE' },
    ],
  },
  {
    id: 'mk-55hrc',
    eyebrow: 'MICRO-GRAIN TUNGSTEN CARBIDE · 55 HRC SERIES',
    headline: '55 HRC ENDMILLS & BALLNOSE CUTTERS',
    promoPill: '50+ SIZES IN STOCK',
    subline: '4-Flute & 2-Flute solid carbide cutters for carbon steel, alloy steel, and CNC milling',
    disclaimer: 'Length Options: 50mm, 75mm, 100mm, 150mm & 200mm · 24h Dispatch',
    ctaText: 'Shop 55 HRC Cutters',
    ctaHref: '/carbide-cutters',
    categoryFilter: 'Endmill - 55 HRC',
    image: '/images/categories/ballnose-55-hrc.jpg',
    bgGradient: 'from-[#1f2429] via-[#2b333b] to-[#141619]',
    badges: [
      { icon: ShieldCheck, label: '18% GST ITC' },
      { icon: Award, label: '±0.005MM RUNOUT' },
      { icon: Zap, label: '24H DISPATCH' },
    ],
  },
  {
    id: 'mk-65hrc',
    eyebrow: 'HIGH-SPEED MACHINING · AlTiN NANO COATED',
    headline: '60–65 HRC HARDENED CARBIDE CUTTERS',
    promoPill: 'HIGH-HARDNESS MILLING',
    subline: 'Engineered for heat-treated tool steels, stainless steel, and high-RPM VMC spindles',
    disclaimer: 'Superior wear resistance & thermal stability · 7-Day Return Guarantee',
    ctaText: 'Shop 65 HRC Series',
    ctaHref: '/carbide-cutters',
    categoryFilter: 'Endmill (65 HRC)',
    image: '/images/categories/endmill-65-hrc.jpg',
    bgGradient: 'from-[#ffd20a] via-[#ffe052] to-[#fff1a8]',
    badges: [
      { icon: ShieldCheck, label: 'NANO COATED' },
      { icon: Tag, label: 'FACTORY DIRECT' },
      { icon: Zap, label: 'LONG TOOL LIFE' },
    ],
  },
  {
    id: 'mk-wholesale',
    eyebrow: 'B2B BULK SUPPLY & CUSTOM CUTTER GRINDING',
    headline: 'WHOLESALE CARBIDE CUTTER PACKS',
    promoPill: 'UP TO 35% B2B SAVINGS',
    subline: 'Bulk packs of 10–500 endmills, 3-flute DLC aluminum cutters, and custom-ground step tools',
    disclaimer: 'Call Direct Engineering Desk: +91 9654592803 · GSTIN: 09AARFA4712C1ZM',
    ctaText: 'Wholesale Cutter Pricing',
    ctaHref: '/wholesale-custom-jobwork',
    image: '/images/categories/endmill-3-flute-dlc.jpg',
    bgGradient: 'from-[#2a2b2a] via-[#3a3b3a] to-[#1a1a1a]',
    badges: [
      { icon: ShieldCheck, label: '24H DISPATCH' },
      { icon: Tag, label: 'BULK TIER RATES' },
      { icon: Zap, label: '7-DAY RETURN' },
    ],
  },
];

const FAQS = [
  {
    q: 'Why should I buy solid carbide cutters from MK Tooling?',
    a: `Founded in ${MK_COMPANY.established} and led by Managing Partner ${MK_COMPANY.managingPartner}, MK Tooling supplies precision micro-grain solid carbide endmills, ballnose cutters, and specialty CNC milling tools from Noida (${MK_COMPANY.noidaAddress}) and New Delhi. You get factory-direct pricing, consistent concentricity, and speed/feed engineering support.`,
  },
  {
    q: 'What does the warranty and quality assurance cover?',
    a: 'All solid carbide endmills and ballnose cutters are inspected for concentricity (±0.005mm TIR), flute geometry, and PVD coating integrity (AlTiN, TiAlN, and DLC) before dispatch.',
  },
  {
    q: 'Do you offer precision carbide cutters with a 7-day return policy?',
    a: 'Yes! Any unused carbide cutter received with transit damage or a manufacturing defect is covered under our 7-Day 100% Refund or Free Replacement Guarantee.',
  },
  {
    q: 'What mode of payments and GST tax credit options are available?',
    a: `We accept UPI (BHIM, PhonePe, Paytm), Cards (Visa, Mastercard, RuPay, AMEX), Net Banking, and Cash on Delivery (COD) on eligible orders. Every order includes an official 18% GST tax invoice (GSTIN: ${MK_COMPANY.gstinUP} / ${MK_COMPANY.gstinDelhi}) under HSN 8207.`,
  },
  {
    q: 'How does Order Tracking & Bulk Cutter Ordering work?',
    a: `Track dispatched carbide cutter shipments anytime on our Track Order page using your Order ID or courier AWB number. For bulk packs (10–500 pcs) or custom-ground step/form cutters, reach us on WhatsApp (${MK_COMPANY.phonePrimary}) or via Contact Us.`,
  },
];

export default function HomePageClient() {
  const router = useRouter();
  const { setSelectedCategory } = useCart();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    setRecentlyViewed(PRODUCTS.slice(0, 5));
  }, []);

  const endmills55 = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.categories?.includes('Endmill - 55 HRC') || p.type.toLowerCase().includes('endmill 55')
      ).slice(0, 10),
    []
  );

  const ballnose55 = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categories?.includes('Ballnose (55 HRC)') ||
          p.categories?.includes('Ballnose 4 Flute (55HRC)') ||
          p.type.toLowerCase().includes('ballnose')
      ).slice(0, 10),
    []
  );

  const hardened60 = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categories?.includes('Endmill (65 HRC)') ||
          p.categories?.includes('Endmill - 60 HRC') ||
          p.categories?.includes('HRC63 (Nano Coated)')
      ).slice(0, 10),
    []
  );

  const specialtyCutters = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categories?.includes('Endmill 2 Flute') ||
          p.categories?.includes('Endmill (3 Flute) DLC') ||
          p.categories?.includes('Chamfer Cutter') ||
          p.categories?.includes('DSM (Titanium/SS)') ||
          p.categories?.includes('Long Neck Cutters')
      ).slice(0, 10),
    []
  );

  const currentSlide = SLIDES[activeSlide];
  const isLightSlide = currentSlide.id === 'mk-discount' || currentSlide.id === 'mk-65hrc';

  return (
    <div className="bg-white text-[#2a2b2a]">
      {/* 1. FULL-BLEED HERO SLIDESHOW */}
      <section className="relative w-full overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.35 }}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              const projected = info.offset.x + projectVelocity(info.velocity.x, 0.99);
              if (projected < -90 || info.offset.x < -65) {
                setActiveSlide((prev) => (prev + 1) % SLIDES.length);
              } else if (projected > 90 || info.offset.x > 65) {
                setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
              }
            }}
            className={`w-full bg-gradient-to-r ${currentSlide.bgGradient} ${
              isLightSlide ? 'text-[#111111]' : 'text-white'
            } touch-pan-y`}
          >
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5 slide-text-reveal">
                  <p
                    className={`text-xs sm:text-[13px] font-extrabold uppercase tracking-widest ${
                      isLightSlide ? 'text-neutral-900/80' : 'text-[#ffd20a]'
                    }`}
                  >
                    {currentSlide.eyebrow}
                  </p>

                  <h1 className="font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-bold tracking-[-0.015em] leading-[1.16]">
                    {currentSlide.headline}
                  </h1>

                  <div className="font-heading inline-block bg-[#111111] text-[#ffd20a] text-[15px] sm:text-[22px] font-bold px-4.5 py-2 rounded-[6px] shadow-sm">
                    {currentSlide.promoPill}
                  </div>

                  <p
                    className={`text-sm sm:text-[17px] font-semibold max-w-2xl leading-relaxed ${
                      isLightSlide ? 'text-neutral-900' : 'text-neutral-200'
                    }`}
                  >
                    {currentSlide.subline}
                  </p>

                  <p
                    className={`text-xs sm:text-[13px] font-medium ${
                      isLightSlide ? 'text-neutral-800/80' : 'text-neutral-400'
                    }`}
                  >
                    {currentSlide.disclaimer}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentSlide.categoryFilter !== undefined) {
                          setSelectedCategory(currentSlide.categoryFilter);
                        } else {
                          setSelectedCategory('');
                        }
                        router.push(currentSlide.ctaHref);
                      }}
                      className={`apple-press inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold px-6 py-3 rounded-[6px] shadow-md transition-colors cursor-pointer ${
                        isLightSlide
                          ? 'bg-[#111111] hover:bg-black text-white'
                          : 'bg-[#ffd20a] hover:bg-[#f0c400] text-[#111111]'
                      }`}
                    >
                      <span>{currentSlide.ctaText}</span>
                      <ArrowRight className="w-[18px] h-[18px]" />
                    </button>

                    <Link
                      href="/contact-us"
                      className={`apple-press inline-flex items-center gap-1.5 text-sm font-bold px-5 py-3 rounded-[6px] border transition-colors ${
                        isLightSlide
                          ? 'border-black/25 bg-white/70 hover:bg-white text-black'
                          : 'border-white/25 bg-white/10 hover:bg-white/20 text-white'
                      }`}
                    >
                      <span>Request Quote</span>
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    {currentSlide.badges.map((b) => {
                      const Icon = b.icon;
                      return (
                        <div
                          key={b.label}
                          className="flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-wide"
                        >
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                              isLightSlide
                                ? 'bg-white/80 border-black/15 text-black'
                                : 'bg-white/10 border-white/20 text-[#ffd20a]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span>{b.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[440px] lg:max-w-[480px] aspect-[4/3] rounded-2xl overflow-hidden bg-white/90 border-4 border-white/60 shadow-2xl">
                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.headline}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 92vw, 480px"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slideshow Dots + Circle Timer + Controls */}
        <div className="bg-white py-3 flex items-center justify-center gap-3 border-b border-neutral-100">
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
            }
            className="p-1.5 text-neutral-500 hover:text-black rounded-full apple-press cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            {SLIDES.map((s, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className="relative w-5 h-5 flex items-center justify-center cursor-pointer"
                  aria-label={`Load slide ${idx + 1} of ${SLIDES.length}`}
                >
                  {isActive ? (
                    <svg className="w-5 h-5 -rotate-90" viewBox="0 0 16 16">
                      <circle
                        cx="8"
                        cy="8"
                        r="3.5"
                        fill="none"
                        stroke="#d4d4d8"
                        strokeWidth="2"
                      />
                      <circle
                        key={`timer-${activeSlide}-${isPaused}`}
                        cx="8"
                        cy="8"
                        r="3.5"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="2"
                        className={`slideshow-circle-timer ${isPaused ? 'is-paused' : ''}`}
                      />
                    </svg>
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full border border-neutral-400 bg-white hover:border-neutral-800 transition-colors" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="p-1.5 text-neutral-500 hover:text-black rounded-full apple-press cursor-pointer"
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % SLIDES.length)}
            className="p-1.5 text-neutral-500 hover:text-black rounded-full apple-press cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORIES (Circular Carbide Cutter Categories) */}
      <section className="bg-white py-10 sm:py-12 border-b border-neutral-100">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-7 gap-4">
            <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#2a2b2a] leading-[1.3]">
              Shop By Categories
            </h2>
            <Link
              href="/carbide-cutters"
              onClick={() => setSelectedCategory('')}
              className="text-sm font-bold text-[#FF580D] hover:underline shrink-0"
            >
              View all 24 categories →
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-5 sm:gap-7">
            {CIRCULAR_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.categoryFilter || '');
                  router.push(cat.href);
                }}
                className="group flex flex-col items-center text-center cursor-pointer apple-press"
              >
                <div className="relative w-full max-w-[116px] sm:max-w-[138px] lg:max-w-[164px] aspect-square rounded-full border-[1.5px] border-neutral-800 bg-white overflow-hidden shadow-2xs group-hover:border-[#ffd20a] group-hover:shadow-md transition-all">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover p-1.5 rounded-full group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 116px, 164px"
                    unoptimized
                  />
                </div>
                <span className="font-heading mt-3 text-[14px] sm:text-[15.5px] font-bold text-[#2a2b2a] group-hover:text-[#FF580D] transition-colors">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY 55 HRC CARBIDE ENDMILLS */}
      <HomeSectionSlider
        title="Shop By 55 HRC Carbide Endmills"
        viewAllHref="/carbide-cutters"
        viewAllCategory="Endmill - 55 HRC"
        pedestals={ENDMILL_55_PEDESTALS}
        products={endmills55}
      />

      {/* 4. FULL-WIDTH MID-PAGE BANNER 1 */}
      <section className="bg-white py-5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/carbide-cutters"
            className="block rounded-xl overflow-hidden bg-gradient-to-r from-[#ffd20a] via-[#ffe14d] to-[#f7c200] border border-amber-400/50 shadow-sm hover:shadow-md transition-shadow apple-press"
          >
            <div className="px-6 sm:px-12 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-900">
                  MK TOOLING · NOIDA PHASE-II &amp; NEW DELHI · EST. 2010
                </span>
                <h3 className="font-heading text-[20px] sm:text-[26px] font-bold text-[#2a2b2a] leading-[1.25]">
                  SOLID CARBIDE ENDMILLS &amp; BALLNOSE CUTTERS IN STOCK
                </h3>
                <p className="text-sm sm:text-[15px] font-semibold text-neutral-900/80">
                  55 HRC · 60–65 HRC · 3-Flute DLC Rainbow Coated · 50mm to 200mm Overall Lengths
                </p>
              </div>
              <span className="shrink-0 bg-[#111111] text-white text-sm font-bold px-6 py-3 rounded-[6px] inline-flex items-center gap-2">
                Explore Carbide Cutters <ArrowRight className="w-4 h-4 text-[#ffd20a]" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 5. SHOP BY BALLNOSE CARBIDE CUTTERS */}
      <HomeSectionSlider
        title="Shop By Ballnose Carbide Cutters"
        viewAllHref="/carbide-cutters"
        viewAllCategory="Ballnose (55 HRC)"
        pedestals={BALLNOSE_PEDESTALS}
        products={ballnose55}
      />

      {/* 6. FULL-WIDTH MID-PAGE BANNER 2 */}
      <section className="bg-white py-5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/gst-input-credit"
            className="block rounded-xl overflow-hidden bg-gradient-to-r from-[#1a1c1e] via-[#2a2b2a] to-[#111111] text-white border border-neutral-800 shadow-sm hover:shadow-md transition-shadow apple-press"
          >
            <div className="px-6 sm:px-12 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#ffd20a]">
                  CORPORATE &amp; WORKSHOP BILLING · GSTIN: {MK_COMPANY.gstinUP}
                </span>
                <h3 className="font-heading text-[20px] sm:text-[26px] font-bold text-white leading-[1.25]">
                  SAVE 18% WITH OFFICIAL GST INPUT TAX CREDIT INVOICES
                </h3>
                <p className="text-sm sm:text-[15px] text-neutral-300">
                  HSN 8207 Solid Carbide Cutting Tools &amp; Endmills · 24-Hour Dispatch Across India
                </p>
              </div>
              <span className="shrink-0 bg-[#ffd20a] text-[#111111] text-sm font-extrabold px-6 py-3 rounded-[6px] inline-flex items-center gap-2">
                18% GST Details <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 7. SHOP BY 60–65 HRC HARDENED CARBIDE CUTTERS */}
      <HomeSectionSlider
        title="Shop By 60–65 HRC Hardened Cutters"
        viewAllHref="/carbide-cutters"
        viewAllCategory="Endmill (65 HRC)"
        pedestals={HARDENED_PEDESTALS}
        products={hardened60}
      />

      {/* 8. FULL-WIDTH MID-PAGE BANNER 3 */}
      <section className="bg-white py-5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/wholesale-custom-jobwork"
            className="block rounded-xl overflow-hidden bg-gradient-to-r from-[#eef6fb] via-[#f7f9fb] to-[#e4f1f9] border border-sky-200/70 shadow-2xs hover:shadow-md transition-shadow apple-press"
          >
            <div className="px-6 sm:px-12 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff580d]">
                  BULK CUTTER PACKS &amp; CUSTOM PROFILE GRINDING
                </span>
                <h3 className="font-heading text-[20px] sm:text-[26px] font-bold text-[#2a2b2a] leading-[1.25]">
                  UP TO 35% OFF WHOLESALE SOLID CARBIDE CUTTER BATCHES
                </h3>
                <p className="text-sm sm:text-[15px] text-neutral-600">
                  Order 10–500 piece carbide cutter packs or submit 2D prints for custom step &amp; form cutters
                </p>
              </div>
              <span className="shrink-0 bg-[#111111] text-white text-sm font-bold px-6 py-3 rounded-[6px] inline-flex items-center gap-2">
                Wholesale Quote <ArrowRight className="w-4 h-4 text-[#ffd20a]" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 9. SHOP BY SPECIALTY & 2-FLUTE CARBIDE CUTTERS */}
      <HomeSectionSlider
        title="Shop By Specialty & 2-Flute Cutters"
        viewAllHref="/carbide-cutters"
        viewAllCategory=""
        pedestals={SPECIALTY_PEDESTALS}
        products={specialtyCutters}
      />

      {/* 10. CARBIDE CUTTER SERIES SPOTLIGHT CARDS */}
      <section className="bg-white py-10 sm:py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CUTTER_SPOTLIGHT_REELS.map((reel) => (
              <button
                key={reel.title}
                type="button"
                onClick={() => {
                  setSelectedCategory(reel.categoryFilter);
                  router.push(reel.href);
                }}
                className="group relative aspect-[4/5] sm:aspect-[9/11] rounded-xl overflow-hidden bg-neutral-900 shadow-md apple-press text-left cursor-pointer"
              >
                <Image
                  src={reel.videoImage}
                  alt={reel.title}
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-bold bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    {reel.subtitle}
                  </span>
                  <PlayCircle className="w-8 h-8 text-white/90 group-hover:text-[#ffd20a] transition-colors" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3.5">
                  <div className="relative w-16 h-16 rounded-lg bg-white p-1.5 shrink-0 shadow-md overflow-hidden">
                    <Image
                      src={reel.thumb}
                      alt={reel.itemLabel}
                      fill
                      className="object-contain"
                      sizes="64px"
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0 text-white">
                    <p className="text-base font-bold leading-snug line-clamp-2">{reel.title}</p>
                    <p className="text-xs text-[#ffd20a] font-semibold mt-0.5 truncate">
                      {reel.itemLabel} →
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 11. OUR CLIENTELE */}
      <section className="bg-white py-10 border-t border-neutral-100 overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#2a2b2a] leading-[1.3]">
            Our Clientele
          </h2>
        </div>

        <div className="relative scroll-edge-mask overflow-hidden">
          <div className="animate-marquee gap-6 px-4">
            {[...CLIENTELE_BADGES, ...CLIENTELE_BADGES].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="shrink-0 flex items-center gap-3.5 bg-[#f4f4f4] border border-neutral-200/80 px-6 py-3.5 rounded-lg"
              >
                <span className="w-3 h-3 rounded-full bg-[#ffd20a] border border-neutral-900 shrink-0" />
                <div>
                  <p className="text-[13.5px] font-extrabold text-[#2a2b2a] whitespace-nowrap">
                    {client.name}
                  </p>
                  <p className="text-[11px] font-semibold text-neutral-500 uppercase">
                    {client.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER TESTIMONIALS */}
      <section className="bg-white py-10 sm:py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#f5f8fa] rounded-[8px] p-6 sm:p-8 border border-neutral-200/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div>
                      <p className="text-sm font-bold text-[#2a2b2a]">{t.name}</p>
                      <div className="flex items-center gap-0.5 text-[#ffd20a] text-lg leading-none mt-1">
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                      </div>
                    </div>
                    {t.avatar ? (
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border border-neutral-200 shrink-0">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-base font-black text-[#2a2b2a] shrink-0">
                        {t.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <h3 className="font-heading text-[18px] font-bold text-[#2a2b2a] mt-2.5 mb-2.5">
                    {t.headline}
                  </h3>

                  <div className="flex items-start gap-2.5">
                    <span className="text-4xl leading-none font-black text-[#ffd20a] select-none shrink-0 -mt-1">
                      &ldquo;
                    </span>
                    <p className="text-[14.5px] sm:text-[15.5px] text-[#2a2b2a] leading-[1.55]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <p className="text-xs font-semibold text-neutral-500 mt-5 pt-3.5 border-t border-neutral-200/70">
                  {t.company}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. CARBIDE CUTTER SERIES & GRADES MARQUEE */}
      <section className="bg-white py-9 border-t border-neutral-100 overflow-hidden">
        <div className="relative scroll-edge-mask overflow-hidden">
          <div className="animate-marquee gap-8 px-4 items-center">
            {[...BRAND_PARTNER_LOGOS, ...BRAND_PARTNER_LOGOS].map((b, idx) => (
              <div
                key={`${b.name}-${idx}`}
                className="shrink-0 px-6 py-3 border border-neutral-200 rounded-lg bg-[#fafafa] text-center min-w-[160px]"
              >
                <span className="block text-base font-black tracking-tight text-[#2a2b2a]">
                  {b.name}
                </span>
                <span className="block text-[11px] font-semibold text-neutral-500">{b.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#f4f4f4] py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-[24px] sm:text-[32px] font-bold text-[#2a2b2a] text-center mb-9 leading-[1.3]">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-neutral-300 border-y border-neutral-300">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="font-heading w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left text-[15.5px] sm:text-[17.5px] font-medium text-[#2a2b2a] hover:text-[#ff580d] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-neutral-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={SPRING_DEFAULT}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-[15px] sm:text-[15.5px] text-[#555555] leading-[1.65]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. RECENTLY VIEWED CARBIDE CUTTERS */}
      {recentlyViewed.length > 0 && (
        <section className="bg-white py-12 border-b border-neutral-100">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-[#2a2b2a] mb-6">
              Recently Viewed Carbide Cutters
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} viewMode="grid" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 16. CARBIDE CUTTER CATEGORY DIRECTORY */}
      <section className="bg-white py-12 sm:py-14 border-t border-neutral-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#2a2b2a] mb-7 leading-[1.3]">
            MK Tooling &ndash; A Trusted Online Place for Buying Solid Carbide Cutters
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 text-[13.5px]">
            {DIRECTORY_GROUPS.map((group) => (
              <div key={group.title} className="space-y-2.5">
                <span className="inline-block bg-[#f4f4f4] border border-neutral-200 px-3.5 py-1.5 rounded-[5px] font-bold text-[#2a2b2a]">
                  {group.title}
                </span>
                <div className="text-neutral-600 leading-relaxed">
                  {group.links.map((l, i) => (
                    <React.Fragment key={l.label}>
                      {i > 0 && <span className="mx-1.5 text-neutral-300">|</span>}
                      <button
                        type="button"
                        onClick={() => {
                          if ('category' in l && l.category) {
                            setSelectedCategory(l.category);
                          }
                          router.push(l.href);
                        }}
                        className="hover:text-[#ff580d] hover:underline cursor-pointer text-left"
                      >
                        {l.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17. VALUE PROPOSITIONS */}
      <ValuePropositions />
    </div>
  );
}
