'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ChevronRight,
  Heart,
  Star,
  ShoppingBag,
  Zap,
  Phone,
  CheckCircle,
  Wrench,
  Layers,
} from 'lucide-react';
import { PRODUCTS, SUB_COLLECTIONS, Product, ProductVariant } from '@/lib/jaibros-data';
import { SPRING_DEFAULT, SPRING_SNAPPY } from '@/lib/apple-motion';
import { useCart } from '@/components/CartContext';
import { useAuth } from '@/components/AuthContext';
import ProductCard from '@/components/ProductCard';

function buildConciseMachiningNote(product: Product): string {
  const raw = (product.description || '')
    .replace(/See gallery dimension chart image for detailed measurements\.?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Extract first complete, non-echo sentence if meaningful
  const firstSentence = raw
    .split(/(?<=[.!?])\s+/)
    .find(
      (s) =>
        s.length > 24 &&
        !s.endsWith('...') &&
        s.toLowerCase() !== product.title.toLowerCase() &&
        !/^check 2nd image/i.test(s)
    );

  const hardness = product.hardness || '55 HRC';
  const flutes = product.flutes || 'multi-flute';
  const coating = product.coating || 'PVD protective coating';
  const materials = product.suitableMaterials || 'alloy steels, tool steels, and cast iron';

  const corePitch = `Precision-ground from sub-micron solid tungsten carbide with ${flutes.toLowerCase()} geometry and ${coating} for chatter-free CNC milling up to ${hardness}.`;

  if (firstSentence && firstSentence.length <= 165) {
    return `${firstSentence} ${corePitch}`;
  }

  return `${corePitch} Engineered to deliver clean chip evacuation, rigid shoulder accuracy, and extended edge life across ${materials}.`;
}

function buildValueHighlights(product: Product): { label: string; text: string }[] {
  const cleanedRaw = (product.highlights || [])
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(
      (line) =>
        line.length > 14 &&
        line.length <= 115 &&
        !line.includes('...') &&
        !/^see gallery dimension/i.test(line) &&
        !/^suitable screw/i.test(line) &&
        line.toLowerCase() !== product.title.toLowerCase()
    );

  const items: { label: string; text: string }[] = [
    {
      label: 'Peak Wear Resistance',
      text: `${product.coating || 'PVD nano-coated'} cutting edges resist thermal fatigue up to ${
        product.hardness || '55 HRC'
      }.`,
    },
    {
      label: 'Smooth Chip Flow',
      text: `${product.flutes || 'Precision flute'} & ${
        product.helixAngle || '35° helix'
      } geometry maximizes surface finish at high feed rates.`,
    },
    {
      label: 'Target Materials',
      text: product.suitableMaterials || 'Hardened steel, alloy steel, stainless steel & cast iron.',
    },
  ];

  const extra = cleanedRaw.find(
    (line) =>
      !items.some((it) => it.text.toLowerCase().includes(line.toLowerCase().slice(0, 20)))
  );

  items.push({
    label: extra ? 'Machining Edge' : 'Ready Dispatch & GST',
    text:
      extra ||
      'Dispatched in 24 hours from MK Tooling (Noida & New Delhi) with HSN 8207 18% GST credit.',
  });

  return items;
}

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const shouldReduceMotion = useReducedMotion();
  const productBlockRef = useRef<HTMLDivElement>(null);

  const { addToCart, toggleWishlist, isInWishlist, setSelectedCategory } = useCart();
  const { user, requireAuthForAction } = useAuth();

  const product: Product | undefined = useMemo(() => {
    if (!slug) return PRODUCTS[0];
    const cleanSlug = decodeURIComponent(slug).toLowerCase();

    return (
      PRODUCTS.find((p) => p.url.toLowerCase().endsWith('/' + cleanSlug)) ||
      PRODUCTS.find((p) => p.url.toLowerCase().endsWith(cleanSlug)) ||
      PRODUCTS.find((p) => p.url.toLowerCase().includes(cleanSlug)) ||
      PRODUCTS.find((p) => p.id.toString() === cleanSlug) ||
      PRODUCTS.find((p) =>
        p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').includes(cleanSlug)
      ) ||
      PRODUCTS[0]
    );
  }, [slug]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    if (product.images && product.images.length > 0) return product.images;
    return [product.image];
  }, [product]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(() => {
    return (
      product?.variants?.[0] || {
        id: 0,
        title: 'Standard Size',
        price: product?.price || '₹0.00',
        numericPrice: product?.numericPrice || 0,
        sku: 'MK-TOOL',
        available: true,
      }
    );
  });
  const [quantity, setQuantity] = useState(1);

  // Anchor viewport cleanly to top of product block whenever slug changes
  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    if (product?.variants?.[0]) {
      setSelectedVariant(product.variants[0]);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [product, slug]);

  // Prominent Apple-style scroll-linked depth & progress across the product block
  const { scrollYProgress } = useScroll({
    target: productBlockRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.5,
  });

  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.09]);
  const imageY = useTransform(smoothProgress, [0, 1], [0, -10]);
  const spotlightOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.18, 0.55, 0.85]);

  const conciseMachiningNote = useMemo(
    () => (product ? buildConciseMachiningNote(product) : ''),
    [product]
  );
  const valueHighlights = useMemo(
    () => (product ? buildValueHighlights(product) : []),
    [product]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.categories?.some((c) => product.categories?.includes(c)) || p.type === product.type)
    );
    return sameCat.slice(0, 4);
  }, [product]);

  if (!product) {
    return notFound();
  }

  const wishlisted = isInWishlist(product.id);
  const activeImage = galleryImages[activeImageIdx] || product.image;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
  };

  const handleBuyNow = () => {
    requireAuthForAction(() => {
      addToCart(product, selectedVariant, quantity);
      const customerInfo = user
        ? `\nCustomer: ${user.name} (${user.phone})${user.companyName ? `\nCompany: ${user.companyName}` : ''}${user.gstin ? `\nGSTIN: ${user.gstin}` : ''}`
        : '';
      const message = encodeURIComponent(
        `Hello MK Tooling, I want to purchase:\n` +
          `- ${product.title}\n` +
          `- Variant: ${selectedVariant.title}\n` +
          `- Quantity: ${quantity}\n` +
          `- Total Price: ₹${(selectedVariant.numericPrice * quantity).toLocaleString('en-IN')}\n` +
          `- SKU: ${selectedVariant.sku}` +
          customerInfo
      );
      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
    });
  };

  const handleWhatsAppInquiry = () => {
    const message = encodeURIComponent(
      `Hello MK Tooling, I have a technical inquiry about:\n` +
        `- Product: ${product.title}\n` +
        `- Variant: ${selectedVariant.title}\n` +
        `- SKU: ${selectedVariant.sku}`
    );
    window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
  };

  return (
    <div id="product-block" className="bg-[#f8f9fb] min-h-screen pt-5 pb-12 sm:pt-7 sm:pb-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top-Anchored Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center flex-wrap gap-1.5 text-sm text-neutral-500 font-medium">
            <li>
              <Link href="/" className="hover:text-neutral-900 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </li>
            <li>
              <Link href="/carbide-cutters" className="hover:text-neutral-900 transition-colors">
                Carbide Cutters
              </Link>
            </li>
            {product.categories?.[0] && (
              <>
                <li>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </li>
                <li>
                  <Link
                    href={`/carbide-cutters?category=${
                      SUB_COLLECTIONS.find((c) => c.name === product.categories[0])?.handle || ''
                    }`}
                    onClick={() => setSelectedCategory(product.categories[0])}
                    className="hover:text-neutral-900 transition-colors"
                  >
                    {product.categories[0]}
                  </Link>
                </li>
              </>
            )}
            <li>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </li>
            <li className="text-neutral-900 font-semibold truncate max-w-xs sm:max-w-md">
              {product.title}
            </li>
          </ol>
        </nav>

        {/* Product Details Block (2 Columns with Scroll Progress & Pinned Left Showcase) */}
        <div
          ref={productBlockRef}
          className="relative bg-white border border-neutral-200/90 rounded-2xl shadow-sm overflow-x-clip p-6 sm:p-8 lg:p-11"
        >
          {/* Scroll-Driven Progress Rail */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
              className="hidden lg:block sticky top-[128px] -mt-6 sm:-mt-8 lg:-mt-11 -mx-6 sm:-mx-8 lg:-mx-11 mb-6 sm:mb-8 h-[3px] bg-gradient-to-r from-[#ffd20a] via-[#FF580D] to-[#1d1d1f] z-20 rounded-full"
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Top-Anchored Sticky Product Image + Concise Description */}
            <div className="lg:col-span-6 lg:sticky lg:top-[140px] lg:self-start space-y-5">
              <div className="relative aspect-square w-full lg:max-h-[min(460px,50vh)] bg-neutral-50/80 border border-neutral-200/90 rounded-2xl overflow-hidden p-6 sm:p-7 flex items-center justify-center group">
                {/* Dynamic Ambient Spotlight Linked to Scroll */}
                {!shouldReduceMotion && (
                  <motion.div
                    style={{ opacity: spotlightOpacity }}
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,210,10,0.22),transparent_68%)]"
                  />
                )}

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`apple-press absolute top-4 right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-sm ${
                    wishlisted
                      ? 'bg-red-50 text-red-600'
                      : 'bg-white/95 text-neutral-500 hover:text-red-500 hover:bg-white'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-600 text-red-600' : ''}`} />
                </button>

                <div className="absolute top-4 left-4 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold flex items-center gap-2 z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{product.inStock ? 'In Stock • Ready to Dispatch' : 'Made to Order'}</span>
                </div>

                {/* Scroll-Linked Showcase Image with Cross-Dissolve on Thumbnail Change */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { scale: imageScale, y: imageY }}
                  className="relative w-full h-full max-h-[400px] will-change-transform"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeImage}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.35, scale: 0.97 }}
                      transition={SPRING_SNAPPY}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={activeImage}
                        alt={`${product.title} view ${activeImageIdx + 1}`}
                        fill
                        priority
                        className="object-contain p-3"
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        unoptimized
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Interactive Thumbnail Strip */}
              {galleryImages.length > 1 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>Product Views &amp; Dimension Charts</span>
                    <span>
                      {activeImageIdx + 1} / {galleryImages.length}
                    </span>
                  </div>
                  <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                    {galleryImages.map((imgSrc, idx) => (
                      <button
                        key={`${imgSrc}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`apple-press relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl border bg-neutral-50 overflow-hidden transition-all cursor-pointer ${
                          activeImageIdx === idx
                            ? 'border-neutral-900 ring-2 ring-neutral-900/20'
                            : 'border-neutral-200 opacity-75 hover:opacity-100'
                        }`}
                        aria-label={`View image ${idx + 1}`}
                      >
                        <Image
                          src={imgSrc}
                          alt={`${product.title} thumbnail ${idx + 1}`}
                          fill
                          className="object-contain p-1.5"
                          sizes="80px"
                          unoptimized
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Concise, Value-Driven Description Block */}
              <div className="bg-[#fafaf8] border border-neutral-200/90 rounded-2xl p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-neutral-200/80">
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1d1d1f] tracking-tight flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-[#FF580D] shrink-0" />
                    <span>Description</span>
                  </h2>
                  {product.hardness && (
                    <span className="text-xs font-bold uppercase tracking-wider bg-[#ffd20a] text-[#111111] px-3 py-1 rounded-full">
                      {product.hardness}
                    </span>
                  )}
                </div>

                <div className="space-y-3.5">
                  {/* Machining Notes */}
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
                      Machining Notes
                    </h3>
                    <p className="text-sm sm:text-[15px] text-neutral-800 leading-relaxed font-medium">
                      {conciseMachiningNote}
                    </p>
                  </div>

                  {/* Product Highlights */}
                  <div className="space-y-2 pt-2.5 border-t border-neutral-200/70">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
                      Product Highlights
                    </h3>
                    <ul className="space-y-2">
                      {valueHighlights.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start gap-2.5 text-[13.5px] text-neutral-700 leading-snug"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-neutral-900">{item.label}:</strong> {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Top-Anchored Scrolling Product Information & Technical Specs */}
            <div className="lg:col-span-6 space-y-7">
              {/* Top Header Block */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded">
                    {product.vendor || 'MK Tooling'}
                  </span>
                  {product.hardness && (
                    <span className="text-[13px] font-bold bg-neutral-900 text-[#ffd20a] px-3 py-1 rounded">
                      {product.hardness}
                    </span>
                  )}
                  {product.flutes && (
                    <span className="text-[13px] font-semibold bg-neutral-100 text-neutral-700 px-3 py-1 rounded">
                      {product.flutes}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-neutral-900 leading-snug">
                  {product.title}
                </h1>

                {product.categories && product.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.categories.map((catName) => {
                      const handle = SUB_COLLECTIONS.find((c) => c.name === catName)?.handle || '';
                      return (
                        <Link
                          key={catName}
                          href={handle ? `/carbide-cutters?category=${handle}` : '/carbide-cutters'}
                          onClick={() => setSelectedCategory(catName)}
                          className="text-xs font-medium text-neutral-600 bg-neutral-100 hover:bg-neutral-200 px-3 py-1 rounded-full transition-colors"
                        >
                          {catName}
                        </Link>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center gap-3 pt-1">
                  <div className="flex items-center gap-1.5 bg-neutral-100 px-3 py-1.5 rounded-md text-sm font-bold text-neutral-800">
                    <Star className="w-4 h-4 fill-[#FBD210] text-[#FBD210]" />
                    <span>{product.rating}</span>
                    <span className="text-neutral-400 font-normal">({product.reviewCount} reviews)</span>
                  </div>
                  <span className="text-sm text-neutral-400">&bull;</span>
                  <span className="text-sm text-neutral-500 font-mono">SKU: {selectedVariant.sku}</span>
                </div>
              </div>

              {/* Price Row */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={SPRING_DEFAULT}
                className="pt-3 pb-5 border-y border-neutral-100"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#2A2B2A]">
                    {selectedVariant.price}
                  </span>
                  {product.wasPrice && (
                    <span className="text-xl text-neutral-400 line-through">
                      {product.wasPrice}
                    </span>
                  )}
                  <span className="text-xs sm:text-[13px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded">
                    Inclusive of all taxes
                  </span>
                </div>
                <p className="text-sm text-neutral-500 mt-1.5">
                  Get computerized GST invoice (HSN 8207) and save 18% on your industrial orders.
                </p>
              </motion.div>

              {/* Variant Picker (Lengths & Sizes) */}
              {product.variants && product.variants.length > 0 && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={SPRING_DEFAULT}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-neutral-900">
                      Select Size / Overall Length:
                    </span>
                    <span className="text-neutral-500 text-xs">
                      {product.variants.length} available options
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
                    {product.variants.map((v) => {
                      const isSelected = selectedVariant.id === v.id;
                      const displayTitle = v.title.includes(' - ')
                        ? v.title.split(' - ').slice(1).join(' - ')
                        : v.title;

                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`apple-press text-left text-sm p-3.5 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                            isSelected
                              ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                              : 'border-neutral-200 bg-white hover:border-neutral-400 text-neutral-800'
                          }`}
                        >
                          <span className="font-semibold line-clamp-1">{displayTitle}</span>
                          <span
                            className={`text-xs mt-1 font-bold ${
                              isSelected ? 'text-amber-300' : 'text-neutral-600'
                            }`}
                          >
                            {v.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Quantity & Action Buttons */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={SPRING_DEFAULT}
                className="space-y-4"
              >
                <div className="space-y-2 pt-1">
                  <span className="text-sm font-bold text-neutral-800">Quantity</span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden h-11">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-11 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors font-bold text-base"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="w-14 text-center text-sm font-bold text-neutral-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-11 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors font-bold text-base"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-neutral-600">
                      Line Total:{' '}
                      <strong className="text-neutral-900 font-bold">
                        ₹{(selectedVariant.numericPrice * quantity).toLocaleString('en-IN')}.00
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="apple-press w-full bg-[#2A2B2A] hover:bg-black text-white text-sm sm:text-base font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 transition-all shadow hover:shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-[18px] h-[18px] text-[#FBB03B]" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="apple-press w-full bg-[#FF580D] hover:bg-[#e04d0b] text-white text-sm sm:text-base font-bold py-4 px-5 rounded-xl flex items-center justify-center gap-2 transition-all shadow hover:shadow-md cursor-pointer"
                    >
                      <Zap className="w-[18px] h-[18px] fill-current" />
                      <span>Buy Now</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="apple-press w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm sm:text-base font-bold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Phone className="w-[18px] h-[18px]" />
                    <span>Inquire with MK Tooling Engineering</span>
                  </button>
                </div>
              </motion.div>

              {/* Full Technical Specifications Table with Staggered Scroll Reveal */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={SPRING_DEFAULT}
                className="pt-6 border-t border-neutral-100 space-y-3.5"
              >
                <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                  <Wrench className="w-[18px] h-[18px] text-amber-600" />
                  <span>Technical Specifications</span>
                </h2>
                <div className="border border-neutral-200 rounded-xl overflow-hidden text-sm">
                  {(product.specs || []).map((spec, idx) => (
                    <motion.div
                      key={spec.label}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        ...SPRING_SNAPPY,
                        delay: shouldReduceMotion ? 0 : Math.min(idx * 0.03, 0.24),
                      }}
                      className={`grid grid-cols-12 p-3.5 border-b last:border-b-0 border-neutral-200 ${
                        idx % 2 === 0 ? 'bg-neutral-50' : 'bg-white'
                      }`}
                    >
                      <span className="col-span-5 text-neutral-500 font-medium">{spec.label}</span>
                      <span className="col-span-7 font-bold text-neutral-900">{spec.value}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={SPRING_DEFAULT}
            className="pt-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
                  Similar Cutters from MK Tooling
                </h2>
                <p className="text-sm text-neutral-500 mt-1">
                  Explore other precision carbide endmills, ballnoses, and specialty tools.
                </p>
              </div>
              <Link href="/carbide-cutters" className="text-sm font-bold text-[#FF580D] hover:underline">
                View all {PRODUCTS.length} cutters ↗
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} viewMode="grid" />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
