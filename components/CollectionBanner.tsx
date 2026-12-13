'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';

interface CollectionBannerProps {
  totalItems?: number;
}

export default function CollectionBanner({ totalItems = 50 }: CollectionBannerProps) {
  const { searchQuery, selectedCategory, selectedBrands, resetFilters } = useCart();
  const hasFilters = searchQuery || selectedCategory || selectedBrands.length > 0;

  return (
    <div className="bg-gradient-to-b from-white to-[#f5f5f7] border-b border-black/[0.06]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-7">
        <nav aria-label="Breadcrumb" className="mb-2.5">
          <ol className="flex items-center text-sm text-[#6e6e73] font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">
                Home
              </Link>
            </li>
            <li className="text-neutral-400 mx-2 select-none">›</li>
            <li className="text-[#1d1d1f] font-medium select-none" aria-current="page">
              Carbide Cutters
            </li>
          </ol>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
          <h1 className="font-heading text-[28px] sm:text-[36px] font-bold text-[#2a2b2a] flex items-baseline gap-3 leading-[1.25]">
            <span>Carbide Cutters</span>
            <span className="text-base sm:text-lg font-normal text-[#555555]">
              ({totalItems} Items)
            </span>
          </h1>

          {hasFilters && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {searchQuery && (
                <span className="bg-white border border-black/[0.1] px-3 py-1 rounded-full text-neutral-700">
                  Search: {searchQuery}
                </span>
              )}
              {selectedCategory && (
                <span className="bg-amber-100/80 border border-amber-300 px-3 py-1 rounded-full text-amber-900 font-medium">
                  {selectedCategory}
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-red-600 hover:underline font-semibold apple-press"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
