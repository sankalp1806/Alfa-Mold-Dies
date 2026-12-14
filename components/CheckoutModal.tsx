'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  BadgePercent,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  FileText,
  Lock,
  MapPin,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { SPRING_DEFAULT, SPRING_SNAPPY } from '@/lib/apple-motion';
import { CheckoutLineItem, useCart } from './CartContext';
import { useAuth } from './AuthContext';

type CheckoutStep = 'loading' | 'phone' | 'address' | 'payment' | 'success';
type PaymentMethod = 'upi' | 'card' | 'cod';

interface CompletedOrderDetails {
  orderId: string;
  placedAt: string;
  items: CheckoutLineItem[];
  totalItemsCount: number;
  subtotal: number;
  couponCode: string | null;
  couponDiscount: number;
  shippingFee: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  fullName: string;
  phone: string;
  streetAddress: string;
  cityState: string;
  pincode: string;
  wantGstInvoice: boolean;
  companyName: string;
  gstin: string;
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  upi: 'UPI Instant Pay',
  card: 'Cards & Net Banking',
  cod: 'Cash on Delivery (COD)',
};

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function SplashLoaderLogo() {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <motion.svg
        viewBox="0 0 64 64"
        className="w-16 h-16"
        fill="none"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <linearGradient id="mkCheckoutGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="50%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
        <path
          d="M22 14C14.8 14 10 19.6 10 26.5C10 34.5 18 40 26 40C33.5 40 37 33.5 41 28.5C44.5 24 47.5 21 51 21C54.5 21 56 24 56 27.5C56 34 50.5 40 43.5 40C37.5 40 33.5 35.5 30 31"
          stroke="url(#mkCheckoutGrad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 50C49.2 50 54 44.4 54 37.5C54 29.5 46 24 38 24C30.5 24 27 30.5 23 35.5C19.5 40 16.5 43 13 43C9.5 43 8 40 8 36.5C8 30 13.5 24 20.5 24"
          stroke="#99f6e4"
          strokeOpacity="0.65"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

function IndiaFlagIcon() {
  return (
    <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="5.33" y="0" fill="#FF9933" />
      <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
      <rect width="24" height="5.33" y="10.67" fill="#138808" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
      <circle cx="12" cy="8" r="0.4" fill="#000080" />
    </svg>
  );
}

export default function CheckoutModal() {
  const shouldReduceMotion = useReducedMotion();
  const { user, login } = useAuth();
  const {
    isCheckoutOpen,
    checkoutItems,
    checkoutSource,
    checkoutInitialCoupon,
    closeCheckoutModal,
    clearCart,
    setIsCartOpen,
    closeChooseOptionsModal,
    showToast,
  } = useCart();

  const [step, setStep] = useState<CheckoutStep>('loading');
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [isProceeding, setIsProceeding] = useState(false);
  const [keepPosted, setKeepPosted] = useState(true);

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  // Address & GST state
  const [fullName, setFullName] = useState('');
  const [pincode, setPincode] = useState('');
  const [cityState, setCityState] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [wantGstInvoice, setWantGstInvoice] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [addressError, setAddressError] = useState('');

  // Payment & Confirmation state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [orderId, setOrderId] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrderDetails | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  const wasOpenRef = useRef(false);
  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const proceedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize state only when the modal transitions from closed to open
  useEffect(() => {
    if (!isCheckoutOpen) {
      wasOpenRef.current = false;
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
        loadingTimerRef.current = null;
      }
      if (proceedTimerRef.current) {
        clearTimeout(proceedTimerRef.current);
        proceedTimerRef.current = null;
      }
      return;
    }

    if (wasOpenRef.current) return;
    wasOpenRef.current = true;

    setIsSummaryOpen(false);
    setPhoneError('');
    setAddressError('');
    setCouponError('');
    setIsProceeding(false);
    setIsPlacingOrder(false);
    setCopiedOrderId(false);
    setOrderId('');
    setCompletedOrder(null);
    setAppliedCoupon(checkoutInitialCoupon || null);

    if (user) {
      const digitsOnly = user.phone.replace(/\D/g, '').slice(-10);
      if (digitsOnly.length === 10) setPhone(digitsOnly);
      if (user.name && user.name !== 'Customer') setFullName(user.name);
      if (user.companyName && user.companyName !== 'Manufacturing Partner') {
        setCompanyName(user.companyName);
        setWantGstInvoice(true);
      }
      if (user.gstin) {
        setGstin(user.gstin);
        setWantGstInvoice(true);
      }
    }

    if (shouldReduceMotion) {
      setStep('phone');
      return;
    }

    setStep('loading');
    loadingTimerRef.current = setTimeout(() => {
      setStep('phone');
      loadingTimerRef.current = null;
    }, 850);
  }, [isCheckoutOpen, checkoutInitialCoupon, user, shouldReduceMotion]);

  // Body scroll lock while modal is open
  useEffect(() => {
    if (!isCheckoutOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isCheckoutOpen]);

  // Escape key closes only before purchase completion; thank-you page stays until manually closed
  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'success') {
        closeCheckoutModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCheckoutOpen, step, closeCheckoutModal]);

  const totalItemsCount = useMemo(
    () => checkoutItems.reduce((sum, item) => sum + item.quantity, 0),
    [checkoutItems]
  );

  const subtotal = useMemo(
    () => checkoutItems.reduce((sum, item) => sum + item.numericPrice * item.quantity, 0),
    [checkoutItems]
  );

  const couponDiscount = appliedCoupon ? 100 : 0;
  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const shippingFee = step === 'phone' ? 0 : discountedSubtotal >= 999 || discountedSubtotal === 0 ? 0 : 99;
  const grandTotal = discountedSubtotal + shippingFee;

  const handleBackOrClose = () => {
    if (step === 'address') {
      setStep('phone');
    } else if (step === 'payment') {
      setStep('address');
    } else {
      closeCheckoutModal();
    }
  };

  const handlePhoneProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }
    setPhoneError('');
    setIsProceeding(true);

    proceedTimerRef.current = setTimeout(() => {
      setIsProceeding(false);
      setStep('address');
      proceedTimerRef.current = null;
    }, shouldReduceMotion ? 0 : 350);
  };

  const handleApplyCouponCode = (codeToApply?: string) => {
    const clean = (codeToApply ?? couponInput).trim().toUpperCase();
    if (!clean) return;
    if (clean === 'MK100' || clean === 'ALFA100' || clean === 'FIRST100') {
      setAppliedCoupon(clean);
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try MK100');
    }
  };

  const handleAddressContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || pincode.replace(/\D/g, '').length !== 6 || !streetAddress.trim() || !cityState.trim()) {
      setAddressError('Please fill in your name, 6-digit pincode, city/state, and delivery address.');
      return;
    }
    setAddressError('');
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    if (isPlacingOrder || step === 'success') return;
    setIsPlacingOrder(true);

    const generatedId = `MK-${Math.floor(100000 + Math.random() * 900000)}`;
    const placedAt = new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const orderShippingFee = discountedSubtotal >= 999 || discountedSubtotal === 0 ? 0 : 99;
    const orderGrandTotal = discountedSubtotal + orderShippingFee;

    const snapshot: CompletedOrderDetails = {
      orderId: generatedId,
      placedAt,
      items: checkoutItems.map((item) => ({ ...item })),
      totalItemsCount,
      subtotal,
      couponCode: appliedCoupon,
      couponDiscount,
      shippingFee: orderShippingFee,
      grandTotal: orderGrandTotal,
      paymentMethod,
      fullName: fullName.trim(),
      phone,
      streetAddress: streetAddress.trim(),
      cityState: cityState.trim(),
      pincode,
      wantGstInvoice,
      companyName: companyName.trim(),
      gstin: gstin.trim(),
    };

    setOrderId(generatedId);
    setCompletedOrder(snapshot);
    setStep('success');

    if (checkoutSource === 'cart') {
      clearCart();
    }
    if (!user && phone) {
      await login(phone);
    }

    setIsPlacingOrder(false);
    showToast(`✓ Order ${generatedId} confirmed!`);
  };

  const handleCopyOrderId = async (idToCopy: string) => {
    try {
      await navigator.clipboard.writeText(idToCopy);
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2000);
    } catch {
      // Clipboard unavailable in some contexts
    }
  };

  const handleSendWhatsAppSummary = () => {
    const order = completedOrder;
    const activeOrderId = order?.orderId || orderId;
    const activeItems = order?.items || checkoutItems;
    const activeCoupon = order ? order.couponCode : appliedCoupon;
    const activeCouponDiscount = order ? order.couponDiscount : couponDiscount;
    const activeShipping = order ? order.shippingFee : shippingFee;
    const activeGrandTotal = order ? order.grandTotal : grandTotal;
    const activePayment = order?.paymentMethod || paymentMethod;
    const activeName = order?.fullName || fullName;
    const activePhone = order?.phone || phone;
    const activeStreet = order?.streetAddress || streetAddress;
    const activeCityState = order?.cityState || cityState;
    const activePincode = order?.pincode || pincode;
    const activeGst = order ? order.wantGstInvoice : wantGstInvoice;
    const activeCompany = order?.companyName || companyName;
    const activeGstin = order?.gstin || gstin;

    const msg = encodeURIComponent(
      `Hello MK Tooling, I have placed order ${activeOrderId}:\n` +
        activeItems
          .map(
            (i) =>
              `- ${i.title} (${i.variantLabel}) x ${i.quantity} = ${formatInr(i.numericPrice * i.quantity)}`
          )
          .join('\n') +
        (activeCoupon ? `\nCoupon (${activeCoupon}): -₹${activeCouponDiscount}` : '') +
        `\nShipping: ${activeShipping === 0 ? 'FREE' : formatInr(activeShipping)}` +
        `\nTotal ${activePayment === 'cod' ? 'Payable' : 'Paid'}: ${formatInr(activeGrandTotal)}` +
        `\nPayment Method: ${PAYMENT_METHOD_LABELS[activePayment]}` +
        `\nCustomer: ${activeName} (+91 ${activePhone})` +
        `\nAddress: ${activeStreet}, ${activeCityState} - ${activePincode}` +
        (activeGst && activeGstin ? `\nCompany: ${activeCompany || 'N/A'}\nGSTIN: ${activeGstin}` : '')
    );
    window.open(`https://wa.me/919654592803?text=${msg}`, '_blank');
  };

  const handleFinishAndClose = () => {
    closeCheckoutModal();
    closeChooseOptionsModal();
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Express Checkout"
        >
          {/* Dimming Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={step === 'success' ? undefined : closeCheckoutModal}
          />

          {/* Centered Modal Card */}
          <motion.div
            layout
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={SPRING_DEFAULT}
            className={`relative z-10 w-full ${
              step === 'success' ? 'max-w-[480px]' : 'max-w-[440px]'
            } bg-white rounded-2xl shadow-[0_28px_80px_rgba(0,0,0,0.3)] overflow-hidden text-[#111111]`}
            onClick={(e) => e.stopPropagation()}
          >
            {step === 'loading' ? (
              /* ================= SPLASH LOADER (Matches Reference Video 00:05-00:07) ================= */
              <div className="min-h-[370px] flex flex-col items-center justify-center p-8 bg-white">
                <SplashLoaderLogo />
                <p className="mt-5 text-xs font-medium text-neutral-500 flex items-center gap-1.5">
                  <span>Powered by</span>
                  <span className="font-bold text-neutral-800 tracking-tight">MK Checkout</span>
                </p>
              </div>
            ) : (
              /* ================= CHECKOUT FLOW ================= */
              <div className="flex flex-col max-h-[90vh]">
                {/* 1. Top Header */}
                <div className="px-4 py-3.5 bg-white flex items-center justify-between border-b border-neutral-100 shrink-0">
                  {step === 'success' ? (
                    <div className="w-8" aria-hidden="true" />
                  ) : (
                    <button
                      type="button"
                      onClick={handleBackOrClose}
                      className="p-1.5 -ml-1 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
                      aria-label={step === 'phone' ? 'Close checkout' : 'Go back'}
                    >
                      <ArrowLeft className="w-5 h-5 stroke-[1.8]" />
                    </button>
                  )}

                  {/* Center Brand Lockup */}
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded bg-[#111111] border border-[#ffd20a] text-[#ffd20a] font-black text-[10px] flex items-center justify-center">
                      MK
                    </div>
                    <span className="font-heading text-base font-black tracking-tight text-[#111111]">
                      MK <span className="text-[#FF580D]">TOOLING</span>
                    </span>
                  </div>

                  {/* Right Total Price or Explicit Close Button on Thank-You View */}
                  {step === 'success' ? (
                    <button
                      type="button"
                      onClick={handleFinishAndClose}
                      className="p-1.5 -mr-1 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
                      aria-label="Close thank-you page"
                      title="Close"
                    >
                      <X className="w-5 h-5 stroke-[1.8]" />
                    </button>
                  ) : (
                    <span className="font-heading text-sm sm:text-[15px] font-bold text-[#111111] min-w-[60px] text-right">
                      {formatInr(grandTotal)}
                    </span>
                  )}
                </div>

                {/* 2. Promo / Confirmation Strip */}
                <div
                  className={`py-2 px-4 text-center font-heading text-xs sm:text-[13px] font-bold shrink-0 ${
                    step === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border-b border-emerald-100'
                      : 'bg-[#ffe47a] text-[#111111]'
                  }`}
                >
                  {step === 'success'
                    ? completedOrder?.couponCode
                      ? `✓ Order Confirmed • ₹${completedOrder.couponDiscount} Saved (${completedOrder.couponCode})`
                      : '✓ Order Confirmed • Official 18% GST Invoice Included'
                    : appliedCoupon
                    ? `✓ ₹${couponDiscount} Flat Discount Applied (${appliedCoupon})`
                    : 'Get Rs.100 Flat Discount on your First order'}
                </div>

                {/* Scrollable Body */}
                <div className="overflow-y-auto px-4 sm:px-5 pt-4 pb-5 space-y-4">
                  {/* 3. Expandable Order Summary Accordion */}
                  {step !== 'success' && (
                    <div className="border border-neutral-200 rounded-xl bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setIsSummaryOpen((prev) => !prev)}
                        aria-expanded={isSummaryOpen}
                        className="w-full px-3.5 py-3 flex items-center justify-between hover:bg-neutral-50/70 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-sm font-medium text-neutral-800">
                          <ShoppingCart className="w-4 h-4 text-neutral-600" />
                          <span>Order summary</span>
                        </span>

                        <span className="flex items-center gap-1.5 text-sm font-semibold text-neutral-800">
                          <span>
                            {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
                          </span>
                          <motion.span
                            animate={{ rotate: isSummaryOpen ? 180 : 0 }}
                            transition={SPRING_SNAPPY}
                            className="flex items-center text-neutral-500"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isSummaryOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={SPRING_DEFAULT}
                            className="overflow-hidden border-t border-neutral-100"
                          >
                            <div className="p-3.5 space-y-3 bg-[#fafafa]">
                              <div className="space-y-2.5 max-h-44 overflow-y-auto pr-0.5">
                                {checkoutItems.map((item) => (
                                  <div key={item.id} className="flex items-start gap-3">
                                    <div className="relative w-12 h-12 rounded-lg border border-neutral-200 bg-white shrink-0 overflow-hidden">
                                      <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-contain p-1"
                                        sizes="48px"
                                        unoptimized
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-[13px] font-medium text-neutral-900 line-clamp-2 leading-snug">
                                        {item.title}
                                      </p>
                                      <p className="text-xs text-neutral-500 mt-0.5">
                                        {item.variantLabel} &bull; Qty: {item.quantity}
                                      </p>
                                    </div>
                                    <span className="text-[13px] font-semibold text-neutral-900 shrink-0">
                                      {formatInr(item.numericPrice * item.quantity)}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              <div className="border-t border-neutral-200 pt-2.5 space-y-1.5 text-xs">
                                <div className="flex items-center justify-between text-neutral-600">
                                  <span>Subtotal</span>
                                  <span className="font-medium text-neutral-900">
                                    {formatInr(subtotal)}
                                  </span>
                                </div>
                                {appliedCoupon && (
                                  <div className="flex items-center justify-between text-emerald-700">
                                    <span>Discount ({appliedCoupon})</span>
                                    <span className="font-semibold">-{formatInr(couponDiscount)}</span>
                                  </div>
                                )}
                                <div className="flex items-center justify-between text-neutral-600">
                                  <span>Shipping</span>
                                  <span className="text-neutral-500">
                                    {step === 'phone'
                                      ? 'Calculated at next step'
                                      : shippingFee === 0
                                      ? 'FREE'
                                      : formatInr(shippingFee)}
                                  </span>
                                </div>
                                <div className="border-t border-neutral-200 pt-2 flex items-center justify-between text-sm font-bold text-neutral-900">
                                  <span>Total</span>
                                  <span>{formatInr(grandTotal)}</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* 4. STEP 1: MOBILE NUMBER ENTRY (Matches Reference Video 00:08-00:17) */}
                  {step === 'phone' && (
                    <form onSubmit={handlePhoneProceed} className="space-y-4">
                      <div>
                        <div className="flex items-center rounded-xl border border-neutral-300 focus-within:border-[#111111] focus-within:ring-1 focus-within:ring-[#111111] px-3.5 py-3 bg-white transition-all">
                          <div className="flex items-center gap-2 pr-3 border-r border-neutral-200 shrink-0">
                            <IndiaFlagIcon />
                            <span className="text-sm font-semibold text-neutral-800">+91</span>
                          </div>
                          <input
                            type="tel"
                            inputMode="numeric"
                            autoFocus
                            maxLength={10}
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                              if (phoneError) setPhoneError('');
                            }}
                            placeholder="Enter mobile number"
                            className="flex-1 pl-3 text-[15px] font-medium text-neutral-900 placeholder-neutral-400 focus:outline-none bg-transparent"
                          />
                        </div>
                        {phoneError && (
                          <p className="text-xs text-red-600 font-medium mt-1.5 pl-1">{phoneError}</p>
                        )}
                      </div>

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_SNAPPY}
                        disabled={isProceeding}
                        className="w-full bg-[#111111] hover:bg-black text-white font-bold text-[15px] py-3.5 rounded-xl shadow-xs transition-colors flex items-center justify-center cursor-pointer"
                      >
                        {isProceeding ? (
                          <span className="flex items-center gap-1.5 py-1" aria-label="Loading">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:120ms]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:240ms]" />
                          </span>
                        ) : (
                          <span>Proceed</span>
                        )}
                      </motion.button>

                      {/* Marketing Opt-in Checkbox */}
                      <label className="flex items-center justify-center gap-2 text-xs text-neutral-700 cursor-pointer select-none pt-0.5">
                        <input
                          type="checkbox"
                          checked={keepPosted}
                          onChange={(e) => setKeepPosted(e.target.checked)}
                          className="w-4 h-4 rounded accent-[#111111] cursor-pointer"
                        />
                        <span>Keep me posted about sales and offers</span>
                      </label>

                      {/* 4 Trust Badges Row */}
                      <div className="pt-4 mt-1 border-t border-neutral-100 grid grid-cols-4 gap-2 text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <Award className="w-5 h-5 text-neutral-700 stroke-[1.6]" />
                          <span className="text-[11px] leading-tight text-neutral-600 font-medium">
                            Highest Quality
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-1.5">
                          <Tag className="w-5 h-5 text-neutral-700 stroke-[1.6]" />
                          <span className="text-[11px] leading-tight text-neutral-600 font-medium">
                            Lowest Prices
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-1.5">
                          <ShieldCheck className="w-5 h-5 text-neutral-700 stroke-[1.6]" />
                          <span className="text-[11px] leading-tight text-neutral-600 font-medium">
                            Secure Checkout
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-1.5">
                          <RotateCcw className="w-5 h-5 text-neutral-700 stroke-[1.6]" />
                          <span className="text-[11px] leading-tight text-neutral-600 font-medium">
                            7-Day Return
                          </span>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* 5. STEP 2: DELIVERY ADDRESS & GSTIN */}
                  {step === 'address' && (
                    <form onSubmit={handleAddressContinue} className="space-y-3.5">
                      <div className="flex items-center justify-between bg-[#f5f5f7] px-3.5 py-2.5 rounded-xl text-xs">
                        <span className="font-semibold text-neutral-800 flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-emerald-600" />
                          <span>+91 {phone}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep('phone')}
                          className="font-bold text-[#FF580D] hover:underline cursor-pointer"
                        >
                          Change
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 mb-1">
                            Full Name / Recipient *
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g. Rajesh Sharma"
                            className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-xl text-sm focus:outline-none focus:border-black"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-xs font-semibold text-neutral-700 mb-1">
                              PIN Code *
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              required
                              value={pincode}
                              onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                              placeholder="201301"
                              className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-xl text-sm focus:outline-none focus:border-black"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-neutral-700 mb-1">
                              City &amp; State *
                            </label>
                            <input
                              type="text"
                              required
                              value={cityState}
                              onChange={(e) => setCityState(e.target.value)}
                              placeholder="Noida, UP"
                              className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-xl text-sm focus:outline-none focus:border-black"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-neutral-700 mb-1">
                            Street / Workshop / Industrial Area *
                          </label>
                          <textarea
                            rows={2}
                            required
                            value={streetAddress}
                            onChange={(e) => setStreetAddress(e.target.value)}
                            placeholder="Plot / Shop No., Sector, Landmark"
                            className="w-full px-3.5 py-2 border border-neutral-300 rounded-xl text-sm focus:outline-none focus:border-black resize-none"
                          />
                        </div>

                        {/* Coupon Quick Apply */}
                        <div className="border border-neutral-200 rounded-xl p-3 bg-[#fafafa]">
                          {appliedCoupon ? (
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-emerald-700 flex items-center gap-1.5">
                                <BadgePercent className="w-4 h-4" />
                                <span>
                                  {appliedCoupon} applied (-₹{couponDiscount})
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() => setAppliedCoupon(null)}
                                className="text-neutral-500 hover:text-red-600 font-medium cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={couponInput}
                                onChange={(e) => {
                                  setCouponInput(e.target.value);
                                  if (couponError) setCouponError('');
                                }}
                                placeholder="Coupon code (try MK100)"
                                className="flex-1 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-black"
                              />
                              <button
                                type="button"
                                onClick={() => handleApplyCouponCode(couponInput || 'MK100')}
                                className="bg-[#ffd20a] hover:bg-[#f0c400] text-[#111111] text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                              >
                                {couponInput.trim() ? 'Apply' : 'Apply MK100'}
                              </button>
                            </div>
                          )}
                          {couponError && <p className="text-[11px] text-red-600 mt-1">{couponError}</p>}
                        </div>

                        {/* Optional GST Input Credit Toggle */}
                        <div className="border border-neutral-200 rounded-xl p-3">
                          <label className="flex items-center gap-2 text-xs font-semibold text-neutral-800 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={wantGstInvoice}
                              onChange={(e) => setWantGstInvoice(e.target.checked)}
                              className="w-4 h-4 rounded accent-[#111111] cursor-pointer"
                            />
                            <span>Claim 18% GST Input Tax Credit (Business Invoice)</span>
                          </label>

                          {wantGstInvoice && (
                            <div className="grid grid-cols-2 gap-2.5 mt-3">
                              <input
                                type="text"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                placeholder="Company Name"
                                className="px-3 py-2 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-black"
                              />
                              <input
                                type="text"
                                maxLength={15}
                                value={gstin}
                                onChange={(e) => setGstin(e.target.value.toUpperCase())}
                                placeholder="15-digit GSTIN"
                                className="px-3 py-2 border border-neutral-300 rounded-lg text-xs uppercase focus:outline-none focus:border-black"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {addressError && (
                        <p className="text-xs text-red-600 font-medium">{addressError}</p>
                      )}

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_SNAPPY}
                        className="w-full bg-[#111111] hover:bg-black text-white font-bold text-[15px] py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        Continue to Payment
                      </motion.button>
                    </form>
                  )}

                  {/* 6. STEP 3: PAYMENT METHOD */}
                  {step === 'payment' && (
                    <div className="space-y-4">
                      <div className="bg-[#f5f5f7] rounded-xl p-3.5 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#FF580D]" />
                            <span>Delivering to {fullName}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep('address')}
                            className="font-bold text-[#FF580D] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <p className="text-neutral-600 pl-5">
                          {streetAddress}, {cityState} - {pincode} &bull; +91 {phone}
                        </p>
                        <p className="text-emerald-700 font-semibold pl-5 flex items-center gap-1.5 pt-0.5">
                          <Truck className="w-3.5 h-3.5" />
                          <span>
                            {shippingFee === 0
                              ? 'FREE Express Delivery (2–4 Days)'
                              : `Express Delivery: ${formatInr(shippingFee)}`}
                          </span>
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          Select Payment Method
                        </p>

                        {(
                          [
                            {
                              id: 'upi' as const,
                              title: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                              sub: 'Instant verification • Zero extra charges',
                              icon: Smartphone,
                              badge: 'Recommended',
                            },
                            {
                              id: 'card' as const,
                              title: 'Cards & Net Banking',
                              sub: 'Visa, Mastercard, RuPay, AMEX, HDFC',
                              icon: CreditCard,
                            },
                            {
                              id: 'cod' as const,
                              title: 'Cash on Delivery (COD)',
                              sub: 'Pay in cash or UPI upon courier delivery',
                              icon: Truck,
                            },
                          ] as const
                        ).map((opt) => {
                          const Icon = opt.icon;
                          const isSelected = paymentMethod === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setPaymentMethod(opt.id)}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                                isSelected
                                  ? 'border-[#111111] bg-neutral-50 ring-1 ring-[#111111]'
                                  : 'border-neutral-200 bg-white hover:border-neutral-400'
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                  isSelected ? 'bg-[#111111] text-[#ffd20a]' : 'bg-neutral-100 text-neutral-700'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-neutral-900">{opt.title}</span>
                                  {'badge' in opt && opt.badge && (
                                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                                      {opt.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-neutral-500">{opt.sub}</p>
                              </div>
                              <span
                                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                  isSelected ? 'border-[#111111] bg-[#111111] text-white' : 'border-neutral-300'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_SNAPPY}
                        disabled={isPlacingOrder}
                        onClick={handlePlaceOrder}
                        className="w-full bg-[#111111] hover:bg-black disabled:opacity-60 text-white font-bold text-[15px] py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer"
                      >
                        {isPlacingOrder ? 'Confirming Order...' : `Place Order • ${formatInr(grandTotal)}`}
                      </motion.button>
                    </div>
                  )}

                  {/* 7. STEP 4: PERSISTENT THANK-YOU & ORDER RECEIPT */}
                  {step === 'success' && (() => {
                    const receipt = completedOrder;
                    const displayOrderId = receipt?.orderId || orderId;
                    const displayPlacedAt = receipt?.placedAt;
                    const displayItems = receipt?.items || checkoutItems;
                    const displayItemCount = receipt?.totalItemsCount ?? totalItemsCount;
                    const displaySubtotal = receipt?.subtotal ?? subtotal;
                    const displayCoupon = receipt ? receipt.couponCode : appliedCoupon;
                    const displayCouponDiscount = receipt ? receipt.couponDiscount : couponDiscount;
                    const displayShipping = receipt ? receipt.shippingFee : shippingFee;
                    const displayGrandTotal = receipt ? receipt.grandTotal : grandTotal;
                    const displayPayment = receipt?.paymentMethod || paymentMethod;
                    const displayName = receipt?.fullName || fullName;
                    const displayPhone = receipt?.phone || phone;
                    const displayStreet = receipt?.streetAddress || streetAddress;
                    const displayCityState = receipt?.cityState || cityState;
                    const displayPincode = receipt?.pincode || pincode;
                    const displayWantGst = receipt ? receipt.wantGstInvoice : wantGstInvoice;
                    const displayCompany = receipt?.companyName || companyName;
                    const displayGstin = receipt?.gstin || gstin;

                    return (
                      <div className="py-2 space-y-4">
                        {/* Hero Greeting & Order ID */}
                        <div className="text-center space-y-1.5">
                          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-8 h-8" />
                          </div>
                          <div>
                            <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-[#ffd20a] text-[#111111] px-3 py-0.5 rounded-full">
                              Order Confirmed
                            </span>
                          </div>
                          <h3 className="font-heading text-xl font-extrabold text-neutral-900 pt-0.5">
                            Thank you, {displayName.split(' ')[0] || 'Customer'}!
                          </h3>
                          <p className="text-xs text-neutral-600">
                            Your purchase is complete. Please save your order details below.
                          </p>
                          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-neutral-200 rounded-lg px-3 py-1.5 mt-1">
                            <span className="text-xs text-neutral-600">
                              Order ID: <strong className="text-neutral-900 font-bold">{displayOrderId}</strong>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyOrderId(displayOrderId)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-700 hover:text-black cursor-pointer"
                              aria-label="Copy Order ID"
                            >
                              {copiedOrderId ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          {displayPlacedAt && (
                            <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-1 pt-0.5">
                              <Calendar className="w-3 h-3" />
                              <span>Placed on {displayPlacedAt}</span>
                            </p>
                          )}
                        </div>

                        {/* Purchased Items & Price Breakdown */}
                        <div className="border border-neutral-200 rounded-xl overflow-hidden bg-[#fafafa]">
                          <div className="px-3.5 py-2.5 bg-white border-b border-neutral-200/80 flex items-center justify-between">
                            <span className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                              <Package className="w-3.5 h-3.5 text-[#FF580D]" />
                              <span>Items Purchased ({displayItemCount})</span>
                            </span>
                            <span className="text-xs font-bold text-neutral-900">
                              {formatInr(displayGrandTotal)}
                            </span>
                          </div>

                          <div className="p-3.5 space-y-3">
                            <div className="space-y-2.5 max-h-44 overflow-y-auto pr-0.5">
                              {displayItems.map((item) => (
                                <div key={item.id} className="flex items-start gap-2.5">
                                  <div className="relative w-11 h-11 rounded-lg border border-neutral-200 bg-white shrink-0 overflow-hidden">
                                    <Image
                                      src={item.image}
                                      alt={item.title}
                                      fill
                                      className="object-contain p-1"
                                      sizes="44px"
                                      unoptimized
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-neutral-900 line-clamp-2 leading-snug">
                                      {item.title}
                                    </p>
                                    <p className="text-[11px] text-neutral-500 mt-0.5">
                                      {item.variantLabel} &bull; SKU: {item.sku} &bull; Qty: {item.quantity}
                                    </p>
                                  </div>
                                  <span className="text-xs font-semibold text-neutral-900 shrink-0">
                                    {formatInr(item.numericPrice * item.quantity)}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="border-t border-neutral-200 pt-2.5 space-y-1.5 text-xs">
                              <div className="flex items-center justify-between text-neutral-600">
                                <span>Subtotal</span>
                                <span className="font-medium text-neutral-900">{formatInr(displaySubtotal)}</span>
                              </div>
                              {displayCoupon && (
                                <div className="flex items-center justify-between text-emerald-700">
                                  <span>Coupon Discount ({displayCoupon})</span>
                                  <span className="font-semibold">-{formatInr(displayCouponDiscount)}</span>
                                </div>
                              )}
                              <div className="flex items-center justify-between text-neutral-600">
                                <span>Express Shipping</span>
                                <span className="font-medium text-neutral-900">
                                  {displayShipping === 0 ? 'FREE' : formatInr(displayShipping)}
                                </span>
                              </div>
                              <div className="border-t border-neutral-200 pt-2 flex items-center justify-between text-sm font-bold text-neutral-900">
                                <span>{displayPayment === 'cod' ? 'Total Payable (COD)' : 'Total Paid'}</span>
                                <span>{formatInr(displayGrandTotal)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Customer, Delivery, Payment & GST Details */}
                        <div className="bg-[#f5f5f7] rounded-xl p-3.5 text-left text-xs space-y-2 border border-neutral-200/70">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#FF580D] shrink-0 mt-0.5" />
                            <div>
                              <p className="font-bold text-neutral-900">
                                {displayName} &bull; +91 {displayPhone}
                              </p>
                              <p className="text-neutral-600 mt-0.5">
                                {displayStreet}, {displayCityState} - {displayPincode}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-1 border-t border-neutral-200/70">
                            <CreditCard className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                            <p className="text-neutral-700">
                              <strong>Payment:</strong> {PAYMENT_METHOD_LABELS[displayPayment]}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Truck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <p className="text-emerald-700 font-semibold">
                              Estimated Delivery: 2–4 Business Days
                            </p>
                          </div>

                          <div className="flex items-start gap-2">
                            <FileText className="w-3.5 h-3.5 text-neutral-600 shrink-0 mt-0.5" />
                            <p className="text-neutral-700">
                              <strong>Tax Invoice:</strong>{' '}
                              {displayWantGst && (displayCompany || displayGstin)
                                ? `${displayCompany ? `${displayCompany} ` : ''}${
                                    displayGstin ? `(GSTIN: ${displayGstin}) ` : ''
                                  }• 18% GST ITC Eligible`
                                : '18% GST Tax Invoice Included (HSN 8207)'}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2.5 pt-1">
                          <button
                            type="button"
                            onClick={handleSendWhatsAppSummary}
                            className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
                          >
                            Send Order Copy on WhatsApp
                          </button>
                          <button
                            type="button"
                            onClick={handleFinishAndClose}
                            className="w-full bg-[#111111] hover:bg-black text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
                          >
                            Close &amp; Continue Shopping
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Footer Legal & Secured Lockup (Shown on steps 1–3) */}
                  {step !== 'success' && (
                    <div className="pt-2 text-center space-y-2">
                      <p className="text-[11px] text-neutral-500">
                        By continuing, you agree to our{' '}
                        <Link
                          href="/terms-and-conditions"
                          onClick={handleFinishAndClose}
                          className="underline hover:text-neutral-900"
                        >
                          Terms
                        </Link>{' '}
                        &amp;{' '}
                        <Link
                          href="/privacy-policy"
                          onClick={handleFinishAndClose}
                          className="underline hover:text-neutral-900"
                        >
                          Privacy Policy
                        </Link>
                      </p>
                      <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-1 font-medium">
                        <Lock className="w-3 h-3 text-neutral-500" />
                        <span>
                          Secured by <strong className="text-neutral-800">MK Checkout</strong>
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
