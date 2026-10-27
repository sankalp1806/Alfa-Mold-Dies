import React from 'react';
import CollectionBanner from '@/components/CollectionBanner';
import SubCollections from '@/components/SubCollections';
import FilterSidebar from '@/components/FilterSidebar';
import ProductGrid from '@/components/ProductGrid';
import { PRODUCTS } from '@/lib/jaibros-data';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Collection Banner with Breadcrumb & Stats (50 Items) */}
      <CollectionBanner totalItems={50} />

      {/* 2. Sub-Collections Category Slider */}
      <SubCollections />

      {/* 3. Main Catalog Layout (Desktop Sidebar + Product Grid) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <FilterSidebar />

          {/* Product Grid with Sorting, Views, and Pagination */}
          <ProductGrid />
        </div>
      </div>
    </div>
  );
}
