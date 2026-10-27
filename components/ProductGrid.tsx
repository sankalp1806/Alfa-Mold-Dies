'use client';

import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid, List, ChevronLeft, ChevronRight, PackageX } from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/jaibros-data';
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

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = product.title.toLowerCase().includes(q);
        const matchesBrand = product.brand?.toLowerCase().includes(q);
        const matchesType = product.type?.toLowerCase().includes(q);
        const matchesVendor = product.vendor?.toLowerCase().includes(q);
        const matchesVariant = product.variants?.some(v => v.title.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q));
        if (!matchesTitle && !matchesBrand && !matchesType && !matchesVendor && !matchesVariant) {
          return false;
        }
      }

      // 2. Category
      if (selectedCategory) {
        const catLower = selectedCategory.toLowerCase();
        // Extract key terms (e.g. 'ballnose', 'endmill', '55 hrc', 'dlc')
        const matchesCategory =
          product.title.toLowerCase().includes(catLower) ||
          product.type.toLowerCase().includes(catLower) ||
          product.url.toLowerCase().includes(catLower.replace(/\s+/g, '-'));
        
        // Also check partial keywords if exact didn't hit
        if (!matchesCategory) {
          const words = catLower.replace(/[()]/g, '').split(' ').filter(w => w.length > 2);
          const hasWord = words.some(w => product.title.toLowerCase().includes(w) || product.type.toLowerCase().includes(w));
          if (!hasWord) return false;
        }
      }

      // 3. Brand
      if (selectedBrands.length > 0) {
        if (!selectedBrands.includes(product.brand)) {
          return false;
        }
      }

      // 4. Product Type
      if (selectedTypes.length > 0) {
        if (!selectedTypes.includes(product.type)) {
          return false;
        }
      }

      // 5. Price Range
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

  // Reset to page 1 on filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedBrands, selectedTypes, priceRange, sortBy]);

  // Pagination calculation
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
      <div className="bg-white border border-neutral-200/90 rounded-xl p-3 sm:p-4 mb-5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="bg-[#FF580D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort Select */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-neutral-500 font-medium hidden sm:inline">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-neutral-50 hover:bg-neutral-100 border border-neutral-300 rounded-lg text-xs font-semibold text-neutral-800 py-2 pl-3 pr-8 focus:outline-none focus:border-neutral-900 cursor-pointer transition-colors"
              >
                <option value="best-selling">Best selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="name-asc">Alphabetically, A-Z</option>
                <option value="name-desc">Alphabetically, Z-A</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-neutral-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* View Mode & Count */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-neutral-500 font-medium hidden md:inline">
            Showing <strong className="text-neutral-900">{filteredProducts.length === 0 ? 0 : startIndex + 1}</strong> -{' '}
            <strong className="text-neutral-900">
              {Math.min(startIndex + itemsPerPage, filteredProducts.length)}
            </strong>{' '}
            of <strong className="text-neutral-900">{filteredProducts.length}</strong> items
          </span>

          <div className="flex items-center border border-neutral-200 rounded-lg overflow-hidden bg-neutral-50 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-neutral-900 shadow-2xs font-semibold'
                  : 'text-neutral-400 hover:text-neutral-700'
              }`}
              title="Grid view"
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-neutral-900 shadow-2xs font-semibold'
                  : 'text-neutral-400 hover:text-neutral-700'
              }`}
              title="List view"
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {currentProducts.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-12 text-center my-6">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <PackageX className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-base font-bold text-neutral-900 mb-1">
            No tools found matching your criteria
          </h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-5">
            Try adjusting your search terms, price slider, or brand filters to see more carbide cutters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="bg-[#2A2B2A] hover:bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-xs"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        /* Products Grid / List */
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
        <div className="mt-8 flex items-center justify-center gap-1.5 pt-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-neutral-300 text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .map((page, idx, arr) => {
              const prev = arr[idx - 1];
              return (
                <React.Fragment key={page}>
                  {prev && page - prev > 1 && (
                    <span className="px-2 text-xs text-neutral-400">...</span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-lg text-xs font-semibold transition-colors ${
                      currentPage === page
                        ? 'bg-[#2A2B2A] text-white shadow-xs'
                        : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100'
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
            className="p-2 rounded-lg border border-neutral-300 text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
