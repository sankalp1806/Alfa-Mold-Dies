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
    <div className="bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-5">
        {/* Breadcrumb Row matching reference */}
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center text-[13px] text-neutral-600 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">
                Home
              </Link>
            </li>
            <li className="text-neutral-400 mx-2 select-none">›</li>
            <li className="text-neutral-700 font-normal select-none" aria-current="page">
              Carbide Cutters
            </li>
          </ol>
        </nav>

        {/* Collection Heading: Carbide Cutters (50 Items) */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#1f2022] tracking-tight flex items-baseline gap-2.5">
            <span>Carbide Cutters</span>
            <span className="text-sm sm:text-base font-normal text-neutral-500">
              ({totalItems} Items)
            </span>
          </h1>

          {/* Filter Reset if filter active */}
          {hasFilters && (
            <div className="flex items-center gap-2 text-xs">
              {searchQuery && (
                <span className="bg-white border border-neutral-300 px-2 py-0.5 rounded text-neutral-700">
                  Search: {searchQuery}
                </span>
              )}
              {selectedCategory && (
                <span className="bg-amber-100/70 border border-amber-300 px-2 py-0.5 rounded text-amber-900 font-medium">
                  {selectedCategory}
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-red-600 hover:underline font-semibold"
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

