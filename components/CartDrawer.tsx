'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  BadgePercent,
  ChevronRight,
  ChevronUp,
  ReceiptText,
  CheckCircle2,
} from 'lucide-react';
import { PRODUCTS, Product, ProductVariant } from '@/lib/jaibros-data';
import { SPRING_DEFAULT, SPRING_SNAPPY, projectVelocity } from '@/lib/apple-motion';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

// Heavy, weighted Apple-style spring for smooth swipe-up / swipe-down Estimated Total sheet
const SPRING_HEAVY = {
  type: 'spring' as const,
  mass: 1.35,
  stiffness: 210,
  damping: 28,
};

function BrandedShoppingBagIllustration() {
  return (
    <svg
      viewBox="0 0 260 210"
      className="w-52 h-42 sm:w-56 sm:h-46 select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MK Tooling Shopping Bag"
    >
      <defs>
        <linearGradient id="bagShadow" x1="168" y1="162" x2="248" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#d1d5db" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bagFront" x1="48" y1="54" x2="170" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fafafa" />
          <stop offset="100%" stopColor="#ededf0" />
        </linearGradient>
        <linearGradient id="bagSide" x1="164" y1="58" x2="196" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e4e4e7" />
          <stop offset="55%" stopColor="#d4d4d8" />
          <stop offset="100%" stopColor="#bcbcc2" />
        </linearGradient>
        <linearGradient id="bagInterior" x1="65" y1="45" x2="168" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#3f3f46" />
        </linearGradient>
      </defs>

      <polygon points="164,174 246,144 214,126 168,154" fill="url(#bagShadow)" />
      <ellipse cx="118" cy="176" rx="58" ry="8" fill="#000000" fillOpacity="0.06" />

      <path
        d="M92 50 C92 31, 134 31, 134 50"
        stroke="#52525b"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      <polygon points="62,48 166,42 184,54 48,60" fill="url(#bagInterior)" />
      <polygon points="166,42 184,54 196,154 170,174" fill="url(#bagSide)" stroke="#d4d4d8" strokeWidth="1" />
      <line x1="175" y1="48" x2="184" y2="164" stroke="#a1a1aa" strokeWidth="0.9" strokeOpacity="0.45" />

      <polygon
        points="48,60 166,42 170,174 36,162"
        fill="url(#bagFront)"
        stroke="#e4e4e7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      <circle cx="80" cy="70" r="2.6" fill="#27272a" />
      <circle cx="128" cy="64" r="2.6" fill="#27272a" />
      <path
        d="M80 70 C80 100, 128 96, 128 64"
        stroke="#18181b"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M81 70 C81 97, 127 93, 127 64"
        stroke="#71717a"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      <g transform="translate(103, 124) rotate(-6) skewX(-3)">
        <rect x="-46" y="-16" width="92" height="28" rx="4" fill="#ffffff" fillOpacity="0.65" />
        <text
          x="0"
          y="-1"
          textAnchor="middle"
          fontFamily="var(--font-heading-family), 'DM Sans', sans-serif"
          fontWeight="900"
          fontSize="13.5"
          letterSpacing="0.8"
          fill="#111111"
        >
          MK TOOLING
        </text>
        <rect x="-26" y="4" width="52" height="2.6" rx="1.3" fill="#ffd20a" />
        <text
          x="0"
          y="14"
          textAnchor="middle"
          fontFamily="var(--font-heading-family), 'DM Sans', sans-serif"
          fontWeight="700"
          fontSize="6.5"
          letterSpacing="1.3"
          fill="#52525b"
        >
          CARBIDE CUTTERS
        </text>
      </g>
    </svg>
  );
}

