'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Heart, Plus } from 'lucide-react';
import { Product } from '@/lib/jaibros-data';
import { SPRING_SNAPPY } from '@/lib/apple-motion';
import { useCart } from './CartContext';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, openChooseOptionsModal } = useCart();
  const wishlisted = isInWishlist(product.id);

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl p-5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center group border border-black/[0.07]">
        <Link
          href={product.url}
          className="w-full sm:w-60 h-60 relative bg-[#f5f5f7] rounded-2xl shrink-0 overflow-hidden group/thumb block"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 group-hover/thumb:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, 240px"
            unoptimized
          />

          <motion.button
            type="button"
            whileTap={{ scale: 0.84 }}
            transition={SPRING_SNAPPY}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/85 backdrop-blur-md shadow-2xs"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-[18px] h-[18px] ${
                wishlisted ? 'text-[#FBB03B] fill-[#FBB03B]' : 'text-[#FBB03B] fill-none stroke-[2.2]'
              }`}
            />
          </motion.button>

          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1 text-[13px] font-semibold text-neutral-800 bg-white/85 backdrop-blur-md px-2.5 py-0.5 rounded-full">
            <span className="text-[#FBB03B] text-sm leading-none">★</span>
            <span>{product.rating}</span>
            <span className="text-neutral-400 font-normal">|</span>
            <span className="text-neutral-500 font-normal">({product.reviewCount})</span>
          </div>
        </Link>

        <div className="flex-1 w-full space-y-2.5">
          <p className="jb-card-vendor">
            {product.vendor || 'Tabikut | HMRPL'}
          </p>
          <Link href={product.url} className="block">
            <h3 className="font-heading text-[16px] sm:text-[17px] font-medium text-[#2a2b2a] group-hover:text-[#FF580D] transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {product.hardness && (
              <span className="text-xs font-bold bg-[#f5f5f7] text-[#1d1d1f] px-2.5 py-0.5 rounded-full border border-black/[0.06]">
                {product.hardness}
              </span>
            )}
            {product.flutes && (
              <span className="text-xs font-semibold bg-[#f5f5f7] text-neutral-600 px-2.5 py-0.5 rounded-full border border-black/[0.06]">
                {product.flutes}
              </span>
            )}
            {product.coating && (
              <span className="text-xs font-medium text-neutral-500 px-1.5 py-0.5">
                {product.coating}
              </span>
            )}
          </div>
          <div className="pt-2.5 flex items-center justify-between gap-3">
            <span className="jb-card-price font-medium">
              {product.price}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              transition={SPRING_SNAPPY}
              onClick={() => openChooseOptionsModal(product)}
              className="inline-flex items-center gap-1.5 bg-[#1d1d1f] hover:bg-black text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <Plus className="w-4 h-4 text-[#FBB03B]" />
              <span>Options</span>
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col bg-white rounded-2xl p-3.5 sm:p-4 border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.025)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] hover:border-black/[0.13] transition-all duration-300">
      {/* 1. Studio Media Container */}
      <div className="relative aspect-square w-full bg-[#f5f5f7] rounded-xl overflow-hidden">
        <Link
          href={product.url}
          className="w-full h-full relative block cursor-pointer"
          aria-label={product.title}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-300 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            unoptimized
          />
        </Link>

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.84 }}
          transition={SPRING_SNAPPY}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-white/85 backdrop-blur-md shadow-2xs cursor-pointer"
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-[18px] h-[18px] ${
              wishlisted
                ? 'text-[#FBB03B] fill-[#FBB03B]'
                : 'text-[#FBB03B] fill-none stroke-[2.2]'
            }`}
          />
        </motion.button>

        {/* Quick Options Pill */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          transition={SPRING_SNAPPY}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openChooseOptionsModal(product);
          }}
          className="absolute bottom-2.5 right-2.5 z-10 bg-[#1d1d1f]/90 hover:bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
          aria-label={`Quick add ${product.title}`}
        >
          <Plus className="w-3.5 h-3.5 text-[#FBB03B]" />
          <span>Add</span>
        </motion.button>

        {/* Rating Pill */}
        <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 text-xs font-semibold text-neutral-800 bg-white/85 backdrop-blur-md px-2.5 py-0.5 rounded-full select-none">
          <span className="text-[#FBB03B] text-[13px] leading-none">★</span>
          <span>{product.rating}</span>
          <span className="text-neutral-400 font-normal">|</span>
          <span className="text-neutral-500 font-normal">({product.reviewCount})</span>
        </div>
      </div>

      {/* 2. Text Content */}
      <div className="pt-3.5 px-1 pb-1 flex-1 flex flex-col justify-between">
        <div>
          <p className="jb-card-vendor mb-1">
            {product.vendor || 'Tabikut | HMRPL'}
          </p>

          <Link href={product.url} className="block group/title">
            <h2
              className="jb-card-title group-hover/title:text-[#FF580D] transition-colors line-clamp-2 cursor-pointer min-h-[2.7rem]"
              title={product.title}
            >
              {product.title}
            </h2>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            {product.hardness && (
              <span className="text-[11px] font-semibold bg-[#f5f5f7] text-neutral-700 px-2 py-0.5 rounded">
                {product.hardness}
              </span>
            )}
            {product.flutes && (
              <span className="text-[11px] font-medium bg-[#f5f5f7] text-neutral-600 px-2 py-0.5 rounded">
                {product.flutes}
              </span>
            )}
          </div>
        </div>

        <div className="pt-2.5 flex items-baseline justify-between">
          <strong className="jb-card-price font-normal">
            {product.price}
          </strong>
          <span className="text-xs font-normal text-[#555555]">
            {product.variants?.length > 1
              ? `${product.variants.length} sizes`
              : product.images?.length > 1
              ? `${product.images.length} views`
              : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
