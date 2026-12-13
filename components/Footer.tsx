'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { MK_COMPANY } from '@/lib/mk-tooling-data';
import { useCart } from './CartContext';

export default function Footer() {
  const { showToast } = useCart();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast('✓ Thank you for subscribing to MK Tooling updates!');
    setEmail('');
  };

  return (
    <footer className="bg-black text-white pt-14 pb-10 border-t border-neutral-800">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-neutral-800">
          {/* Col 1: MK TOOLING Company & Contact Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#ffd20a] text-black font-black text-base flex items-center justify-center">
                MK
              </div>
              <div>
                <h3 className="font-heading text-[17px] font-bold text-white tracking-wider">
                  {MK_COMPANY.name}
                </h3>
                <p className="text-xs text-neutral-400">Est. {MK_COMPANY.established} · Partnership Firm</p>
              </div>
            </div>

            <p className="text-[13.5px] text-neutral-400 leading-relaxed">
              Manufacturer, Exporter &amp; Supplier of High-Precision Solid Carbide Cutters, Endmills, Ballnose Cutters, and DLC Non-Ferrous CNC Milling Tools.
            </p>

            <div className="text-[13.5px] text-neutral-300 space-y-2.5 pt-1">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ffd20a] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Noida Works:</strong> {MK_COMPANY.noidaAddress}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ffd20a] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Delhi Office:</strong> {MK_COMPANY.delhiAddress}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#ffd20a] shrink-0" />
                <span>
                  GSTIN: {MK_COMPANY.gstinUP} · {MK_COMPANY.gstinDelhi}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#ffd20a] shrink-0" />
                <span>Operating Hours: {MK_COMPANY.hours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ffd20a] shrink-0" />
                <span>
                  Want Help?{' '}
                  <a
                    href="https://wa.me/919654592803"
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-white hover:text-[#ffd20a]"
                  >
                    Click Here
                  </a>{' '}
                  or call {MK_COMPANY.phonePrimary}
                </span>
              </p>
            </div>
          </div>

          {/* Col 2: Help (Matches jaibros.com Footer) */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-[17px] font-bold text-white">Help</h3>
            <ul className="space-y-3 text-[14.5px] text-neutral-200">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#ffd20a] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#ffd20a] transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-delivery" className="hover:text-[#ffd20a] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#ffd20a] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/gst-input-credit" className="hover:text-[#ffd20a] transition-colors">
                  GST Invoice &amp; 18% Input Credit
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#ffd20a] transition-colors">
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Our Company (Matches jaibros.com Footer) */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-[17px] font-bold text-white">Our Company</h3>
            <ul className="space-y-3 text-[14.5px] text-neutral-200">
              <li>
                <Link href="/about-us" className="hover:text-[#ffd20a] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#ffd20a] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/carbide-cutters" className="hover:text-[#ffd20a] transition-colors">
                  All Carbide Cutters (292)
                </Link>
              </li>
              <li>
                <Link href="/carbide-cutters?category=endmill-55-hrc" className="hover:text-[#ffd20a] transition-colors">
                  55 HRC, 60 HRC &amp; 65 HRC Endmills
                </Link>
              </li>
              <li>
                <Link href="/carbide-cutters?category=ballnose-55-hrc" className="hover:text-[#ffd20a] transition-colors">
                  Ballnose Carbide Cutters
                </Link>
              </li>
              <li>
                <Link href="/carbide-cutters?category=chamfer-cutter" className="hover:text-[#ffd20a] transition-colors">
                  Chamfer, DLC &amp; DSM Cutters
                </Link>
              </li>
              <li>
                <Link href="/wholesale-custom-jobwork" className="hover:text-[#ffd20a] transition-colors text-[#ffd20a]">
                  Wholesale Bulk Cutters
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter (Exact White Rounded Pill Input matching jaibros.com) */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-[17px] font-bold text-white">Newsletter</h3>
            <p className="text-[14.5px] text-neutral-200 leading-relaxed">
              Sign up for exclusive offers, solid carbide cutter releases, machining speed &amp; feed tips and bulk B2B discounts.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="pt-1">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full bg-white rounded-full py-3.5 pl-5 pr-12 text-sm text-neutral-900 placeholder-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-800 hover:text-black p-1.5 rounded-full transition-colors cursor-pointer"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-[18px] h-[18px]" />
                </button>
              </div>
            </form>

            <div className="pt-2">
              <a
                href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20about%20Carbide%20Cutters"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold py-3 px-4 rounded-full transition-colors"
              >
                <span>Chat on WhatsApp Directly</span>
              </a>
            </div>
          </div>
        </div>

        {/* Payment Badges & Legal Copyright Row */}
        <div className="pt-8 space-y-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {[
              'Snapmint',
              'AMEX',
              'HDFC Bank',
              'Net Banking',
              'MobiKwik',
              'Airtel Pay',
              'VISA',
              'Mastercard',
              'PayPal',
              'RuPay',
              'Paytm',
              'BHIM UPI',
              'PhonePe',
              'Cash on Delivery',
            ].map((badge) => (
              <span
                key={badge}
                className="bg-white text-neutral-900 text-[11px] font-bold px-2.5 py-1 rounded-[3px]"
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="text-xs text-neutral-400">
            &copy; 2010 - 2026 {MK_COMPANY.name}. All Rights Reserved. Managing Partner: {MK_COMPANY.managingPartner}.
          </p>
        </div>
      </div>
    </footer>
  );
}
