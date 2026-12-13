'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, X, RotateCcw, Filter } from 'lucide-react';
import { PRODUCTS, SUB_COLLECTIONS } from '@/lib/jaibros-data';
import { SPRING_DEFAULT, SPRING_SNAPPY, projectVelocity } from '@/lib/apple-motion';
import { useCart } from './CartContext';

interface FilterSidebarProps {
  isMobileDrawer?: boolean;
}

export default function FilterSidebar({ isMobileDrawer = false }: FilterSidebarProps) {
  const {
    selectedCategory,
    setSelectedCategory,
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

  const [openCategories, setOpenCategories] = useState(true);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [openPrice, setOpenPrice] = useState(true);
  const [openBrand, setOpenBrand] = useState(true);
  const [openType, setOpenType] = useState(true);
  const [showAllTypes, setShowAllTypes] = useState(false);

  const brandCounts: Record<string, number> = {};
  PRODUCTS.forEach((p) => {
    if (p.brand) {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    }
  });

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
    Boolean(selectedCategory) ||
    selectedBrands.length > 0 ||
    selectedTypes.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 50000;

  const displayedCategories = showAllCategories ? SUB_COLLECTIONS : SUB_COLLECTIONS.slice(0, 8);

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.07]">
        <div className="flex items-center gap-2">
          <Filter className="w-[18px] h-[18px] text-neutral-700" />
          <h3 className="text-[13.5px] font-bold text-[#1d1d1f] uppercase tracking-wider type-caption">
            Filters
          </h3>
        </div>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="apple-press flex items-center gap-1 text-[13px] text-red-600 hover:text-red-700 font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* 0. Cutter Categories (All 24 Categories) */}
      <div className="border-b border-black/[0.07] pb-5">
        <button
          type="button"
          onClick={() => setOpenCategories(!openCategories)}
          className="w-full flex items-center justify-between text-left text-[13px] font-bold text-[#1d1d1f] uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors apple-press"
        >
          <span>Categories ({SUB_COLLECTIONS.length})</span>
          {openCategories ? <ChevronUp className="w-[18px] h-[18px]" /> : <ChevronDown className="w-[18px] h-[18px]" />}
        </button>

        {openCategories && (
          <div className="mt-3 space-y-1.5">
            {displayedCategories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.handle}
                  type="button"
                  onClick={() => setSelectedCategory(isSelected ? '' : cat.name)}
                  className={`w-full flex items-center justify-between text-[13.5px] px-3 py-2 rounded-lg transition-colors text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[#1d1d1f] text-white font-semibold'
                      : 'text-neutral-700 hover:bg-[#f5f5f7] hover:text-black'
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className={`text-[11px] shrink-0 ${isSelected ? 'text-[#ffd20a]' : 'text-neutral-400'}`}>
                    ({cat.productCount})
                  </span>
                </button>
              );
            })}
            {SUB_COLLECTIONS.length > 8 && (
              <button
                type="button"
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="text-[13px] font-semibold text-[#FF580D] hover:underline pt-1.5 px-3 block cursor-pointer"
              >
                {showAllCategories ? 'Show fewer categories' : `Show all ${SUB_COLLECTIONS.length} categories`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 1. Price Filter */}
      <div className="border-b border-black/[0.07] pb-5">
        <button
          type="button"
          onClick={() => setOpenPrice(!openPrice)}
          className="w-full flex items-center justify-between text-left text-[13px] font-bold text-[#1d1d1f] uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors apple-press"
        >
          <span>Price (₹)</span>
          {openPrice ? <ChevronUp className="w-[18px] h-[18px]" /> : <ChevronDown className="w-[18px] h-[18px]" />}
        </button>

        {openPrice && (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-2.5 text-[13px]">
              <div>
                <label className="text-xs text-[#6e6e73] mb-1 block">Min Price</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={priceRange[1]}
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange([Math.max(0, Number(e.target.value)), priceRange[1]])
                    }
                    className="w-full pl-6 pr-2 py-2 border border-black/[0.12] rounded-lg text-[13px] font-semibold focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-[#6e6e73] mb-1 block">Max Price</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">
                    ₹
                  </span>
                  <input
                    type="number"
                    min={priceRange[0]}
                    max={50000}
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Math.min(50000, Number(e.target.value))])
                    }
                    className="w-full pl-6 pr-2 py-2 border border-black/[0.12] rounded-lg text-[13px] font-semibold focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>

            <div>
              <input
                type="range"
                min={0}
                max={50000}
                step={250}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-[#1d1d1f] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-400 mt-1">
                <span>₹0</span>
                <span>₹25,000</span>
                <span>₹50,000+</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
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
                    className={`apple-press text-xs px-3 py-1 rounded-full border transition-colors ${
                      isActive
                        ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                        : 'bg-[#f5f5f7] text-neutral-700 border-black/[0.06] hover:border-black/[0.2]'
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
      <div className="border-b border-black/[0.07] pb-5">
        <button
          type="button"
          onClick={() => setOpenBrand(!openBrand)}
          className="w-full flex items-center justify-between text-left text-[13px] font-bold text-[#1d1d1f] uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors apple-press"
        >
          <span>Brand</span>
          {openBrand ? <ChevronUp className="w-[18px] h-[18px]" /> : <ChevronDown className="w-[18px] h-[18px]" />}
        </button>

        {openBrand && (
          <div className="mt-3 space-y-2.5">
            {availableBrands.map(([brand, count]) => {
              const isChecked = selectedBrands.includes(brand);
              return (
                <label
                  key={brand}
                  className="flex items-center justify-between text-[13.5px] text-neutral-700 hover:text-neutral-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-neutral-300 accent-[#1d1d1f] cursor-pointer"
                    />
                    <span className={`group-hover:text-black ${isChecked ? 'font-semibold text-neutral-900' : ''}`}>
                      {brand}
                    </span>
                  </div>
                  <span className="text-neutral-400 text-xs">({count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Product Type Filter */}
      <div className="pb-2">
        <button
          type="button"
          onClick={() => setOpenType(!openType)}
          className="w-full flex items-center justify-between text-left text-[13px] font-bold text-[#1d1d1f] uppercase tracking-wider py-1 hover:text-[#FF580D] transition-colors apple-press"
        >
          <span>Product Type</span>
          {openType ? <ChevronUp className="w-[18px] h-[18px]" /> : <ChevronDown className="w-[18px] h-[18px]" />}
        </button>

        {openType && (
          <div className="mt-3 space-y-2.5">
            {displayedTypes.map(([type, count]) => {
              const isChecked = selectedTypes.includes(type);
              return (
                <label
                  key={type}
                  className="flex items-center justify-between text-[13.5px] text-neutral-700 hover:text-neutral-900 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleType(type)}
                      className="w-4 h-4 rounded border-neutral-300 accent-[#1d1d1f] cursor-pointer shrink-0"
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
                  <span className="text-neutral-400 text-xs shrink-0">({count})</span>
                </label>
              );
            })}

            {availableTypes.length > 7 && (
              <button
                type="button"
                onClick={() => setShowAllTypes(!showAllTypes)}
                className="text-[13px] font-semibold text-[#FF580D] hover:underline pt-1 block"
              >
                {showAllTypes ? 'Show less' : `Show more (${availableTypes.length - 7})`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  // Mobile Swipe-Left-to-Dismiss Filter Drawer
  if (isMobileDrawer) {
    return (
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setIsMobileFilterOpen(false)}
            />

            <div className="fixed inset-y-0 left-0 max-w-full flex">
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={SPRING_DEFAULT}
                drag="x"
                dragDirectionLock
                dragConstraints={{ right: 0 }}
                dragElastic={{ left: 0.45, right: 0.12 }}
                onDragEnd={(_, info) => {
                  const projected = info.offset.x + projectVelocity(info.velocity.x, 0.99);
                  if (projected < -140 || info.offset.x < -100) {
                    setIsMobileFilterOpen(false);
                  }
                }}
                className="w-screen max-w-sm bg-white/95 backdrop-blur-2xl shadow-2xl flex flex-col border-r border-black/[0.08] touch-pan-y"
              >
                <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between bg-[#f5f5f7]/80">
                  <h2 className="type-title text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                    <Filter className="w-[18px] h-[18px]" />
                    <span>Filter Products</span>
                  </h2>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-2 text-neutral-500 hover:text-neutral-900 rounded-full"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">{content}</div>

                <div className="p-4 border-t border-black/[0.07] bg-[#f5f5f7]/80 flex gap-2.5">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="apple-press w-1/2 py-3 px-3 border border-black/[0.12] bg-white rounded-full text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
                  >
                    Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="apple-press w-1/2 py-3 px-3 bg-[#1d1d1f] hover:bg-black text-white rounded-full text-sm font-bold shadow-xs"
                  >
                    Apply Filters
                  </button>
                </div>
              </motion.aside>
            </div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  // Desktop Sticky Sidebar
  return (
    <aside className="w-72 shrink-0 hidden lg:block bg-white p-6 rounded-2xl border border-black/[0.07] shadow-[0_4px_20px_rgba(0,0,0,0.03)] h-fit sticky top-36">
      {content}
    </aside>
  );
}
