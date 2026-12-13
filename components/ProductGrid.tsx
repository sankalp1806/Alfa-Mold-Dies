'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal, Grid, List, ChevronLeft, ChevronRight, PackageX } from 'lucide-react';
import { PRODUCTS } from '@/lib/jaibros-data';
import { SPRING_SNAPPY } from '@/lib/apple-motion';
import { useCart } from './CartContext';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  const {
    searchQuery,
    selectedCategory,
    selectedBrands,
    selectedTypes,
    priceRange,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    setIsMobileFilterOpen,
    resetFilters,
  } = useCart();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = product.title.toLowerCase().includes(q);
        const matchesBrand = product.brand?.toLowerCase().includes(q);
        const matchesType = product.type?.toLowerCase().includes(q);
        const matchesVendor = product.vendor?.toLowerCase().includes(q);
        const matchesSpecs =
          product.hardness?.toLowerCase().includes(q) ||
          product.coating?.toLowerCase().includes(q) ||
          product.suitableMaterials?.toLowerCase().includes(q) ||
          product.categories?.some((c) => c.toLowerCase().includes(q));
        const matchesVariant = product.variants?.some(
          (v) => v.title.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesBrand && !matchesType && !matchesVendor && !matchesSpecs && !matchesVariant) {
          return false;
        }
      }

      if (selectedCategory) {
        const catLower = selectedCategory.toLowerCase();
        const matchesExactCategory = product.categories?.some(
          (c) =>
            c.toLowerCase() === catLower ||
            c.toLowerCase().replace(/[^a-z0-9]+/g, '-') === catLower.replace(/[^a-z0-9]+/g, '-')
        );

        if (!matchesExactCategory) {
          const matchesFallback =
            product.title.toLowerCase().includes(catLower) ||
            product.type.toLowerCase().includes(catLower) ||
            product.url.toLowerCase().includes(catLower.replace(/\s+/g, '-'));

          if (!matchesFallback) {
            const words = catLower
              .replace(/[()]/g, '')
              .split(' ')
              .filter((w) => w.length > 2);
            const hasWord = words.some(
              (w) => product.title.toLowerCase().includes(w) || product.type.toLowerCase().includes(w)
            );
            if (!hasWord) return false;
          }
        }
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      if (selectedTypes.length > 0 && !selectedTypes.includes(product.type)) {
        return false;
      }

      const price = product.numericPrice || 0;
      if (price < priceRange[0] || price > priceRange[1]) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return (a.numericPrice || 0) - (b.numericPrice || 0);
        case 'price-desc':
          return (b.numericPrice || 0) - (a.numericPrice || 0);
        case 'name-asc':
          return a.title.localeCompare(b.title);
        case 'name-desc':
          return b.title.localeCompare(a.title);
        case 'rating-desc':
          return (b.rating || 0) - (a.rating || 0);
        case 'best-selling':
        default:
          return (b.reviewCount || 0) - (a.reviewCount || 0);
      }
    });
  }, [searchQuery, selectedCategory, selectedBrands, selectedTypes, priceRange, sortBy]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedBrands, selectedTypes, priceRange, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const activeFiltersCount =
    (searchQuery ? 1 : 0) +
    (selectedCategory ? 1 : 0) +
    selectedBrands.length +
    selectedTypes.length +
    (priceRange[0] > 0 || priceRange[1] < 50000 ? 1 : 0);

  return (
    <div className="flex-1 min-w-0">
      {/* Filter & Sort Bar */}
      <div className="bg-white border border-black/[0.07] rounded-2xl p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
        <div className="flex items-center gap-3.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            transition={SPRING_SNAPPY}
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-[#f5f5f7] hover:bg-neutral-200/70 text-[#1d1d1f] text-sm font-semibold py-2.5 px-4 rounded-full transition-colors"
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="bg-[#FF580D] text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </motion.button>

          <div className="flex items-center gap-2.5 text-sm">
            <span className="text-[#6e6e73] font-medium hidden sm:inline">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-[#f5f5f7] hover:bg-neutral-200/60 border border-black/[0.08] rounded-full text-sm font-semibold text-[#1d1d1f] py-2.5 pl-4 pr-9 focus:outline-none focus:border-neutral-900 cursor-pointer transition-colors"
              >
                <option value="best-selling">Best selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="name-asc">Alphabetically, A-Z</option>
                <option value="name-desc">Alphabetically, Z-A</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-[#6e6e73] font-medium hidden md:inline">
            Showing <strong className="text-[#1d1d1f]">{filteredProducts.length === 0 ? 0 : startIndex + 1}</strong> -{' '}
            <strong className="text-[#1d1d1f]">
              {Math.min(startIndex + itemsPerPage, filteredProducts.length)}
            </strong>{' '}
            of <strong className="text-[#1d1d1f]">{filteredProducts.length}</strong> items
          </span>

          {/* Segmented View Mode Toggle */}
          <div className="flex items-center border border-black/[0.07] rounded-full bg-[#f5f5f7] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`relative p-2 rounded-full transition-colors ${
                viewMode === 'grid' ? 'text-[#1d1d1f]' : 'text-neutral-400 hover:text-neutral-700'
              }`}
              title="Grid view"
              aria-label="Grid view"
            >
              {viewMode === 'grid' && (
                <motion.span
                  layoutId="catalogViewMode"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 bg-white rounded-full shadow-2xs border border-black/[0.06]"
                />
              )}
              <Grid className="w-[18px] h-[18px] relative z-10" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`relative p-2 rounded-full transition-colors ${
                viewMode === 'list' ? 'text-[#1d1d1f]' : 'text-neutral-400 hover:text-neutral-700'
              }`}
              title="List view"
              aria-label="List view"
            >
              {viewMode === 'list' && (
                <motion.span
                  layoutId="catalogViewMode"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 bg-white rounded-full shadow-2xs border border-black/[0.06]"
                />
              )}
              <List className="w-[18px] h-[18px] relative z-10" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {currentProducts.length === 0 ? (
        <div className="bg-white border border-black/[0.07] rounded-3xl p-14 text-center my-6">
          <div className="w-18 h-18 bg-[#f5f5f7] rounded-full flex items-center justify-center mx-auto mb-4">
            <PackageX className="w-9 h-9 text-neutral-400" />
          </div>
          <h3 className="type-title text-lg font-bold text-[#1d1d1f] mb-1.5">
            No tools found matching your criteria
          </h3>
          <p className="text-sm text-[#6e6e73] max-w-md mx-auto mb-6">
            Try adjusting your search terms, price slider, or brand filters to see more carbide cutters.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={resetFilters}
            className="bg-[#1d1d1f] hover:bg-black text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-xs"
          >
            Clear All Filters
          </motion.button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7'
              : 'space-y-5'
          }
        >
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} viewMode={viewMode} />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2 pt-6 border-t border-black/[0.07]">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="apple-press p-2.5 rounded-full border border-black/[0.1] bg-white text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .map((page, idx, arr) => {
              const prev = arr[idx - 1];
              return (
                <React.Fragment key={page}>
                  {prev && page - prev > 1 && (
                    <span className="px-2 text-sm text-neutral-400">...</span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className={`apple-press w-10 h-10 rounded-full text-sm font-semibold transition-colors ${
                      currentPage === page
                        ? 'bg-[#1d1d1f] text-white shadow-xs'
                        : 'border border-black/[0.1] bg-white text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {page}
                  </button>
                </React.Fragment>
              );
            })}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="apple-press p-2.5 rounded-full border border-black/[0.1] bg-white text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
