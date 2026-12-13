'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Menu,
  X,
  Search,
  Mic,
  User,
  ShoppingBag,
  Phone,
  ChevronDown,
  Heart,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS, SUB_COLLECTIONS } from '@/lib/jaibros-data';
import { SPRING_DEFAULT, SPRING_MOMENTUM, SPRING_SNAPPY, projectVelocity } from '@/lib/apple-motion';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

const ANNOUNCEMENTS = [
  'Get Rs.100 Flat Discount on your First order. Use Code: MK100',
  '18% GST Input Tax Credit Available · Noida & New Delhi Direct Factory',
  'Free Express Shipping Across India on Orders Above ₹999',
];

export default function Header() {
  const router = useRouter();
  const {
    cartCount,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    wishlist,
  } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.variants?.some((v) => v.sku.toLowerCase().includes(q) || v.title.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsSearchFocused(true);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    router.push('/carbide-cutters');
  };

  const navigateToCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setActiveDropdown(null);
    router.push('/carbide-cutters');
  };

  const searchPopover = (
    <AnimatePresence>
      {isSearchFocused && searchQuery.trim().length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.98, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, scale: 0.98, filter: 'blur(4px)' }}
          transition={SPRING_SNAPPY}
          style={{ transformOrigin: 'top center' }}
          className="absolute left-0 right-0 top-full mt-2 bg-white/95 backdrop-blur-2xl rounded-xl border border-black/[0.09] shadow-[0_20px_50px_rgba(0,0,0,0.14)] overflow-hidden z-50"
        >
          {searchMatches.length === 0 ? (
            <div className="p-5 text-sm text-neutral-500 text-center">
              No carbide cutters matched &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="divide-y divide-black/[0.05]">
              {searchMatches.slice(0, 5).map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => setIsSearchFocused(false)}
                  className="flex items-center gap-3.5 p-3.5 hover:bg-black/[0.03] transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-lg bg-[#f4f4f4] border border-black/[0.06] shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-1"
                      sizes="48px"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-neutral-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {item.type} &bull; {item.price}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </Link>
              ))}
              <Link
                href="/carbide-cutters"
                onClick={() => setIsSearchFocused(false)}
                className="flex items-center justify-between px-4 py-3 bg-[#f4f4f4] text-sm font-bold text-[#2a2b2a] hover:text-[#FF580D] transition-colors"
              >
                <span>View all {searchMatches.length} matching tools in Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* 1. Bright Yellow Announcement Bar matching jaibros.com (#ffd20a) */}
      <div className="bg-[#ffd20a] text-[#111111] font-heading text-[13px] sm:text-[14.5px] font-bold py-2.5 px-3 sm:px-4 text-center tracking-normal overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={announcementIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="truncate"
          >
            {ANNOUNCEMENTS[announcementIdx]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Sticky Header matching jaibros.com */}
      <header ref={searchContainerRef} className="sticky top-0 z-40 glass-chrome shadow-[0_1px_12px_rgba(0,0,0,0.04)]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[74px] gap-3 sm:gap-6">
            {/* Mobile Hamburger Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={SPRING_SNAPPY}
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-neutral-800 hover:text-black hover:bg-black/[0.05] rounded-lg transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </motion.button>

            {/* Logo: MK TOOLING + 16 Years Badge */}
            <Link
              href="/"
              className="shrink-0 flex items-center gap-2 group py-1 apple-press"
              aria-label="MK Tooling Home"
            >
              <svg
                className="h-9 sm:h-11 w-auto"
                viewBox="0 0 218 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="translate(2, 2)">
                  <polygon
                    points="19,1 36,10 36,28 19,37 2,28 2,10"
                    fill="#111111"
                    stroke="#ffd20a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 26 L10 13 L14 21 L18 13 L18 26"
                    stroke="#ffd20a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 13 L22 26 M27 13 L22 20 L27 26"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                <g transform="translate(46, 0)">
                  <text
                    x="0"
                    y="25"
                    fontFamily="var(--font-heading-family), 'DM Sans', sans-serif"
                    fontWeight="900"
                    fontSize="22"
                    fill="#111111"
                    letterSpacing="-0.5"
                  >
                    MK
                  </text>
                  <text
                    x="40"
                    y="25"
                    fontFamily="var(--font-heading-family), 'DM Sans', sans-serif"
                    fontWeight="800"
                    fontSize="18"
                    fill="#FF580D"
                    letterSpacing="-0.2"
                  >
                    TOOLING
                  </text>
                  <text
                    x="0"
                    y="37"
                    fontFamily="var(--font-heading-family), 'DM Sans', sans-serif"
                    fontWeight="700"
                    fontSize="8.5"
                    fill="#555555"
                    letterSpacing="0.8"
                  >
                    16 YEARS OF EXCELLENCE
                  </text>
                </g>
              </svg>
            </Link>

            {/* Live Search Bar matching jaibros.com */}
            <div className="hidden sm:flex flex-1 max-w-2xl mx-2 relative">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={handleSearchChange}
                  placeholder="Search for Carbide Cutters, Endmills, Ballnose..."
                  className="w-full pl-11 pr-12 py-2.5 sm:py-3 bg-[#f4f4f4] hover:bg-neutral-200/70 focus:bg-white border border-neutral-200 rounded-[8px] text-sm font-medium text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-900 transition-all"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-0.5"
                    aria-label="Clear search"
                  >
                    <X className="w-[18px] h-[18px]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 p-0.5"
                    title="Voice search"
                    aria-label="Voice search"
                  >
                    <Mic className="w-[18px] h-[18px]" />
                  </button>
                )}
              </form>

              {searchPopover}
            </div>

            {/* Header Right Actions (Clean Jaibros Outline Icons + Badges) */}
            <div className="flex items-center gap-2 sm:gap-3.5">
              {/* Wishlist indicator */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SNAPPY}
                onClick={() => router.push('/carbide-cutters')}
                className="hidden md:flex p-2.5 text-neutral-800 hover:text-red-600 hover:bg-black/[0.04] rounded-full transition-colors relative"
                aria-label="Wishlist"
                title="Wishlist"
              >
                <Heart className="w-[22px] h-[22px] stroke-[1.8]" />
                {mounted && wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 bg-[#ffd20a] text-black text-[11px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </motion.button>

              {/* Account button */}
              <div className="relative">
                {user ? (
                  <div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                      className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors text-sm font-semibold text-neutral-800"
                      aria-label="User Account"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#2a2b2a] text-white flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="hidden sm:inline truncate max-w-[100px]">
                        {user.name.split(' ')[0]}
                      </span>
                    </motion.button>

                    <AnimatePresence>
                      {isAccountDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.95, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -6, scale: 0.95, filter: 'blur(4px)' }}
                          transition={SPRING_SNAPPY}
                          style={{ transformOrigin: 'top right' }}
                          className="absolute right-0 mt-2 w-60 bg-white/95 backdrop-blur-2xl rounded-xl shadow-xl border border-black/[0.08] p-3.5 z-50 text-sm"
                        >
                          <div className="pb-2.5 border-b border-black/[0.06] mb-2.5">
                            <p className="font-bold text-neutral-900 truncate">{user.name}</p>
                            <p className="text-xs text-neutral-500 truncate">
                              {user.phone || user.email}
                            </p>
                            {user.companyName && (
                              <p className="text-[11px] text-amber-700 font-semibold mt-0.5 truncate">
                                {user.companyName}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              logout();
                              setIsAccountDropdownOpen(false);
                            }}
                            className="w-full text-left py-2 px-2.5 text-red-600 hover:bg-red-50 rounded-lg font-semibold transition-colors apple-press"
                          >
                            Log Out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => openAuthModal('login')}
                    className="p-2.5 text-neutral-800 hover:text-black hover:bg-black/[0.04] rounded-full transition-colors flex items-center gap-1"
                    aria-label="Account Login"
                    title="Account Login"
                  >
                    <User className="w-[22px] h-[22px] stroke-[1.8]" />
                  </motion.button>
                )}
              </div>

              {/* Cart Drawer Toggle */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={SPRING_SNAPPY}
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 text-neutral-900 hover:bg-black/[0.04] rounded-full transition-colors relative"
                aria-label={`Cart with ${mounted ? cartCount : 0} items`}
                title="Open Cart"
              >
                <ShoppingBag className="w-[22px] h-[22px] stroke-[1.8]" />
                <AnimatePresence>
                  {mounted && cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={SPRING_MOMENTUM}
                      className="absolute top-0.5 right-0.5 bg-[#ffd20a] text-[#111111] border border-white text-[11px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-extrabold"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* 3. Mobile Search Row */}
        <div className="sm:hidden px-4 pb-3.5 relative">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-neutral-500" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onChange={handleSearchChange}
              placeholder="Search Carbide Cutters, Endmills..."
              className="w-full pl-10 pr-10 py-2.5 bg-[#f4f4f4] border border-neutral-200 rounded-[8px] text-sm font-medium text-neutral-900 focus:outline-none focus:bg-white focus:border-neutral-900 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                aria-label="Clear mobile search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>
          {searchPopover}
        </div>

        {/* 4. Desktop Navigation Bar (Exact match to jaibros.com) */}
        <nav className="hidden lg:block border-t border-black/[0.06]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[54px]">
              {/* Left Navigation Links: Shop v | Deals | Wholesale | Brands v | New Arrivals */}
              <div className="flex items-center gap-8 font-heading text-[15.5px] font-bold text-[#2a2b2a]">
                <div
                  className="relative py-3 cursor-pointer"
                  onMouseEnter={() => setActiveDropdown('shop')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDropdown(null);
                      router.push('/carbide-cutters');
                    }}
                    className="flex items-center gap-1.5 hover:text-[#FF580D] transition-colors font-semibold"
                  >
                    <span>Shop</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === 'shop' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'shop' && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.96, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -6, scale: 0.96, filter: 'blur(4px)' }}
                        transition={SPRING_SNAPPY}
                        style={{ transformOrigin: 'top left' }}
                        className="absolute left-0 top-full w-80 bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.14)] rounded-xl border border-black/[0.08] p-3 space-y-1 z-50"
                      >
                        <button
                          type="button"
                          onClick={() => navigateToCategory('')}
                          className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] transition-colors text-[13.5px] font-semibold apple-press"
                        >
                          All Carbide Cutters ({PRODUCTS.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateToCategory('Endmill - 55 HRC')}
                          className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] transition-colors text-[13.5px] font-semibold apple-press"
                        >
                          Endmill 55 HRC (Milling)
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateToCategory('Ballnose (55 HRC)')}
                          className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] transition-colors text-[13.5px] font-semibold apple-press"
                        >
                          Ballnose 55 HRC (Contouring)
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateToCategory('Endmill (65 HRC)')}
                          className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] transition-colors text-[13.5px] font-semibold apple-press"
                        >
                          Endmill 65 HRC (Hardened Steels)
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateToCategory('Endmill (3 Flute) DLC')}
                          className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] transition-colors text-[13.5px] font-semibold apple-press"
                        >
                          3 Flute DLC (Aluminum)
                        </button>
                        <div className="pt-1.5 mt-1.5 border-t border-black/[0.06] space-y-1">
                          <button
                            type="button"
                            onClick={() => navigateToCategory('Chamfer Cutter')}
                            className="w-full text-left block px-3.5 py-2.5 rounded-lg bg-amber-50 text-amber-900 font-bold hover:bg-amber-100 transition-colors text-[13.5px]"
                          >
                            Chamfer, DSM &amp; Thread Mills →
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateToCategory('Micro Endmill Ballnose')}
                            className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-semibold transition-colors text-[13.5px]"
                          >
                            Micro Endmill &amp; Ballnose →
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateToCategory('Long Neck Cutters')}
                            className="w-full text-left block px-3.5 py-2.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-semibold transition-colors text-[13.5px]"
                          >
                            Long Neck &amp; Corner Radius →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/carbide-cutters" className="hover:text-[#FF580D] transition-colors">
                  Deals
                </Link>

                <Link href="/wholesale-custom-jobwork" className="hover:text-[#FF580D] transition-colors">
                  Wholesale
                </Link>

                {/* Cutter Grades Dropdown */}
                <div
                  className="relative py-3 cursor-pointer"
                  onMouseEnter={() => setActiveDropdown('brands')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1.5 hover:text-[#FF580D] transition-colors font-semibold"
                  >
                    <span>Cutter Series</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === 'brands' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'brands' && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.96, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -6, scale: 0.96, filter: 'blur(4px)' }}
                        transition={SPRING_SNAPPY}
                        style={{ transformOrigin: 'top left' }}
                        className="absolute left-0 top-full w-[480px] bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.14)] rounded-xl border border-black/[0.08] p-3.5 z-50"
                      >
                        <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-black/[0.06]">
                          <span className="text-[11px] font-bold uppercase text-neutral-500 tracking-wider">
                            All {SUB_COLLECTIONS.length} Carbide Cutter Categories
                          </span>
                          <button
                            type="button"
                            onClick={() => navigateToCategory('')}
                            className="text-xs font-bold text-[#FF580D] hover:underline"
                          >
                            View All ({PRODUCTS.length}) →
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 max-h-80 overflow-y-auto pr-1">
                          {SUB_COLLECTIONS.map((sub) => (
                            <button
                              key={sub.handle}
                              type="button"
                              onClick={() => navigateToCategory(sub.name)}
                              className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-100 hover:text-[#FF580D] text-[13px] font-medium transition-colors"
                            >
                              <span className="truncate pr-1">{sub.name}</span>
                              <span className="text-[11px] text-neutral-400 shrink-0">
                                ({sub.productCount})
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/carbide-cutters" className="hover:text-[#FF580D] transition-colors">
                  New Arrivals
                </Link>
              </div>

              {/* Right Navigation Links & Call us pill matching jaibros.com */}
              <div className="flex items-center gap-7 font-heading text-[15px] font-medium text-[#2a2b2a]">
                <Link href="/shipping-delivery" className="hover:text-black transition-colors">
                  Delivery
                </Link>
                <Link href="/track-order" className="hover:text-black transition-colors">
                  Track your Order
                </Link>
                <Link href="/about-us" className="hover:text-black transition-colors">
                  About Us
                </Link>
                <Link href="/contact-us" className="hover:text-black transition-colors">
                  Contact Us
                </Link>

                <motion.a
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING_SNAPPY}
                  href="tel:+919654592803"
                  className="flex items-center gap-2 border-[1.8px] border-[#ffd20a] hover:bg-[#ffd20a]/15 text-[#2a2b2a] font-bold px-4 py-1.5 rounded-full transition-colors text-[13.5px]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call us</span>
                </motion.a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* 5. Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
              onClick={() => setIsMobileMenuOpen(false)}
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
                    setIsMobileMenuOpen(false);
                  }
                }}
                className="w-screen max-w-xs bg-white/95 backdrop-blur-2xl shadow-2xl flex flex-col border-r border-black/[0.08] touch-pan-y"
              >
                <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between bg-[#f4f4f4]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded bg-[#111111] text-[#ffd20a] font-black text-sm flex items-center justify-center">
                      MK
                    </div>
                    <span className="font-extrabold text-lg text-[#111111] tracking-tight">
                      MK TOOLING
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-neutral-500 hover:text-neutral-900 rounded-full apple-press"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5 space-y-3.5 text-base font-semibold text-neutral-800 divide-y divide-black/[0.06]">
                  <div className="space-y-2.5 pt-1">
                    <Link
                      href="/"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 hover:text-[#FF580D]"
                    >
                      Home
                    </Link>
                    <Link
                      href="/carbide-cutters"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 hover:text-[#FF580D]"
                    >
                      Carbide Cutters &amp; Endmills
                    </Link>
                    <Link
                      href="/wholesale-custom-jobwork"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 hover:text-[#FF580D]"
                    >
                      Wholesale Bulk Cutters
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateToCategory('Endmill - 55 HRC');
                      }}
                      className="block py-1.5 text-[#FF580D] text-left w-full"
                    >
                      55 HRC Carbide Endmills →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateToCategory('Ballnose (55 HRC)');
                      }}
                      className="block py-1.5 text-[#FF580D] text-left w-full"
                    >
                      Ballnose Carbide Cutters →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateToCategory('Endmill (65 HRC)');
                      }}
                      className="block py-1.5 text-[#FF580D] text-left w-full"
                    >
                      65 HRC Hardened Cutters →
                    </button>
                  </div>

                  <div className="space-y-2.5 pt-4">
                    <Link
                      href="/about-us"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      About MK Tooling
                    </Link>
                    <Link
                      href="/contact-us"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      Contact Us
                    </Link>
                    <Link
                      href="/shipping-delivery"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      Shipping &amp; Delivery
                    </Link>
                    <Link
                      href="/track-order"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      Track your Order
                    </Link>
                    <Link
                      href="/refund-policy"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      7-Day Refund Guarantee
                    </Link>
                    <Link
                      href="/gst-input-credit"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      GST Invoice &amp; 18% Input Credit
                    </Link>
                  </div>

                  <div className="pt-4">
                    <a
                      href="tel:+919654592803"
                      className="apple-press flex items-center justify-center gap-2 w-full py-3 bg-[#ffd20a] rounded-lg text-black font-bold text-sm"
                    >
                      <Phone className="w-[18px] h-[18px]" />
                      <span>Call Hotline: +91 9654592803</span>
                    </a>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
