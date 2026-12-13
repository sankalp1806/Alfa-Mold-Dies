'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '@/lib/jaibros-data';
import { SPRING_SNAPPY } from '@/lib/apple-motion';
import { useCart } from './CartContext';
import ProductCard from './ProductCard';

interface ProductRowSectionProps {
  title: string;
  eyebrow?: string;
  products: Product[];
  categoryFilter?: string;
  bgClassName?: string;
}

export default function ProductRowSection({
  title,
  eyebrow,
  products,
  categoryFilter = '',
  bgClassName = 'bg-white',
}: ProductRowSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { setSelectedCategory } = useCart();

  const scroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const scrollAmount = direction === 'left' ? -420 : 420;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleViewAll = () => {
    setSelectedCategory(categoryFilter);
    router.push('/carbide-cutters');
  };

  if (products.length === 0) return null;

  return (
    <section className={`${bgClassName} py-12 sm:py-14 border-b border-black/[0.06] overflow-x-hidden`}>
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-7">
          <div>
            {eyebrow && (
              <span className="block text-xs font-bold uppercase tracking-wider text-[#FF580D] type-caption mb-1">
                {eyebrow}
              </span>
            )}
            <h2 className="type-headline text-[22px] sm:text-[28px] font-bold text-[#1d1d1f]">
              {title}
            </h2>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            onClick={handleViewAll}
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#1d1d1f] hover:text-[#FF580D] bg-[#f5f5f7] hover:bg-amber-50 border border-black/[0.08] px-4 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Horizontal Product Carousel */}
        <div className="relative group/row min-w-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            transition={SPRING_SNAPPY}
            onClick={() => scroll('left')}
            className="hidden sm:flex absolute -left-3.5 top-[42%] -translate-y-1/2 w-10 h-10 rounded-full glass-surface text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/row:opacity-100"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <div
            ref={sliderRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto scrollbar-none scroll-edge-mask pb-2 -mx-4 px-6 sm:mx-0 sm:px-4 snap-x snap-mandatory"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="shrink-0 w-[250px] sm:w-[278px] lg:w-[295px] snap-start"
              >
                <ProductCard product={product} viewMode="grid" />
              </div>
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            transition={SPRING_SNAPPY}
            onClick={() => scroll('right')}
            className="hidden sm:flex absolute -right-3.5 top-[42%] -translate-y-1/2 w-10 h-10 rounded-full glass-surface text-neutral-800 shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:scale-105 transition-all z-20 items-center justify-center opacity-0 group-hover/row:opacity-100"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
