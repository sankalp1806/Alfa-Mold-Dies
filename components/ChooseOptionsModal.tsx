'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Heart, Star, Check, ShieldCheck, Truck, ShoppingBag, Zap } from 'lucide-react';
import { ProductVariant } from '@/lib/jaibros-data';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

export default function ChooseOptionsModal() {
  const { user, requireAuthForAction } = useAuth();
  const {
    selectedProductForModal,
    closeChooseOptionsModal,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useCart();

  const product = selectedProductForModal;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Initialize selected variant whenever modal opens
  useEffect(() => {
    if (product && product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
      setQuantity(1);
    }
  }, [product]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeChooseOptionsModal();
    };
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, closeChooseOptionsModal]);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const currentVariant = selectedVariant || product.variants[0] || {
    id: 0,
    title: 'Standard',
    price: product.price,
    numericPrice: product.numericPrice,
    sku: 'JBRS-DEFAULT',
    available: true,
  };

  const handleAddToCart = () => {
    addToCart(product, currentVariant, quantity);
    closeChooseOptionsModal();
  };

  const handleBuyNow = () => {
    requireAuthForAction(() => {
      addToCart(product, currentVariant, quantity);
      closeChooseOptionsModal();
      const customerInfo = user ? `\nCustomer: ${user.name} (${user.phone})` : '';
      const message = encodeURIComponent(
        `Hello MK Tooling, I want to purchase: ${product.title} (${currentVariant.title}) x ${quantity} for ${currentVariant.price}.${customerInfo}`
      );
      window.open(`https://wa.me/919654592803?text=${message}`, '_blank');
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeChooseOptionsModal}
      />

      <div className="min-h-full flex items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl text-left overflow-hidden transform transition-all border border-neutral-200">
          {/* Close Button */}
          <button
            type="button"
            onClick={closeChooseOptionsModal}
            className="absolute top-4 right-4 z-10 p-2 text-neutral-400 hover:text-neutral-700 bg-white/80 hover:bg-neutral-100 rounded-full transition-colors shadow-xs"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: Product Image */}
            <div className="relative aspect-square bg-neutral-50/80 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-neutral-100">
              <div className="relative w-full h-full max-h-80">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 350px"
                  unoptimized
                />
              </div>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 left-4 p-2 rounded-full transition-colors ${
                  wishlisted
                    ? 'bg-red-50 text-red-600'
                    : 'bg-white/90 text-neutral-500 hover:text-red-600 shadow-xs'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-600' : ''}`} />
              </button>

              {/* In stock badge */}
              <div className="absolute bottom-4 left-4 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>In Stock &bull; Ready to Ship</span>
              </div>
            </div>

            {/* Right: Details & Options */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">
                  {product.vendor}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-neutral-900 leading-snug">
                  {product.title}
                </h3>

                {/* Rating & SKU */}
                <div className="flex items-center gap-3 text-xs text-neutral-500 pt-0.5">
                  <div className="flex items-center gap-1 text-neutral-800 font-semibold bg-neutral-100 px-2 py-0.5 rounded">
                    <Star className="w-3.5 h-3.5 fill-[#FBD210] text-[#FBD210]" />
                    <span>{product.rating}</span>
                    <span className="text-neutral-400 font-normal">({product.reviewCount})</span>
                  </div>
                  <span>&bull;</span>
                  <span>SKU: {currentVariant.sku}</span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-2xl font-extrabold text-[#2A2B2A]">
                    {currentVariant.price}
                  </span>
                  {product.wasPrice && (
                    <span className="text-sm text-neutral-400 line-through">
                      {product.wasPrice}
                    </span>
                  )}
                  <span className="text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">
                    Inclusive of all taxes
                  </span>
                </div>
              </div>

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-2 pt-1 border-t border-neutral-100">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-neutral-800">
                      Select Variant / Length:
                    </span>
                    <span className="text-neutral-500 text-[11px]">
                      {product.variants.length} options
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
                    {product.variants.map((variant) => {
                      const isSelected = currentVariant.id === variant.id;
                      // Clean title for display
                      const shortTitle = variant.title.includes(' - ')
                        ? variant.title.split(' - ').slice(1).join(' - ')
                        : variant.title;

                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`text-left text-xs p-2.5 rounded-lg border transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-neutral-900 bg-neutral-900 text-white shadow-xs'
                              : 'border-neutral-200 bg-white hover:border-neutral-400 text-neutral-800'
                          }`}
                        >
                          <span className="font-semibold line-clamp-1">{shortTitle}</span>
                          <span
                            className={`text-[11px] mt-1 font-bold ${
                              isSelected ? 'text-amber-300' : 'text-neutral-600'
                            }`}
                          >
                            {variant.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-1.5 pt-1">
                <span className="text-xs font-semibold text-neutral-800">Quantity</span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-neutral-300 rounded-md overflow-hidden h-9">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-xs font-bold text-neutral-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-9 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-neutral-500">
                    Total: <strong>₹{(currentVariant.numericPrice * quantity).toLocaleString('en-IN')}.00</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full bg-[#2A2B2A] hover:bg-black text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full bg-[#FF580D] hover:bg-[#e04d0b] text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Micro Trust notes */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-500 pt-2 border-t border-neutral-100">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>GST invoice with 18% input credit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Dispatched in 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
