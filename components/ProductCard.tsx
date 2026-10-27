'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '@/lib/jaibros-data';
import { useCart } from './CartContext';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useCart();
  const wishlisted = isInWishlist(product.id);

  // If in list view mode
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl p-4 hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-center group border border-neutral-200/80">
        <Link
          href={product.url}
          className="w-full sm:w-56 h-56 relative bg-[#f4f4f4] rounded-xl shrink-0 overflow-hidden group/thumb block"
        >
          {/* Inner Frame */}
          <div className="absolute inset-3 border border-neutral-300/60 rounded-2xl pointer-events-none z-0" />

          {/* Product Image */}
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 group-hover/thumb:scale-105 transition-transform duration-300 z-1"
            sizes="(max-width: 640px) 100vw, 224px"
            unoptimized
          />

          {/* Wishlist Yellow Heart (Top Right) */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="absolute top-3 right-3 z-10 p-1 transition-transform hover:scale-110"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-5 h-5 ${
                wishlisted
                  ? 'text-[#FBB03B] fill-[#FBB03B]'
                  : 'text-[#FBB03B] fill-none stroke-[2.2]'
              }`}
            />
          </button>

          {/* Star Rating (Bottom Left) */}
          <div className="absolute bottom-2.5 left-3.5 z-10 flex items-center gap-1 text-xs font-semibold text-neutral-800">
            <span className="text-[#FBB03B] text-sm leading-none">★</span>
            <span>{product.rating}</span>
            <span className="text-neutral-400 font-normal">|</span>
            <span className="text-neutral-500 font-normal">({product.reviewCount})</span>
          </div>
        </Link>

        {/* Info */}
        <div className="flex-1 w-full space-y-1.5">
          <p className="text-xs text-neutral-800 font-medium">
            {product.vendor || 'Tabikut | HMRPL'}
          </p>
          <Link href={product.url} className="block">
            <h3 className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#FF580D] transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>
          <div className="pt-2">
            <span className="text-lg font-bold text-neutral-900">{product.price}</span>
          </div>
        </div>
      </div>
    );
  }

  // Grid Mode (Exact Match to User Reference Image)
  return (
    <div className="group flex flex-col bg-transparent transition-all duration-300">
      {/* 1. Media Container */}
      <div className="relative aspect-square w-full bg-[#f4f4f4] rounded-none sm:rounded-sm overflow-hidden">
        {/* Subtle Inner Rounded Border Frame (Matching Reference Image) */}
        <div className="absolute inset-3 border border-neutral-300/70 rounded-3xl pointer-events-none z-0" />

        {/* Product Image Link */}
        <Link 
          href={product.url}
          className="w-full h-full relative block cursor-pointer z-1"
          aria-label={product.title}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-6 group-hover:scale-105 transition-transform duration-300 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        </Link>

        {/* Golden / Yellow Heart Outline Icon (Top Right) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3.5 right-3.5 z-10 p-1 transition-transform hover:scale-115 cursor-pointer"
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-5 h-5 ${
              wishlisted
                ? 'text-[#FBB03B] fill-[#FBB03B]'
                : 'text-[#FBB03B] fill-none stroke-[2.2]'
            }`}
          />
        </button>

        {/* Rating at Bottom Left: ★ 4.5 | (2) */}
        <div className="absolute bottom-2.5 left-3.5 z-10 flex items-center gap-1 text-[12px] font-semibold text-neutral-800 select-none">
          <span className="text-[#FBB03B] text-[13px] leading-none">★</span>
          <span>{product.rating}</span>
          <span className="text-neutral-400 font-normal">|</span>
          <span className="text-neutral-500 font-normal">({product.reviewCount})</span>
        </div>
      </div>

      {/* 2. Text Content (Exact Match to User Reference Image) */}
      <div className="pt-3.5 pb-2 flex-1 flex flex-col justify-between">
        <div>
          {/* Vendor Line: Tabikut | HMRPL */}
          <p className="text-[12.5px] font-medium text-neutral-800 leading-none mb-1.5">
            {product.vendor || 'Tabikut | HMRPL'}
          </p>

          {/* Product Title */}
          <Link href={product.url} className="block group/title">
            <h2
              className="text-[13.5px] sm:text-[14px] font-semibold text-neutral-900 group-hover/title:text-[#FF580D] transition-colors leading-[1.35] line-clamp-2 cursor-pointer min-h-[2.4rem]"
              title={product.title}
            >
              {product.title}
            </h2>
          </Link>
        </div>

        {/* Price: ₹ 816.00 */}
        <div className="pt-2">
          <strong className="text-base sm:text-[17px] font-extrabold text-neutral-900 tracking-tight">
            {product.price}
          </strong>
        </div>
      </div>
    </div>
  );
}
