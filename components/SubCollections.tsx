'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SUB_COLLECTIONS } from '@/lib/jaibros-data';
import { useCart } from './CartContext';

export default function SubCollections() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const { selectedCategory, setSelectedCategory } = useCart();

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory('');
    } else {
      setSelectedCategory(categoryName);
    }
  };

  return (
    <section className="bg-white pt-6 sm:pt-8 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching reference image: Shop By Category (16) */}
        <div className="mb-4 sm:mb-5">
          <h2 className="text-xl sm:text-[22px] font-bold text-[#1f2022] tracking-tight">
            Shop By Category ({SUB_COLLECTIONS.length})
          </h2>
        </div>

        {/* Categories Carousel Container */}
        <div className="relative group/carousel">
          {/* Floating Left Navigation Arrow */}
          <button
            type="button"
            onClick={() => scroll('left')}
            className="hidden sm:flex absolute -left-3 sm:-left-4 top-[40%] -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-neutral-300 text-neutral-700 shadow-md hover:bg-neutral-50 hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/carousel:opacity-100"
            aria-label="Previous categories"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Categories Horizontal Carousel */}
          <div
            ref={sliderRef}
            className="flex gap-3.5 sm:gap-4 md:gap-4.5 overflow-x-auto scrollbar-none scroll-smooth pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {SUB_COLLECTIONS.map((sub) => {
              const isSelected = selectedCategory === sub.name;

              return (
                <button
                  key={sub.name}
                  type="button"
                  onClick={() => handleCategoryClick(sub.name)}
                  className={`group shrink-0 flex flex-col w-[155px] sm:w-[172px] md:w-[182px] lg:w-[188px] rounded-xl sm:rounded-2xl overflow-hidden text-center transition-all duration-200 bg-[#FAF8F5] border ${
                    isSelected
                      ? 'border-neutral-900 shadow-md ring-2 ring-neutral-900/15'
                      : 'border-[#EDE8DE] hover:border-neutral-400 hover:shadow-md'
                  }`}
                >
                  {/* Original Studio Pedestal Photograph */}
                  <div className="relative aspect-square w-full bg-[#ede6c8] overflow-hidden rounded-t-xl sm:rounded-t-2xl">
                    <Image
                      src={sub.image}
                      alt={sub.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                      sizes="(max-width: 640px) 155px, 190px"
                      unoptimized
                    />
                  </div>

                  {/* Clean Category Label matching reference image */}
                  <div className="py-2.5 sm:py-3 px-2 bg-[#FAF8F5] flex items-center justify-center min-h-[46px] rounded-b-xl sm:rounded-b-2xl">
                    <span
                      className={`text-[13px] sm:text-[13.5px] leading-snug line-clamp-1 transition-colors ${
                        isSelected
                          ? 'font-bold text-neutral-950'
                          : 'font-normal sm:font-medium text-[#222222] group-hover:text-black'
                      }`}
                      title={sub.name}
                    >
                      {sub.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Floating Right Navigation Arrow */}
          <button
            type="button"
            onClick={() => scroll('right')}
            className="hidden sm:flex absolute -right-3 sm:-right-4 top-[40%] -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-neutral-300 text-neutral-700 shadow-md hover:bg-neutral-50 hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/carousel:opacity-100"
            aria-label="Next categories"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Bottom Divider Line matching reference image */}
        <div className="border-b border-neutral-200 mt-6 sm:mt-8" />
      </div>
    </section>
  );
}

