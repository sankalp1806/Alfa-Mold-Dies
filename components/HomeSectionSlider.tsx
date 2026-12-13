'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Product } from '@/lib/jaibros-data';
import { PedestalCard } from '@/lib/mk-tooling-data';
import { useCart } from './CartContext';

interface HomeSectionSliderProps {
  title: string;
  viewAllHref: string;
  viewAllCategory?: string;
  pedestals: PedestalCard[];
  products: Product[];
}

export default function HomeSectionSlider({
  title,
  viewAllHref,
  viewAllCategory = '',
  pedestals,
  products,
}: HomeSectionSliderProps) {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { setSelectedCategory, toggleWishlist, isInWishlist } = useCart();

  const handleViewAll = () => {
    setSelectedCategory(viewAllCategory);
    router.push(viewAllHref);
  };

  const handlePedestalClick = (card: PedestalCard) => {
    if (card.categoryFilter !== undefined) {
      setSelectedCategory(card.categoryFilter);
    }
    router.push(card.href);
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const scrollByAmount = (dir: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const delta = dir === 'left' ? -el.clientWidth * 0.75 : el.clientWidth * 0.75;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const trackThumbLeft = `${scrollProgress * 65}%`;

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#2a2b2a] leading-[1.3]">
            {title}
          </h2>
          <button
            type="button"
            onClick={handleViewAll}
            className="shrink-0 font-heading bg-[#ffd20a] hover:bg-[#e8bf0a] text-[#000000] text-sm font-bold px-5 py-2.5 rounded-[5px] transition-colors cursor-pointer apple-press"
          >
            View All
          </button>
        </div>

        {/* Tier 1: 5-Column Studio Pedestal Sub-Category Cards */}
        <div className="flex md:grid md:grid-cols-5 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible scrollbar-none pb-2 md:pb-0 mb-6 snap-x snap-mandatory">
          {pedestals.map((card) => (
            <button
              key={card.label}
              type="button"
              onClick={() => handlePedestalClick(card)}
              className="group relative shrink-0 w-[175px] sm:w-[210px] md:w-auto aspect-square rounded-xl overflow-hidden bg-[#ebe5c2] border border-neutral-200/80 snap-start cursor-pointer apple-press"
            >
              <Image
                src={card.image}
                alt={card.label}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                sizes="(max-width: 768px) 210px, 270px"
                unoptimized
              />
              <span className="font-heading absolute bottom-3 left-1/2 -translate-x-1/2 w-[86%] bg-white/95 text-[#2a2b2a] text-xs font-bold uppercase tracking-wide py-1.5 px-2.5 rounded-[4px] shadow-xs text-center truncate">
                {card.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tier 2: 5-Column Horizontal Scrollable Product Row + Slider Controls + Progress Line */}
        <div className="relative group/slider">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            className="hidden md:flex jb-slider-btn items-center justify-center absolute -left-3.5 top-[38%] z-10 opacity-0 group-hover/slider:opacity-100 shadow-lg cursor-pointer"
            aria-label={`Previous ${title}`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-none scroll-smooth pb-4 snap-x snap-mandatory"
          >
            {products.map((product, idx) => {
              const wishlisted = isInWishlist(product.id);
              const isNew = idx === 3;
              return (
                <div
                  key={product.id}
                  className="group shrink-0 w-[198px] sm:w-[235px] lg:w-[calc((100%-80px)/5)] flex flex-col snap-start"
                >
                  <div className="relative aspect-square w-full bg-[#f4f4f4] rounded-[6px] overflow-hidden border border-neutral-200/70">
                    <Link
                      href={product.url}
                      className="block w-full h-full relative"
                      aria-label={product.title}
                    >
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 198px, 270px"
                        unoptimized
                      />
                    </Link>

                    {!product.inStock ? (
                      <span className="absolute top-2.5 left-2.5 z-10 bg-[#2a2b2a] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-[3px]">
                        Sold out
                      </span>
                    ) : isNew ? (
                      <span className="absolute top-2.5 left-2.5 z-10 bg-[#ffd20a] text-[#2a2b2a] text-[11px] font-bold px-2.5 py-0.5 rounded-[3px]">
                        New arrival
                      </span>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white/85 hover:bg-white transition-colors apple-press cursor-pointer"
                      aria-label="Save to Wishlist"
                    >
                      <Heart
                        className={`w-[18px] h-[18px] ${
                          wishlisted
                            ? 'text-[#ffd20a] fill-[#ffd20a]'
                            : 'text-[#FBB03B] fill-none stroke-[2]'
                        }`}
                      />
                    </button>

                    <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 text-xs font-semibold text-neutral-800 bg-white/85 px-2 py-0.5 rounded">
                      <span className="text-[#ffd20a] leading-none">★</span>
                      <span>{product.rating}</span>
                      <span className="text-neutral-400">|</span>
                      <span className="text-neutral-500 font-normal">({product.reviewCount})</span>
                    </div>
                  </div>

                  <div className="pt-3 space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="jb-card-vendor truncate">
                        {product.vendor || 'Tabikut | MK Tooling'}
                      </p>
                      <Link href={product.url} className="block">
                        <h3 className="jb-card-title group-hover:text-[#ff580d] transition-colors line-clamp-2 mt-0.5">
                          {product.title}
                        </h3>
                      </Link>
                    </div>
                    <strong className="jb-card-price block pt-1.5 font-normal">
                      {product.price}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className="hidden md:flex jb-slider-btn items-center justify-center absolute -right-3.5 top-[38%] z-10 opacity-0 group-hover/slider:opacity-100 shadow-lg cursor-pointer"
            aria-label={`Next ${title}`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="w-full h-[2px] bg-neutral-200 rounded-full overflow-hidden relative mt-1">
            <div
              className="h-full bg-[#2a2b2a] rounded-full transition-all duration-150"
              style={{ width: '35%', marginLeft: trackThumbLeft }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
