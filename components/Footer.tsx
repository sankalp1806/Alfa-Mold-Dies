'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MK_COMPANY } from '@/lib/mk-tooling-data';
import { useCart } from './CartContext';

const EXPLORE_LINKS = [
  { label: 'Carbide Cutters', href: '/carbide-cutters' },
  { label: 'Bulk & Custom', href: '/wholesale-custom-jobwork' },
  { label: 'Vendor Registration', href: '/register-vendor' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact', href: '/contact-us' },
];

const SUPPORT_LINKS = [
  { label: 'Track Order', href: '/track-order' },
  { label: 'Shipping & Delivery', href: '/shipping-delivery' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: '18% GST Credit', href: '/gst-input-credit' },
];

export default function Footer() {
  const { showToast } = useCart();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('✓ Subscribed to MK Tooling updates!');
    setEmail('');
  };

  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-lg bg-[#ffd20a] text-[#111111] font-black text-sm flex items-center justify-center tracking-tight">
                MK
              </span>
              <span className="font-heading text-base font-bold tracking-wider text-white">
                {MK_COMPANY.name}
              </span>
            </Link>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Precision solid carbide CNC cutters &amp; endmills, engineered in Noida &amp; New Delhi.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-400 pt-1">
              <a
                href={`mailto:${MK_COMPANY.email}`}
                className="hover:text-white transition-colors"
              >
                {MK_COMPANY.email}
              </a>
              <span className="text-neutral-700" aria-hidden="true">
                &bull;
              </span>
              <a
                href={`tel:${MK_COMPANY.phonePrimary.replace(/\s+/g, '')}`}
                className="hover:text-white transition-colors"
              >
                {MK_COMPANY.phonePrimary}
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Minimal Updates Form */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Updates
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              New carbide cutter releases and B2B pricing updates.
            </p>
            <form onSubmit={handleNewsletterSubmit}>
              <div className="flex items-center bg-white/[0.06] border border-white/10 focus-within:border-white/30 rounded-xl p-1 transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  aria-label="Email address"
                  className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to updates"
                  className="p-2 rounded-lg bg-[#ffd20a] hover:bg-[#e8bf0a] text-[#111111] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} {MK_COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-neutral-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-neutral-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/legal-notice" className="hover:text-neutral-300 transition-colors">
              Legal Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
