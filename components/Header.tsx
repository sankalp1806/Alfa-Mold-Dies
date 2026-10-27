'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  Search,
  Mic,
  User,
  ShoppingBag,
  Phone,
  ChevronDown,
  Sparkles,
  Heart,
} from 'lucide-react';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

export default function Header() {
  const { cartCount, setIsCartOpen, searchQuery, setSearchQuery, wishlist } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      {/* 1. Announcement Bar */}
      <div className="bg-[#FBB03B] text-neutral-900 text-xs font-semibold py-2 px-4 text-center tracking-tight flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-neutral-950 fill-neutral-950" />
        <span>Get Rs.100 Flat Discount on your First Order • Use Code: <span className="underline font-bold">MK100</span></span>
      </div>

      {/* 2. Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo: MK Tooling */}
            <Link href="/" className="shrink-0 flex items-center gap-2.5 group py-1" aria-label="MK Tooling Home">
              <svg className="h-9 sm:h-11 w-auto" viewBox="0 0 220 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Precision Geometric Emblem */}
                <g transform="translate(2, 2)">
                  <polygon points="19,1 36,10 36,28 19,37 2,28 2,10" fill="#111111" stroke="#FBB03B" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M10 26 L10 13 L14 21 L18 13 L18 26" stroke="#FBB03B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 13 L22 26 M27 13 L22 20 L27 26" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* Company Name Typography */}
                <g transform="translate(46, 0)">
                  <text x="0" y="25" fontFamily="'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="900" fontSize="23" fill="#111111" letterSpacing="-0.5">
                    MK
                  </text>
                  <text x="42" y="25" fontFamily="'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif" fontWeight="800" fontSize="19" fill="#FF580D" letterSpacing="-0.2">
                    TOOLING
                  </text>
                </g>
              </svg>
            </Link>

            {/* Live Search Bar (Desktop & Tablet) */}
            <div className="hidden sm:flex flex-1 max-w-xl mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search MK Tooling cutters, endmills, ballnose, tooling..."
                  className="w-full pl-10 pr-12 py-2.5 bg-neutral-50 hover:bg-neutral-100/80 focus:bg-white border border-neutral-300 rounded-full text-xs font-medium text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                    title="Voice search"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Wishlist indicator */}
              <button
                type="button"
                onClick={() => { }}
                className="hidden md:flex p-2 text-neutral-700 hover:text-red-600 hover:bg-neutral-100 rounded-full transition-colors relative"
                aria-label="Wishlist"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Account button & User Dropdown */}
              <div className="relative">
                {user ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                      className="flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors text-xs font-semibold text-neutral-800"
                      aria-label="User Account"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#2A2B2A] text-white flex items-center justify-center font-bold text-[11px]">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="hidden sm:inline truncate max-w-[100px]">
                        {user.name.split(' ')[0]}
                      </span>
                    </button>

                    {isAccountDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-neutral-200 p-3 z-50 animate-in fade-in slide-in-from-top-1 text-xs">
                        <div className="pb-2 border-b border-neutral-100 mb-2">
                          <p className="font-bold text-neutral-900 truncate">{user.name}</p>
                          <p className="text-[11px] text-neutral-500 truncate">{user.phone || user.email}</p>
                          {user.companyName && (
                            <p className="text-[10px] text-amber-700 font-semibold mt-0.5 truncate">{user.companyName}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setIsAccountDropdownOpen(false);
                          }}
                          className="w-full text-left py-1.5 px-2 text-red-600 hover:bg-red-50 rounded font-semibold transition-colors"
                        >
                          Log Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="p-2 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-full transition-colors flex items-center gap-1"
                    aria-label="Account Login"
                    title="Account Login"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden md:inline text-xs font-semibold text-neutral-700">Sign In</span>
                  </button>
                )}
              </div>

              {/* Cart Drawer Toggle */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 bg-[#2A2B2A] hover:bg-black text-white px-3.5 py-2 sm:py-2.5 rounded-full transition-all shadow-xs"
                aria-label={`Cart with ${mounted ? cartCount : 0} items`}
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-[#FBB03B]" />
                  {mounted && cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-[#FF580D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold hidden sm:inline">Cart</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Mobile Search Row */}
        <div className="sm:hidden px-4 pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search Carbide Cutters, Mold Tools..."
              className="w-full pl-9 pr-9 py-2 bg-neutral-100 border border-neutral-200 rounded-full text-xs font-medium text-neutral-900 focus:outline-none focus:border-neutral-900"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 4. Desktop Navigation Bar (Exact Match to Reference Image) */}
        <nav className="hidden lg:block border-t border-b border-neutral-200/70 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              {/* Left Navigation Links */}
              <div className="flex items-center gap-7 text-[14px] font-bold text-neutral-900">
                {/* Shop with Dropdown */}
                <div
                  className="relative group py-4 cursor-pointer"
                  onMouseEnter={() => setActiveDropdown('shop')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button type="button" className="flex items-center gap-1 hover:text-[#FF580D] transition-colors font-bold text-neutral-900">
                    <span>Shop</span>
                    <ChevronDown className="w-3.5 h-3.5 text-neutral-700 group-hover:rotate-180 transition-transform stroke-[2.5]" />
                  </button>

                  {activeDropdown === 'shop' && (
                    <div className="absolute left-0 top-full w-64 bg-white shadow-xl rounded-xl border border-neutral-200 p-3 space-y-1 z-50">
                      <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] transition-colors text-xs font-semibold">
                        Carbide Cutters (All)
                      </Link>
                      <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] transition-colors text-xs font-semibold">
                        Endmill 55 HRC (Milling)
                      </Link>
                      <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] transition-colors text-xs font-semibold">
                        Ballnose 55 HRC (Contouring)
                      </Link>
                      <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] transition-colors text-xs font-semibold">
                        Endmill 65 HRC (Hardened Steels)
                      </Link>
                      <Link href="/" className="block px-3 py-2 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] transition-colors text-xs font-semibold">
                        3 Flute DLC (Aluminum & Non-Ferrous)
                      </Link>
                      <Link
                        href="/plastic-injection-molds"
                        className="block px-3 py-2 rounded-lg bg-amber-50 text-amber-900 font-bold hover:bg-amber-100 transition-colors text-xs"
                      >
                        Plastic Injection Molds Catalog →
                      </Link>
                    </div>
                  )}
                </div>

                <Link href="/" className="hover:text-[#FF580D] transition-colors">
                  Deals
                </Link>
                <Link href="/wholesale-custom-jobwork" className="hover:text-[#FF580D] transition-colors">
                  Wholesale
                </Link>

                {/* Brands with Dropdown */}
                <div
                  className="relative group py-4 cursor-pointer"
                  onMouseEnter={() => setActiveDropdown('brands')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button type="button" className="flex items-center gap-1 hover:text-[#FF580D] transition-colors font-bold text-neutral-900">
                    <span>Brands</span>
                    <ChevronDown className="w-3.5 h-3.5 text-neutral-700 group-hover:rotate-180 transition-transform stroke-[2.5]" />
                  </button>

                  {activeDropdown === 'brands' && (
                    <div className="absolute left-0 top-full w-52 bg-white shadow-xl rounded-xl border border-neutral-200 p-2.5 space-y-1 z-50">
                      <span className="block px-3 py-1.5 text-[11px] font-bold text-neutral-400 uppercase">Partner Tooling</span>
                      <Link href="/" className="block px-3 py-1.5 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] text-xs font-semibold">
                        Tabikut (231)
                      </Link>
                      <Link href="/" className="block px-3 py-1.5 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] text-xs font-semibold">
                        Sharp Tools (10)
                      </Link>
                      <Link href="/" className="block px-3 py-1.5 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] text-xs font-semibold">
                        STS (10)
                      </Link>
                      <Link href="/" className="block px-3 py-1.5 rounded-lg hover:bg-neutral-50 hover:text-[#FF580D] text-xs font-semibold">
                        Kataria (1)
                      </Link>
                    </div>
                  )}
                </div>

                <Link href="/" className="hover:text-[#FF580D] transition-colors">
                  New Arrivals
                </Link>
              </div>

              {/* Right Navigation Links & Call Us Button */}
              <div className="flex items-center gap-7 text-[13.5px] font-medium text-neutral-700">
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

                {/* Call us outline pill button matching reference */}
                <a
                  href="tel:+919654592803"
                  className="flex items-center gap-2 border-[1.8px] border-[#FBB03B] hover:bg-amber-50/60 text-neutral-900 font-bold px-4 py-1.5 rounded-full transition-all text-[13px] shadow-2xs"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Call us</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* 5. Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 max-w-full flex">
            <aside className="w-screen max-w-xs bg-white shadow-2xl flex flex-col">
              <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-neutral-900 text-[#FBB03B] font-black text-xs flex items-center justify-center">
                    MK
                  </div>
                  <span className="font-extrabold text-base text-neutral-900 tracking-tight">MK TOOLING</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-neutral-500 hover:text-neutral-800 rounded-full"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3 text-sm font-semibold text-neutral-800 divide-y divide-neutral-100">
                <div className="space-y-2 pt-1">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 hover:text-[#FF580D]">
                    Carbide Cutters & Endmills
                  </Link>
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 hover:text-[#FF580D]">
                    Deals & Discounts
                  </Link>
                  <Link
                    href="/wholesale-custom-jobwork"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 hover:text-[#FF580D]"
                  >
                    Wholesale & Custom Job Work
                  </Link>
                  <Link
                    href="/plastic-injection-molds"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 text-[#FF580D]"
                  >
                    Plastic Injection Molds Catalog →
                  </Link>
                  <Link
                    href="/pressure-die-casting-molds"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 text-[#FF580D]"
                  >
                    Pressure Die Casting Molds →
                  </Link>
                  <Link
                    href="/automotive-moulds"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 text-[#FF580D]"
                  >
                    Automotive & 2-Wheeler Moulds →
                  </Link>
                </div>

                <div className="space-y-2 pt-4">
                  <Link
                    href="/about-us"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    About MK Tooling
                  </Link>
                  <Link
                    href="/contact-us"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/shipping-delivery"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    Shipping & Delivery
                  </Link>
                  <Link
                    href="/track-order"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    Track your Order
                  </Link>
                  <Link
                    href="/refund-policy"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    7-Day Refund Guarantee
                  </Link>
                  <Link
                    href="/gst-input-credit"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1 text-xs text-neutral-600 hover:text-neutral-900"
                  >
                    GST Invoice & 18% Input Credit
                  </Link>
                </div>

                <div className="pt-4">
                  <a
                    href="tel:+919654592803"
                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-amber-50 border border-amber-300 rounded-lg text-amber-900 font-bold text-xs"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call Hotline: +91 9654592803</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
