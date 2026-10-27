'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Tag, 
  Check, 
  Sparkles,
  Zap,
  FileText
} from 'lucide-react';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

export default function CartDrawer() {
  const { user, requireAuthForAction } = useAuth();
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    setSelectedCategory,
  } = useCart();

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('MK100');
  const [couponError, setCouponError] = useState('');

  const FREE_SHIPPING_THRESHOLD = 999;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountNeeded = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  // Discount calculation
  const discountAmount = appliedCoupon ? 100 : 0;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (!cleanCode) return;

    if (cleanCode === 'MK100' || cleanCode === 'ALFA100' || cleanCode === 'FIRST100') {
      setAppliedCoupon(cleanCode);
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try code MK100');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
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
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-950/65 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
        <aside className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out border-l border-neutral-200">
          
          {/* Header */}
          <div className="px-5 py-4 border-b border-neutral-200/80 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-neutral-900 text-amber-400 flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-neutral-900">Your Cart</h2>
                  <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-neutral-100 text-neutral-800 border border-neutral-200">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">MK Tooling • Industrial CNC Catalog</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-all"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-gradient-to-r from-amber-50/80 via-orange-50/60 to-emerald-50/80 border-b border-amber-200/50 px-5 py-3 text-xs">
            <div className="flex items-center justify-between font-medium text-neutral-800 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#FF580D]" />
                {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    You unlocked FREE Express Shipping!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-neutral-950 font-bold">₹{amountNeeded.toLocaleString('en-IN')}.00</strong> for FREE Shipping
                  </span>
                )}
              </span>
              <span className="text-neutral-600 font-bold text-[11px]">{progressPercent}%</span>
            </div>
            <div className="w-full bg-neutral-200/80 rounded-full h-2 overflow-hidden p-0.5">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  cartSubtotal >= FREE_SHIPPING_THRESHOLD
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    : 'bg-gradient-to-r from-[#FF580D] to-amber-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="w-20 h-20 rounded-2xl bg-neutral-100 flex items-center justify-center mb-4 text-neutral-400 border border-neutral-200/80">
                  <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-1">Your cart is empty</h3>
                <p className="text-xs text-neutral-500 mb-6 max-w-xs leading-relaxed">
                  Explore precision carbide endmills, ballnoses, and high-speed CNC milling tools from MK Tooling.
                </p>
                
                {/* Popular category quick chips */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6 max-w-xs">
                  {['Ballnose (55 HRC)', 'Endmill - 55 HRC', 'Endmill (3 Flute) DLC'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsCartOpen(false);
                      }}
                      className="text-[11px] font-medium bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border border-neutral-200 px-2.5 py-1 rounded-full transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="bg-neutral-900 hover:bg-black text-white text-xs font-bold px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <span>Explore Carbide Cutters</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-neutral-50/80 hover:bg-neutral-50 border border-neutral-200/80 hover:border-neutral-300 rounded-xl p-3.5 transition-all duration-200 flex gap-3 group"
                >
                  {/* Thumbnail with clean frame */}
                  <div className="relative w-20 h-20 bg-white border border-neutral-200/90 rounded-lg shrink-0 overflow-hidden shadow-2xs">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                      sizes="80px"
                      unoptimized
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-neutral-900 line-clamp-2 leading-snug group-hover:text-[#FF580D] transition-colors">
                          {item.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-red-600 hover:bg-red-50 p-1 rounded-md transition-colors shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Variant & SKU badge */}
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[10px] font-medium bg-white text-neutral-700 px-2 py-0.5 rounded border border-neutral-200 truncate">
                          {item.variant.title}
                        </span>
                        <span className="text-[10px] text-neutral-400 truncate">
                          {item.variant.sku}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-neutral-200/60">
                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-white border border-neutral-300 rounded-lg overflow-hidden h-7 shadow-2xs">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-full text-neutral-600 hover:bg-neutral-100 flex items-center justify-center transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-neutral-900 select-none">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-full text-neutral-600 hover:bg-neutral-100 flex items-center justify-center transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price Calculation */}
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-neutral-900">
                          ₹{(item.numericPrice * item.quantity).toLocaleString('en-IN')}.00
                        </span>
                        {item.quantity > 1 && (
                          <div className="text-[10px] text-neutral-500 font-medium">
                            {item.price} each
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="border-t border-neutral-200 px-5 py-4 bg-white space-y-3.5 shadow-lg">
              
              {/* Coupon Code Section */}
              <div className="border border-neutral-200 rounded-lg p-2.5 bg-neutral-50/70">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Code <strong>{appliedCoupon}</strong> applied</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                        -₹100
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-neutral-400 hover:text-red-600 text-[11px] font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400" />
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Have a coupon? Try MK100"
                          className="w-full pl-8 pr-3 py-1.5 bg-white border border-neutral-300 rounded text-xs text-neutral-900 placeholder-neutral-400 uppercase font-semibold focus:outline-none focus:border-neutral-900"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-neutral-900 hover:bg-black text-white text-xs font-bold px-3.5 py-1.5 rounded transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[11px] text-red-600 font-medium">{couponError}</p>
                    )}
                  </form>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-neutral-600">
                  <span>Cart Subtotal</span>
                  <span className="font-semibold text-neutral-800">
                    ₹{cartSubtotal.toLocaleString('en-IN')}.00
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 font-medium">
                    <span>Coupon Discount</span>
                    <span>-₹{discountAmount}.00</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-neutral-600">
                  <span>Shipping & Delivery</span>
                  <span className={cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'text-emerald-700 font-bold' : 'text-neutral-800 font-medium'}>
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'FREE Express Delivery' : 'Calculated at checkout'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm font-extrabold text-neutral-900 pt-2 border-t border-neutral-200">
                  <span>Total Amount</span>
                  <span className="text-base text-neutral-950 font-black">
                    ₹{finalTotal.toLocaleString('en-IN')}.00
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 pt-0.5">
                  <FileText className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span>Price includes 18% GST Input Tax Credit Invoice</span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-1 py-1 text-center bg-neutral-100/60 rounded-lg p-1.5 text-[10px] font-semibold text-neutral-600">
                <span className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> Genuine Tools
                </span>
                <span className="flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3 text-amber-500" /> Fast Dispatch
                </span>
                <span className="flex items-center justify-center gap-1">
                  <Check className="w-3 h-3 text-blue-600" /> 18% GST Invoice
                </span>
              </div>

              {/* Checkout Action Button */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    requireAuthForAction(() => {
                      const customerInfo = user
                        ? `\nCustomer: ${user.name} (${user.phone})${user.companyName ? `\nCompany: ${user.companyName}` : ''}${user.gstin ? `\nGSTIN: ${user.gstin}` : ''}`
                        : '';
                      const message = encodeURIComponent(
                        `Hello MK Tooling, I want to place an order for:\n` +
                        cart.map((c) => `- ${c.title} (${c.variant.title}) x ${c.quantity} = ₹${c.numericPrice * c.quantity}`).join('\n') +
                        (appliedCoupon ? `\nDiscount Applied (${appliedCoupon}): -₹${discountAmount}` : '') +
                        `\nTotal Payable: ₹${finalTotal}` +
                        customerInfo
                      );
                      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
                    });
                  }}
                  className="w-full bg-[#18181b] hover:bg-black text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-xl active:scale-[0.99]"
                >
                  <span className="tracking-wide">Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>

                <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-0.5 px-1">
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="hover:underline text-neutral-700 font-medium"
                  >
                    ← Continue Shopping
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="hover:text-red-600 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
