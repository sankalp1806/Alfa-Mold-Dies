'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, RotateCcw, Filter } from 'lucide-react';
import { useCart } from './CartContext';
import { PRODUCTS } from '@/lib/jaibros-data';

interface FilterSidebarProps {
  isMobileDrawer?: boolean;
}

export default function FilterSidebar({ isMobileDrawer = false }: FilterSidebarProps) {
  const {
    selectedBrands,
    toggleBrand,
    selectedTypes,
    toggleType,
    priceRange,
    setPriceRange,
    resetFilters,
    isMobileFilterOpen,
    setIsMobileFilterOpen,
  } = useCart();

  // Accordion toggle states
  const [openPrice, setOpenPrice] = useState(true);
  const [openBrand, setOpenBrand] = useState(true);
  const [openType, setOpenType] = useState(true);
  const [showAllTypes, setShowAllTypes] = useState(false);

  // Compute brand counts from PRODUCTS
  const brandCounts: Record<string, number> = {};
  PRODUCTS.forEach((p) => {
    if (p.brand) {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    }
  });

  // Compute product type counts
  const typeCounts: Record<string, number> = {};
  PRODUCTS.forEach((p) => {
    if (p.type) {
      typeCounts[p.type] = (typeCounts[p.type] || 0) + 1;
    }
  });

  const availableBrands = Object.entries(brandCounts).sort((a, b) => b[1] - a[1]);
  const availableTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1]);
  const displayedTypes = showAllTypes ? availableTypes : availableTypes.slice(0, 7);

  const hasAnyFilter =
    selectedBrands.length > 0 ||
    selectedTypes.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 50000;

  const content = (
    <div className="space-y-6">
      {/* Sidebar Header (for desktop or inside drawer) */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-neutral-700" />
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
            Filters
          </h3>
        </div>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* 1. Price Filter */}
      <div className="border-b border-neutral-200 pb-5">
        <button
          type="button"
          onClick={() => setOpenPrice(!openPrice)}
          className="w-full flex items-center justify-between text-left text-xs font-bold text-neutral-900 uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors"
        >
          <span>Price (₹)</span>
          {openPrice ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openPrice && (
          <div className="mt-4 space-y-4">
            {/* Min and Max input boxes */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[11px] text-neutral-500 mb-1 block">Min Price</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">₹</span>
                  <input
                    type="number"
                    min={0}
                    max={priceRange[1]}
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Math.max(0, Number(e.target.value)), priceRange[1]])}
                    className="w-full pl-6 pr-2 py-1.5 border border-neutral-300 rounded text-xs font-semibold focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-neutral-500 mb-1 block">Max Price</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">₹</span>
                  <input
                    type="number"
                    min={priceRange[0]}
                    max={50000}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Math.min(50000, Number(e.target.value))])}
                    className="w-full pl-6 pr-2 py-1.5 border border-neutral-300 rounded text-xs font-semibold focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>

            {/* Slider */}
            <div>
              <input
                type="range"
                min={0}
                max={50000}
                step={250}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-neutral-900 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-neutral-400 mt-1">
                <span>₹0</span>
                <span>₹25,000</span>
                <span>₹50,000+</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: '< ₹500', min: 0, max: 500 },
                { label: '₹500 - ₹1k', min: 500, max: 1000 },
                { label: '₹1k - ₹2.5k', min: 1000, max: 2500 },
                { label: '> ₹2.5k', min: 2500, max: 50000 },
              ].map((p) => {
                const isActive = priceRange[0] === p.min && priceRange[1] === p.max;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPriceRange([p.min, p.max])}
                    className={`text-[11px] px-2 py-1 rounded border transition-colors ${
                      isActive
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. Brand Filter */}
      <div className="border-b border-neutral-200 pb-5">
        <button
          type="button"
          onClick={() => setOpenBrand(!openBrand)}
          className="w-full flex items-center justify-between text-left text-xs font-bold text-neutral-900 uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors"
        >
          <span>Brand</span>
          {openBrand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openBrand && (
          <div className="mt-3 space-y-2">
            {availableBrands.map(([brand, count]) => {
              const isChecked = selectedBrands.includes(brand);
              return (
                <label
                  key={brand}
                  className="flex items-center justify-between text-xs text-neutral-700 hover:text-neutral-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 accent-neutral-900 cursor-pointer"
                    />
                    <span className={`group-hover:text-black ${isChecked ? 'font-semibold text-neutral-900' : ''}`}>
                      {brand}
                    </span>
                  </div>
                  <span className="text-neutral-400 text-[11px]">({count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Product Type Filter */}
      <div className="pb-4">
        <button
          type="button"
          onClick={() => setOpenType(!openType)}
          className="w-full flex items-center justify-between text-left text-xs font-bold text-neutral-900 uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors"
        >
          <span>Product Type</span>
          {openType ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {openType && (
          <div className="mt-3 space-y-2">
            {displayedTypes.map(([type, count]) => {
              const isChecked = selectedTypes.includes(type);
              return (
                <label
                  key={type}
                  className="flex items-center justify-between text-xs text-neutral-700 hover:text-neutral-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleType(type)}
                      className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 accent-neutral-900 cursor-pointer shrink-0"
                    />
                    <span
                      className={`truncate group-hover:text-black ${
                        isChecked ? 'font-semibold text-neutral-900' : ''
                      }`}
                      title={type}
                    >
                      {type}
                    </span>
                  </div>
                  <span className="text-neutral-400 text-[11px] shrink-0">({count})</span>
                </label>
              );
            })}

            {availableTypes.length > 7 && (
              <button
                type="button"
                onClick={() => setShowAllTypes(!showAllTypes)}
                className="text-xs font-semibold text-[#FF580D] hover:underline pt-1 block"
              >
                {showAllTypes ? 'Show less' : `Show more (${availableTypes.length - 7})`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  // If used as Mobile Modal Drawer
  if (isMobileDrawer) {
    if (!isMobileFilterOpen) return null;

    return (
      <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          onClick={() => setIsMobileFilterOpen(false)}
        />

        <div className="fixed inset-y-0 left-0 max-w-full flex">
          <aside className="w-screen max-w-xs bg-white shadow-2xl flex flex-col">
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span>Filter Products</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1.5 text-neutral-500 hover:text-neutral-800 rounded-full"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">{content}</div>

            <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex gap-2">
              <button
                type="button"
                onClick={resetFilters}
                className="w-1/2 py-2.5 px-3 border border-neutral-300 rounded text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-1/2 py-2.5 px-3 bg-[#2A2B2A] hover:bg-black text-white rounded text-xs font-bold shadow-xs"
              >
                Apply Filters
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Desktop Sidebar
  return (
    <aside className="w-64 shrink-0 hidden lg:block bg-white p-5 rounded-xl border border-neutral-200/90 shadow-2xs h-fit sticky top-24">
      {content}
    </aside>
  );
}
