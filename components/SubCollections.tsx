'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { SUB_COLLECTIONS } from '@/lib/catalog-data';
import { SPRING_SNAPPY } from '@/lib/apple-motion';
import { useCart } from './CartContext';

export default function SubCollections() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, dragged: false });
  const pathname = usePathname();
  const router = useRouter();
  const { selectedCategory, setSelectedCategory } = useCart();
  const [showGrid, setShowGrid] = useState(false);

  // Sync URL ?category=<handle> into selectedCategory when visiting /carbide-cutters
  useEffect(() => {
    if (pathname !== '/carbide-cutters' || typeof window === 'undefined') return;
    const catParam = new URLSearchParams(window.location.search).get('category');
    if (catParam) {
      const match = SUB_COLLECTIONS.find(
        (c) => c.handle.toLowerCase() === catParam.toLowerCase() || c.name.toLowerCase() === catParam.toLowerCase()
      );
      if (match && selectedCategory !== match.name) {
        setSelectedCategory(match.name);
      }
    }
  }, [pathname, setSelectedCategory]);

  const activeCategoryObj = SUB_COLLECTIONS.find(
    (c) => c.name === selectedCategory || c.handle === selectedCategory
  );

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (categoryName: string, handle: string) => {
    if (dragState.current.dragged) return;
    if (pathname !== '/carbide-cutters') {
      setSelectedCategory(categoryName);
      router.push(`/carbide-cutters?category=${handle}`);
      return;
    }
    const next = selectedCategory === categoryName ? '' : categoryName;
    setSelectedCategory(next);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sliderRef.current || e.pointerType !== 'mouse') return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: sliderRef.current.scrollLeft,
      dragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !sliderRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 8) {
      dragState.current.dragged = true;
    }
    if (dragState.current.dragged) {
      sliderRef.current.scrollLeft = dragState.current.scrollLeft - dx;
    }
  };

  const handlePointerUp = () => {
    dragState.current.isDown = false;
    setTimeout(() => {
      dragState.current.dragged = false;
    }, 0);
  };

  return (
    <section className="bg-white pt-8 sm:pt-10 pb-6 overflow-x-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        {/* Section Heading */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5 sm:mb-6">
          <div>
            <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#2a2b2a] leading-[1.3]">
              Carbide Cutter Categories ({SUB_COLLECTIONS.length})
            </h2>
            <p className="text-sm text-neutral-500 mt-1">
              Select any category below to filter cutters and inspect full engineering specifications.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {pathname === '/carbide-cutters' && (
              <button
                type="button"
                onClick={() => setShowGrid((prev) => !prev)}
                className="text-sm font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-neutral-200/80 px-4 py-2 rounded-full transition-colors apple-press cursor-pointer"
              >
                {showGrid ? 'Carousel View' : `Show All ${SUB_COLLECTIONS.length} Categories`}
              </button>
            )}
            {pathname !== '/carbide-cutters' && (
              <button
                type="button"
                onClick={() => router.push('/carbide-cutters')}
                className="text-sm font-semibold text-[#FF580D] hover:underline apple-press cursor-pointer"
              >
                View full catalog →
              </button>
            )}
          </div>
        </div>

        {/* Grid View or Horizontal Carousel */}
        {showGrid && pathname === '/carbide-cutters' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5 pb-2">
            {SUB_COLLECTIONS.map((sub) => {
              const isSelected = selectedCategory === sub.name;
              return (
                <motion.button
                  key={sub.handle}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => handleCategoryClick(sub.name, sub.handle)}
                  className={`group flex flex-col rounded-2xl overflow-hidden text-left transition-all duration-200 bg-[#FAF8F5] border cursor-pointer ${
                    isSelected
                      ? 'border-neutral-900 shadow-md ring-2 ring-neutral-900/15'
                      : 'border-black/[0.07] hover:border-black/[0.18] hover:shadow-md'
                  }`}
                >
                  <div className="relative aspect-square w-full bg-[#ede6c8] overflow-hidden">
                    <Image
                      src={sub.image}
                      alt={sub.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                      sizes="(max-width: 640px) 45vw, 210px"
                      unoptimized
                    />
                    <span className="absolute top-2 right-2 bg-black/75 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      {sub.productCount}
                    </span>
                  </div>
                  <div className="p-3 bg-[#FAF8F5] space-y-0.5">
                    <p
                      className={`text-[13.5px] leading-snug line-clamp-1 ${
                        isSelected ? 'font-bold text-neutral-950' : 'font-semibold text-[#1d1d1f]'
                      }`}
                    >
                      {sub.name}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">{sub.hardness}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="relative group/carousel min-w-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={SPRING_SNAPPY}
              onClick={() => scroll('left')}
              className="hidden sm:flex absolute -left-3 sm:-left-4 top-[42%] -translate-y-1/2 w-10 h-10 rounded-full glass-surface text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.1)] hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/carousel:opacity-100"
              aria-label="Previous categories"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div
              ref={sliderRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-none scroll-edge-mask pb-2 -mx-4 px-6 sm:mx-0 sm:px-4 cursor-grab active:cursor-grabbing select-none"
            >
              {SUB_COLLECTIONS.map((sub) => {
                const isSelected = pathname === '/carbide-cutters' && selectedCategory === sub.name;

                return (
                  <motion.button
                    key={sub.handle}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => handleCategoryClick(sub.name, sub.handle)}
                    className={`group shrink-0 flex flex-col w-[170px] sm:w-[192px] md:w-[205px] rounded-2xl overflow-hidden text-center transition-all duration-200 bg-[#FAF8F5] border cursor-pointer ${
                      isSelected
                        ? 'border-neutral-900 shadow-md ring-2 ring-neutral-900/15'
                        : 'border-black/[0.07] hover:border-black/[0.18] hover:shadow-md'
                    }`}
                  >
                    <div className="relative aspect-square w-full bg-[#ede6c8] overflow-hidden rounded-t-2xl">
                      <Image
                        src={sub.image}
                        alt={sub.name}
                        fill
                        draggable={false}
                        className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                        sizes="(max-width: 640px) 170px, 205px"
                        unoptimized
                      />
                      <span className="absolute top-2.5 right-2.5 bg-black/75 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        {sub.productCount}
                      </span>
                    </div>

                    <div className="py-3 sm:py-3.5 px-3 bg-[#FAF8F5] flex flex-col items-center justify-center min-h-[60px] space-y-0.5">
                      <span
                        className={`text-[14px] leading-snug line-clamp-1 transition-colors ${
                          isSelected
                            ? 'font-bold text-neutral-950'
                            : 'font-semibold text-[#1d1d1f] group-hover:text-black'
                        }`}
                        title={sub.name}
                      >
                        {sub.name}
                      </span>
                      <span className="text-[11px] text-neutral-500 line-clamp-1">
                        {sub.hardness || sub.coating}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={SPRING_SNAPPY}
              onClick={() => scroll('right')}
              className="hidden sm:flex absolute -right-3 sm:-right-4 top-[42%] -translate-y-1/2 w-10 h-10 rounded-full glass-surface text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.1)] hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/carousel:opacity-100"
              aria-label="Next categories"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        )}

        {/* Active Category Engineering Specifications Card */}
        {pathname === '/carbide-cutters' && activeCategoryObj && (
          <div className="mt-6 bg-[#FAF8F5] border border-black/[0.08] rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider bg-[#ffd20a] text-[#111111] px-3 py-0.5 rounded-full">
                    {activeCategoryObj.productCount} Tools
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1d1d1f]">
                    {activeCategoryObj.name} Specifications
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {activeCategoryObj.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory('')}
                className="shrink-0 self-start md:self-center text-sm font-semibold text-neutral-700 bg-white border border-black/[0.1] hover:border-black/30 px-4 py-2 rounded-full transition-colors cursor-pointer"
              >
                Show All Categories
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-4 border-t border-black/[0.06] text-sm">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-[18px] h-[18px] text-[#FF580D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Workpiece Hardness
                  </span>
                  <span className="font-bold text-neutral-900">{activeCategoryObj.hardness}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers className="w-[18px] h-[18px] text-[#FF580D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Surface Coating
                  </span>
                  <span className="font-bold text-neutral-900">{activeCategoryObj.coating}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Wrench className="w-[18px] h-[18px] text-[#FF580D] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                    Flute Geometry
                  </span>
                  <span className="font-bold text-neutral-900">{activeCategoryObj.flutes}</span>
                </div>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                  Recommended Materials
                </span>
                <span className="font-semibold text-neutral-900 line-clamp-2">
                  {activeCategoryObj.applications}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="border-b border-black/[0.06] mt-7 sm:mt-9" />
      </div>
    </section>
  );
}