function PaymentBadgeCluster() {
  return (
    <div className="flex items-center -space-x-1.5" aria-hidden="true">
      <span className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center text-[7px] font-black text-[#00baf2] shadow-2xs">
        Paytm
      </span>
      <span className="w-7 h-7 rounded-full bg-[#5f259f] border border-white flex items-center justify-center text-[11px] font-bold text-white shadow-2xs">
        पे
      </span>
      <span className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center text-[9px] font-black text-[#4285F4] shadow-2xs">
        G
      </span>
      <span className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center shadow-2xs">
        <span className="w-3 h-3 bg-gradient-to-tr from-[#097939] to-[#ff6f00] rotate-45 rounded-[1px]" />
      </span>
    </div>
  );
}

function formatVariantLabel(variantTitle: string, productTitle: string): string {
  if (variantTitle.includes(' - ')) {
    return variantTitle.split(' - ').slice(1).join(' - ').trim();
  }
  if (variantTitle.trim().toLowerCase() === productTitle.trim().toLowerCase()) {
    return 'Standard Size';
  }
  return variantTitle;
}

function formatCurrencyWhole(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function CartDrawer() {
  const router = useRouter();
  const { user, requireAuthForAction } = useAuth();
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    openChooseOptionsModal,
    selectedProductForModal,
    closeChooseOptionsModal,
  } = useCart();

  // In-drawer Choose Options state
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [optionQty, setOptionQty] = useState(1);
  const [addedBannerVisible, setAddedBannerVisible] = useState(false);
  const bannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cart Coupon & Breakdown sheet state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);

  const upsellCarouselRef = useRef<HTMLDivElement>(null);

  const discountOnMrp = 0;
  const couponDiscount = appliedCoupon ? 100 : 0;
  const convenienceFee = 0;
  const grandTotal = Math.max(0, cartSubtotal - discountOnMrp - couponDiscount + convenienceFee);

  // Carbide cutter recommendations excluding items already in cart
  const recommendedCutters = useMemo<Product[]>(() => {
    const inCartIds = new Set(cart.map((c) => c.productId));
    return PRODUCTS.filter((p) => !inCartIds.has(p.id) && p.inStock).slice(0, 8);
  }, [cart]);

  // Reset in-drawer option state cleanly whenever a product is opened for option selection
  useEffect(() => {
    setSelectedVariant(null);
    setOptionQty(1);
    setAddedBannerVisible(false);
    if (bannerTimerRef.current) {
      clearTimeout(bannerTimerRef.current);
      bannerTimerRef.current = null;
    }
  }, [selectedProductForModal]);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    };
  }, []);

  const closeDrawerCompletely = () => {
    setIsCartOpen(false);
    closeChooseOptionsModal();
    setAddedBannerVisible(false);
    setIsBreakdownOpen(false);
    if (bannerTimerRef.current) {
      clearTimeout(bannerTimerRef.current);
      bannerTimerRef.current = null;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawerCompletely();
    };
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (!cleanCode) return;

    if (cleanCode === 'MK100' || cleanCode === 'ALFA100' || cleanCode === 'FIRST100') {
      setAppliedCoupon(cleanCode);
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError('Invalid code. Try MK100');
    }
  };

  const handleDrawerAddToCart = () => {
    if (!selectedProductForModal || !selectedVariant) return;
    addToCart(selectedProductForModal, selectedVariant, optionQty, {
      openDrawer: false,
      showGlobalToast: false,
    });
    setAddedBannerVisible(true);
    if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = setTimeout(() => {
      setAddedBannerVisible(false);
      bannerTimerRef.current = null;
    }, 2000);
  };

  const handleDrawerBuyNow = () => {
    if (!selectedProductForModal || !selectedVariant) return;
    requireAuthForAction(() => {
      addToCart(selectedProductForModal, selectedVariant, optionQty, {
        openDrawer: false,
        showGlobalToast: false,
      });
      const customerInfo = user
        ? `\nCustomer: ${user.name} (${user.phone})${user.companyName ? `\nCompany: ${user.companyName}` : ''}${user.gstin ? `\nGSTIN: ${user.gstin}` : ''}`
        : '';
      const message = encodeURIComponent(
        `Hello MK Tooling, I want to purchase:\n` +
          `- ${selectedProductForModal.title} (${formatVariantLabel(selectedVariant.title, selectedProductForModal.title)}) x ${optionQty} = ₹${(
            selectedVariant.numericPrice * optionQty
          ).toLocaleString('en-IN')}\n` +
          `- SKU: ${selectedVariant.sku}` +
          customerInfo
      );
      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
      closeDrawerCompletely();
    });
  };

  const handleProceedCheckout = () => {
    requireAuthForAction(() => {
      const customerInfo = user
        ? `\nCustomer: ${user.name} (${user.phone})${user.companyName ? `\nCompany: ${user.companyName}` : ''}${user.gstin ? `\nGSTIN: ${user.gstin}` : ''}`
        : '';
      const message = encodeURIComponent(
        `Hello MK Tooling, I want to place an order for:\n` +
          cart
            .map(
              (c) =>
                `- ${c.title} (${formatVariantLabel(c.variant.title, c.title)}) x ${c.quantity} = ₹${
                  c.numericPrice * c.quantity
                }`
            )
            .join('\n') +
          (appliedCoupon ? `\nCoupon Discount (${appliedCoupon}): -₹${couponDiscount}` : '') +
          `\nGrand Total: ₹${grandTotal}` +
          customerInfo
      );
      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
    });
  };

  const activeOptionPrice = selectedVariant?.numericPrice || selectedProductForModal?.numericPrice || 0;
  const basePrice = Math.floor(activeOptionPrice / 1.18);
  const gstAmount = Math.max(0, Math.round(activeOptionPrice) - basePrice);
  const optionImage =
    selectedVariant &&
    selectedProductForModal?.images &&
    selectedProductForModal.images.length > 1
      ? selectedProductForModal.images[1]
      : selectedProductForModal?.image || '';

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Dimming Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={closeDrawerCompletely}
          />

          <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={SPRING_DEFAULT}
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0 }}
              dragElastic={{ left: 0.12, right: 0.5 }}
              onDragEnd={(_, info) => {
                const projected = info.offset.x + projectVelocity(info.velocity.x, 0.99);
                if (projected > 160 || info.offset.x > 110) {
                  closeDrawerCompletely();
                }
              }}
              className="w-screen max-w-[480px] bg-white rounded-l-[18px] shadow-[0_24px_80px_rgba(0,0,0,0.22)] flex flex-col overflow-hidden touch-pan-y"
            >
              {selectedProductForModal ? (
                /* ================= IN-DRAWER CHOOSE OPTIONS VIEW ================= */
                <>
                  {/* Header: Choose options */}
                  <div className="px-7 pt-6 pb-5 border-b border-[#e5e5e5] flex items-center justify-between bg-white sticky top-0 z-10">
                    <h2 className="font-heading text-[22px] font-bold text-[#2a2b2a] tracking-[-0.01em] leading-none">
                      Choose options
                    </h2>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      transition={SPRING_SNAPPY}
                      onClick={closeDrawerCompletely}
                      className="p-1.5 text-[#2a2b2a] hover:text-black hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
                      aria-label="Close choose options"
                    >
                      <X className="w-6 h-6 stroke-[1.5]" />
                    </motion.button>
                  </div>

                  {/* Scrollable Options Body */}
                  <div className="flex-1 overflow-y-auto px-7 pt-6 pb-6 space-y-6">
                    {/* Top Two-Column Product Summary */}
                    <div className="flex gap-5 items-start">
                      <div className="relative w-[148px] h-[184px] shrink-0 bg-[#f7f7f8] border border-[#e5e5e5] rounded-[10px] overflow-hidden p-2">
                        <Image
                          src={optionImage}
                          alt={selectedProductForModal.title}
                          fill
                          className="object-contain p-1"
                          sizes="148px"
                          unoptimized
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-[13px] font-normal text-[#2a2b2a]/85 leading-[1.4] truncate">
                          {selectedProductForModal.vendor || 'MK Tooling'}
                          {selectedVariant ? `  |  SKU: ${selectedVariant.sku}` : ''}
                        </p>

                        <h3 className="font-heading text-[18px] font-bold text-[#2a2b2a] leading-[1.35] mt-2">
                          {selectedProductForModal.title}
                        </h3>

                        <div className="border-t border-[#e5e5e5] my-3.5" />

                        <div className="space-y-0.5">
                          <div className="flex items-baseline flex-wrap gap-1.5">
                            <span className="font-sans text-[20px] font-normal text-[#111111]">
                              ₹ {activeOptionPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                            <span className="font-sans text-[13px] font-normal text-[#3a3a3a]">
                              (Incl. of all taxes)
                            </span>
                          </div>
                          <p className="font-sans text-[14px] font-normal text-[#3a3a3a]">
                            <strong className="text-[22px] font-bold text-[#111111]">
                              ₹ {basePrice.toLocaleString('en-IN')}
                            </strong>{' '}
                            + ₹ {gstAmount.toLocaleString('en-IN')} GST
                          </p>
                        </div>

                        <div className="mt-3.5">
                          <Link
                            href={selectedProductForModal.url}
                            onClick={closeDrawerCompletely}
                            className="inline-block font-sans text-[14px] font-normal text-[#111111] underline underline-offset-4 hover:text-[#FF580D] transition-colors"
                          >
                            View details
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Dynamic Option Pills */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-[14px] font-bold text-[#2a2b2a]">
                          {selectedProductForModal.optionName || 'Size'}
                        </span>
                        {!selectedVariant && (
                          <span className="font-sans text-xs text-neutral-500">
                            Select an option
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {(selectedProductForModal.variants?.length
                          ? selectedProductForModal.variants
                          : [
                              {
                                id: 0,
                                title: 'Standard Size',
                                price: selectedProductForModal.price,
                                numericPrice: selectedProductForModal.numericPrice,
                                sku: `MK-${selectedProductForModal.id}`,
                                available: selectedProductForModal.inStock,
                              },
                            ]
                        ).map((variant) => {
                          const label = formatVariantLabel(variant.title, selectedProductForModal.title);
                          const isSelected = selectedVariant?.id === variant.id;
                          const isUnavailable = variant.available === false;

                          return (
                            <motion.button
                              key={variant.id}
                              type="button"
                              disabled={isUnavailable}
                              whileTap={isUnavailable ? undefined : { scale: 0.96 }}
                              transition={SPRING_SNAPPY}
                              onClick={() => setSelectedVariant(variant)}
                              className={`relative rounded-full px-5 py-2.5 font-sans text-[14px] font-bold border transition-all overflow-hidden ${
                                isUnavailable
                                  ? 'border-[#e5e5e5] bg-[#f5f5f5] text-[#555555] cursor-not-allowed'
                                  : isSelected
                                  ? 'border-[#000000] bg-[#000000] text-white cursor-pointer'
                                  : 'border-[#d4d4d8] bg-white text-[#111111] hover:border-[#000000] cursor-pointer'
                              }`}
                            >
                              <span className="relative z-10">{label}</span>
                              {isUnavailable && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0"
                                  style={{
                                    background:
                                      'linear-gradient(to top right, transparent calc(50% - 1px), #dc2626 50%, transparent calc(50% + 1px))',
                                  }}
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Product Attributes Summary */}
                    <div className="pt-4 border-t border-[#efefef] grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
                      {selectedProductForModal.hardness && (
                        <div>
                          <span className="text-neutral-400 font-medium">Hardness: </span>
                          <span className="font-semibold text-[#2a2b2a]">
                            {selectedProductForModal.hardness}
                          </span>
                        </div>
                      )}
                      {selectedProductForModal.flutes && (
                        <div>
                          <span className="text-neutral-400 font-medium">Flutes: </span>
                          <span className="font-semibold text-[#2a2b2a]">
                            {selectedProductForModal.flutes}
                          </span>
                        </div>
                      )}
                      {selectedProductForModal.coating && (
                        <div>
                          <span className="text-neutral-400 font-medium">Coating: </span>
                          <span className="font-semibold text-[#2a2b2a]">
                            {selectedProductForModal.coating}
                          </span>
                        </div>
                      )}
                      {selectedProductForModal.shankDiameter && (
                        <div>
                          <span className="text-neutral-400 font-medium">Shank: </span>
                          <span className="font-semibold text-[#2a2b2a]">
                            {selectedProductForModal.shankDiameter}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Confirmation Banner (Auto-Dismisses after 2 seconds) */}
                  <AnimatePresence>
                    {addedBannerVisible && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={SPRING_SNAPPY}
                        className="bg-[#e6f4ea] border-t border-[#cbe8d2] px-7 py-4 flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#1e7e34] shrink-0 mt-0.5 fill-[#1e7e34] stroke-white" />
                        <div className="space-y-0.5">
                          <p className="text-[14.5px] font-bold text-[#1e7e34]">
                            Item added to your cart.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setAddedBannerVisible(false);
                              if (bannerTimerRef.current) clearTimeout(bannerTimerRef.current);
                              closeChooseOptionsModal();
                            }}
                            className="text-[13px] font-semibold text-[#1e7e34] underline underline-offset-4 hover:text-[#14532d] cursor-pointer"
                          >
                            View cart
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Sticky Action Footer */}
                  <div className="border-t border-[#e5e5e5] px-7 py-5 bg-white space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex items-center justify-between border border-[#111111]/80 rounded-full h-[50px] px-2.5 w-[132px] bg-white transition-opacity ${
                          !selectedVariant ? 'opacity-45 pointer-events-none' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOptionQty(Math.max(1, optionQty - 1))}
                          className="w-8 h-full flex items-center justify-center text-[#111111] hover:text-black cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-[15px] font-medium text-[#111111] select-none">
                          {optionQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setOptionQty(optionQty + 1)}
                          className="w-8 h-full flex items-center justify-center text-[#111111] hover:text-black cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <motion.button
                        type="button"
                        disabled={!selectedVariant}
                        whileTap={selectedVariant ? { scale: 0.97 } : undefined}
                        transition={SPRING_SNAPPY}
                        onClick={handleDrawerAddToCart}
                        className={`flex-1 h-[50px] rounded-full font-sans text-[15px] font-bold border transition-all ${
                          selectedVariant
                            ? 'border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer'
                            : 'border-[#d4d4d8] bg-white text-[#9ca3af] cursor-not-allowed'
                        }`}
                      >
                        {selectedVariant ? 'Add to Cart' : 'Make Selection'}
                      </motion.button>
                    </div>

                    <div
                      className={`flex items-stretch h-[50px] rounded-full overflow-hidden transition-opacity ${
                        !selectedVariant ? 'opacity-55' : ''
                      }`}
                    >
                      <button
                        type="button"
                        disabled={!selectedVariant}
                        onClick={handleDrawerBuyNow}
                        className={`flex-1 font-sans text-[15px] font-bold transition-colors ${
                          selectedVariant
                            ? 'bg-[#ffd20a] hover:bg-[#f0c400] text-[#111111] cursor-pointer'
                            : 'bg-[#ffd20a]/65 text-neutral-600 cursor-not-allowed'
                        }`}
                      >
                        Buy it now
                      </button>
                      <button
                        type="button"
                        disabled={!selectedVariant}
                        onClick={handleDrawerBuyNow}
                        className="w-[56px] bg-[#0f5132] hover:bg-[#0b3d26] text-white flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                        aria-label="Order via WhatsApp"
                        title="Order via WhatsApp"
                      >
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* ================= YOUR CART VIEW (Exact Reference Layout) ================= */
                <>
                  {/* Top Header Row: YOUR CART (count) + Close */}
                  <div className="px-6 py-4 flex items-center justify-between bg-white sticky top-0 z-10 border-b border-[#efefef]">
                    <div className="flex items-baseline gap-1.5">
                      <h2 className="font-heading text-[16px] font-bold uppercase tracking-[0.04em] text-[#111111]">
                        YOUR CART
                      </h2>
                      {cartCount > 0 && (
                        <span className="font-sans text-[15px] font-normal text-[#111111]">
                          ({cartCount})
                        </span>
                      )}
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      transition={SPRING_SNAPPY}
                      onClick={closeDrawerCompletely}
                      className="p-1.5 text-[#111111] hover:text-black hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
                      aria-label="Close cart"
                    >
                      <X className="w-6 h-6 stroke-[1.6]" />
                    </motion.button>
                  </div>

                  {/* Yellow "Highest Quality" Banner matching reference */}
                  {cart.length > 0 && (
                    <div className="bg-[#ffd20a] text-[#111111] py-2.5 px-4 text-center font-heading text-[14.5px] font-bold tracking-tight">
                      Highest Quality
                    </div>
                  )}

                  {/* Scrollable Cart Body */}
                  <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col">
                    {cart.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4">
                        <div className="mb-3">
                          <BrandedShoppingBagIllustration />
                        </div>

                        <h3 className="font-heading text-[20px] font-bold text-[#111111] tracking-tight">
                          Nothing in your cart!
                        </h3>
                        <p className="text-[15px] text-neutral-500 mt-1.5 mb-6">
                          Browse our collection and products
                        </p>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          transition={SPRING_SNAPPY}
                          onClick={() => {
                            closeDrawerCompletely();
                            router.push('/carbide-cutters');
                          }}
                          className="bg-black hover:bg-neutral-800 text-white text-[15px] font-semibold px-8 py-3.5 rounded-[10px] transition-colors shadow-xs cursor-pointer"
                        >
                          Shop Now
                        </motion.button>
                      </div>
                    ) : (
                      <div className="space-y-4 pb-2">
                        {/* Unified Soft Gray Rounded Cart Items Card */}
                        <div className="bg-[#f4f5f7] rounded-[14px] px-4 py-1 divide-y divide-[#e4e6ea]">
                          <AnimatePresence initial={false}>
                            {cart.map((item) => (
                              <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 24 }}
                                transition={SPRING_SNAPPY}
                                className="py-4 flex items-start gap-4"
                              >
                                <div className="relative w-20 h-20 rounded-[10px] bg-white border border-[#e5e7eb] shrink-0 overflow-hidden">
                                  <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain p-1.5"
                                    sizes="80px"
                                    unoptimized
                                  />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <Link
                                      href={`/products/${item.productId}`}
                                      onClick={closeDrawerCompletely}
                                      className="font-sans text-[14.5px] font-semibold text-[#111111] leading-[1.35] line-clamp-2 hover:text-[#FF580D] transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                    <span className="font-sans text-[15px] font-bold text-[#111111] shrink-0">
                                      {formatCurrencyWhole(item.numericPrice * item.quantity)}
                                    </span>
                                  </div>

                                  <p className="font-sans text-[13px] font-normal text-[#71717a] mt-0.5 uppercase truncate">
                                    {formatVariantLabel(item.variant.title, item.title)}
                                  </p>

                                  <div className="mt-3 flex items-center gap-2.5">
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(item.id)}
                                      className="w-9 h-9 rounded-[8px] border border-[#e2e4e8] bg-white text-[#52525b] hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer apple-press"
                                      title="Remove item"
                                      aria-label="Remove item"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>

                                    <div className="h-9 rounded-[8px] border border-[#e2e4e8] bg-white px-2 flex items-center gap-3.5">
                                      <button
                                        type="button"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="w-5 h-5 flex items-center justify-center text-[#52525b] hover:text-black cursor-pointer"
                                        aria-label="Decrease quantity"
                                      >
                                        <Minus className="w-3.5 h-3.5" />
                                      </button>
                                      <span className="text-[14px] font-semibold text-[#111111] min-w-[16px] text-center select-none">
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="w-5 h-5 flex items-center justify-center text-[#52525b] hover:text-black cursor-pointer"
                                        aria-label="Increase quantity"
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>

                        {/* Coupon Input Card */}
                        <div className="rounded-[14px] border border-[#e5e7eb] bg-white px-4 py-3.5">
                          {appliedCoupon ? (
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2 text-[#16a34a] font-semibold">
                                <BadgePercent className="w-[18px] h-[18px] shrink-0" />
                                <span>
                                  Coupon <strong>{appliedCoupon}</strong> (-₹{couponDiscount})
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setAppliedCoupon(null)}
                                className="text-neutral-500 hover:text-red-600 font-medium cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <form onSubmit={handleApplyCoupon}>
                              <div className="flex items-center gap-2.5">
                                <BadgePercent className="w-[18px] h-[18px] text-[#52525b] shrink-0" />
                                <input
                                  type="text"
                                  value={couponCode}
                                  onChange={(e) => {
                                    setCouponCode(e.target.value);
                                    if (couponError) setCouponError('');
                                  }}
                                  placeholder="Enter coupon code"
                                  className="flex-1 bg-transparent font-sans text-[14.5px] text-[#111111] placeholder-[#8e8e93] focus:outline-none"
                                />
                                {couponCode.trim().length > 0 && (
                                  <button
                                    type="submit"
                                    className="text-sm font-bold text-[#111111] hover:text-[#FF580D] px-2 py-1 cursor-pointer"
                                  >
                                    Apply
                                  </button>
                                )}
                              </div>
                              {couponError && (
                                <p className="text-xs text-red-600 mt-1.5 pl-7">{couponError}</p>
                              )}
                            </form>
                          )}
                        </div>

                        {/* "You might also like" Horizontal Recommendations Card */}
                        {recommendedCutters.length > 0 && (
                          <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-4 relative">
                            <div className="mb-3.5">
                              <h3 className="inline-block font-heading text-[14.5px] font-bold text-[#111111] pb-1 border-b-2 border-[#111111]">
                                You might also like
                              </h3>
                            </div>

                            <div className="relative">
                              <div
                                ref={upsellCarouselRef}
                                className="flex gap-3.5 overflow-x-auto scrollbar-none pb-1 pr-6"
                              >
                                {recommendedCutters.map((rec) => (
                                  <div
                                    key={rec.id}
                                    className="w-[205px] shrink-0 pr-3.5 border-r last:border-r-0 border-[#efefef] flex flex-col justify-between"
                                  >
                                    <div className="flex items-start gap-2.5">
                                      <div className="relative w-[72px] h-[72px] rounded-[8px] border border-[#e5e7eb] bg-[#f8f8fa] shrink-0 overflow-hidden">
                                        <Image
                                          src={rec.image}
                                          alt={rec.title}
                                          fill
                                          className="object-contain p-1"
                                          sizes="72px"
                                          unoptimized
                                        />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <Link
                                          href={rec.url}
                                          onClick={closeDrawerCompletely}
                                          className="font-sans text-[13px] font-medium text-[#111111] leading-snug line-clamp-2 hover:text-[#FF580D] transition-colors"
                                        >
                                          {rec.title}
                                        </Link>
                                        <p className="font-sans text-[14px] font-bold text-[#111111] mt-1">
                                          {formatCurrencyWhole(rec.numericPrice)}
                                        </p>
                                      </div>
                                    </div>

                                    <motion.button
                                      type="button"
                                      whileTap={{ scale: 0.96 }}
                                      transition={SPRING_SNAPPY}
                                      onClick={() => openChooseOptionsModal(rec)}
                                      className="mt-3 w-full py-2 rounded-[10px] border-[1.25px] border-[#111111] bg-white hover:bg-[#111111] hover:text-white text-[#111111] font-sans text-[13px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                    >
                                      <Plus className="w-4 h-4" />
                                      <span>ADD</span>
                                    </motion.button>
                                  </div>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  upsellCarouselRef.current?.scrollBy({ left: 215, behavior: 'smooth' })
                                }
                                className="absolute right-0 top-8 w-8 h-8 rounded-full bg-white border border-[#e5e7eb] shadow-md flex items-center justify-center text-[#111111] hover:bg-neutral-50 cursor-pointer"
                                aria-label="Next recommended cutter"
                              >
                                <ChevronRight className="w-[18px] h-[18px]" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Empty Cart Footer */}
                  {cart.length === 0 && (
                    <div className="py-4 px-6 text-center text-xs text-[#8e8e93] font-medium border-t border-neutral-100 bg-white">
                      Powered by MK TOOLING &bull; 18% GST Invoice
                    </div>
                  )}

                  {/* Filled Cart Bottom Checkout Sheet with Heavy Swipe-Up / Swipe-Down Animation */}
                  {cart.length > 0 && (
                    <div className="bg-white sticky bottom-0 z-20 shadow-[0_-8px_28px_rgba(0,0,0,0.06)]">
                      {/* Slim Yellow "Secure checkout" Strip */}
                      <div className="bg-[#ffd20a] text-[#111111] py-2 text-center font-heading text-[12.5px] font-bold tracking-tight">
                        Secure checkout
                      </div>

                      {/* Tappable "Estimated total" Strip */}
                      <button
                        type="button"
                        onClick={() => setIsBreakdownOpen((prev) => !prev)}
                        aria-expanded={isBreakdownOpen}
                        className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-neutral-50/70 transition-colors cursor-pointer select-none"
                      >
                        <span className="flex items-center gap-2 text-[15.5px] font-semibold text-[#111111]">
                          <ReceiptText className="w-[18px] h-[18px] text-[#8e8e93] shrink-0" />
                          <span>Estimated total</span>
                        </span>

                        <span className="flex items-center gap-2">
                          <span className="font-sans text-[19px] font-extrabold text-[#111111] tracking-tight">
                            {formatCurrencyWhole(grandTotal)}
                          </span>
                          <motion.span
                            animate={{ rotate: isBreakdownOpen ? 180 : 0 }}
                            transition={SPRING_HEAVY}
                            className="text-[#111111] flex items-center"
                          >
                            <ChevronUp className="w-[18px] h-[18px] stroke-[2]" />
                          </motion.span>
                        </span>
                      </button>

                      {/* Heavy Fluid Swipe-Up / Swipe-Down Price Breakdown Sheet */}
                      <AnimatePresence initial={false}>
                        {isBreakdownOpen && (
                          <motion.div
                            key="cart-breakdown-sheet"
                            initial={{ height: 0, opacity: 0, y: 20 }}
                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: 20 }}
                            transition={SPRING_HEAVY}
                            drag="y"
                            dragDirectionLock
                            dragConstraints={{ top: 0, bottom: 80 }}
                            dragElastic={{ top: 0.05, bottom: 0.35 }}
                            onDragEnd={(_, info) => {
                              if (info.offset.y > 35 || info.velocity.y > 180) {
                                setIsBreakdownOpen(false);
                              }
                            }}
                            className="overflow-hidden bg-white border-t border-[#f0f0f2] touch-pan-x"
                          >
                            <div className="px-6 pt-3 pb-4 space-y-2.5 text-[14.5px]">
                              <div className="flex items-center justify-between text-[#2a2b2a]">
                                <span>Total MRP</span>
                                <span className="font-medium text-[#111111]">
                                  {formatCurrencyWhole(cartSubtotal)}
                                </span>
                              </div>

                              <div className="flex items-center justify-between text-[#2a2b2a]">
                                <span>Delivery fee</span>
                                <span className="text-[#2a2b2a]">To be calculated</span>
                              </div>

                              <div className="flex items-center justify-between text-[#2a2b2a]">
                                <span>Discount on MRP</span>
                                <span className="font-medium text-[#16a34a]">
                                  {formatCurrencyWhole(discountOnMrp)}
                                </span>
                              </div>

                              <div className="flex items-center justify-between text-[#2a2b2a]">
                                <span>Coupon discount</span>
                                <span className="font-medium text-[#16a34a]">
                                  {couponDiscount > 0
                                    ? `-${formatCurrencyWhole(couponDiscount)}`
                                    : formatCurrencyWhole(0)}
                                </span>
                              </div>

                              <div className="flex items-center justify-between text-[#2a2b2a]">
                                <span>Convenience Fee</span>
                                <span className="font-medium text-[#16a34a]">
                                  {formatCurrencyWhole(convenienceFee)}
                                </span>
                              </div>

                              <div className="pt-2.5 mt-1 border-t border-[#e5e7eb] flex items-center justify-between text-[15.5px] font-semibold text-[#111111]">
                                <span>Grand total</span>
                                <span className="font-bold">{formatCurrencyWhole(grandTotal)}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Proceed Button + Payment Icons + Branded Attribution */}
                      <div className="px-6 pb-4 space-y-3">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_SNAPPY}
                          onClick={handleProceedCheckout}
                          className="w-full h-[52px] bg-black hover:bg-neutral-900 text-white rounded-[12px] px-5 flex items-center justify-between shadow-sm transition-colors cursor-pointer"
                        >
                          <span className="font-sans text-[16.5px] font-bold">Proceed</span>
                          <PaymentBadgeCluster />
                        </motion.button>

                        <p className="text-center text-xs text-[#8e8e93] font-medium">
                          Powered by <strong className="font-bold text-[#71717a]">MK TOOLING</strong>
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.aside>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
