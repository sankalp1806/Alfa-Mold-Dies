import React from 'react';
import type { Metadata } from 'next';
import CollectionBanner from '@/components/CollectionBanner';
import SubCollections from '@/components/SubCollections';
import FilterSidebar from '@/components/FilterSidebar';
import ProductGrid from '@/components/ProductGrid';
import ValuePropositions from '@/components/ValuePropositions';
import CollectionDescription from '@/components/CollectionDescription';
import { PRODUCTS } from '@/lib/jaibros-data';

export const metadata: Metadata = {
  title: 'Carbide Cutters & Endmills Catalog - MK Tooling | High-Speed CNC Milling',
  description:
    'Browse 290+ precision solid carbide endmills, ballnose cutters, 55/60/65 HRC milling tools, chamfer cutters, DSM titanium tools, and DLC aluminum cutters across 24 categories by MK Tooling. 18% GST input tax credit available.',
};

export default function CarbideCuttersPage() {
  return (
    <div className="bg-[#f5f5f7] min-h-screen">
      {/* 1. Collection Banner with Breadcrumb & Stats */}
      <CollectionBanner totalItems={PRODUCTS.length} />

      {/* 2. Sub-Collections Category Slider */}
      <SubCollections />

      {/* 3. Main Catalog Layout (Desktop Sidebar + Product Grid) */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-7 sm:gap-9 items-start">
          {/* Desktop Filter Sidebar */}
          <FilterSidebar />

          {/* Product Grid with Sorting, Views, and Pagination */}
          <ProductGrid />
        </div>
      </div>

      {/* 4. Value Propositions & Engineering Guide */}
      <ValuePropositions />
      <CollectionDescription />
    </div>
  );
}
