'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, Phone, Clock, MapPin, ExternalLink, ShieldCheck, Award } from 'lucide-react';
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
    <footer className="bg-neutral-950 text-white pt-14 pb-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
          {/* Col 1: MK Tooling Profile & Official Portals */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#FBB03B] text-black font-black text-sm flex items-center justify-center">
                MK
              </div>
              <h3 className="text-sm font-extrabold text-white tracking-wider">
                MK TOOLING
              </h3>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Manufacturer & supplier of Plastic Injection Molds, Pressure Die Casting Molds, Automotive & Two-Wheeler Parts Moulds, and High-Speed CNC Carbide Cutters.
            </p>

            {/* Company Credentials & Internal Links */}
            <div className="space-y-2 pt-1">
              <span className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                Tooling Excellence
              </span>
              <div className="flex flex-col gap-2">
                <Link
                  href="/about-us"
                  className="flex items-center justify-between bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-400/50 px-3 py-2 rounded-lg text-xs text-neutral-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <strong>Factory Profile & CNC Toolroom</strong>
                  </span>
                  <span className="text-neutral-400">→</span>
                </Link>

                <Link
                  href="/wholesale-custom-jobwork"
                  className="flex items-center justify-between bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-400/50 px-3 py-2 rounded-lg text-xs text-neutral-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span>Wholesale & Custom Job Work</span>
                  </span>
                  <span className="text-neutral-400">→</span>
                </Link>
              </div>
            </div>

            {/* Address & Operational Hours */}
            <div className="text-xs text-neutral-400 pt-2 space-y-1.5">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FBB03B] shrink-0 mt-0.5" />
                <span>New Delhi, Delhi - 110045, India</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FBB03B] shrink-0" />
                <span>Mon - Sat: 10:00 AM - 07:00 PM IST</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#FBB03B] shrink-0" />
                <span>Customer Care: +91 9654592803</span>
              </p>
            </div>
          </div>

          {/* Col 2: Help & Policies */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Help & Policies
            </h3>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-amber-400 transition-colors">
                  7-Day Refund & Replacement Guarantee
                </Link>
              </li>
              <li>
                <Link href="/shipping-delivery" className="hover:text-amber-400 transition-colors">
                  Shipping & Delivery Across India
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-amber-400 transition-colors">
                  Terms of Service & Warranty
                </Link>
              </li>
              <li>
                <Link href="/gst-input-credit" className="hover:text-amber-400 transition-colors">
                  GST Invoice & 18% Input Tax Credit
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-amber-400 transition-colors">
                  Track Your Tooling Shipment
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Manufacturing Capabilities */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              MK Tooling
            </h3>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-amber-400 transition-colors flex items-center justify-between"
                >
                  <span>About Our Company (Profile)</span>
                  <span className="text-neutral-500">→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/plastic-injection-molds"
                  className="hover:text-amber-400 transition-colors flex items-center justify-between"
                >
                  <span>Plastic Injection Molds</span>
                  <span className="text-neutral-500">→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pressure-die-casting-molds"
                  className="hover:text-amber-400 transition-colors flex items-center justify-between"
                >
                  <span>Pressure Die Casting Molds</span>
                  <span className="text-neutral-500">→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/automotive-moulds"
                  className="hover:text-amber-400 transition-colors flex items-center justify-between"
                >
                  <span>Automotive & 2-Wheeler Moulds</span>
                  <span className="text-neutral-500">→</span>
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors flex items-center justify-between">
                  <span>Carbide Endmills & Ballnose Cutters</span>
                  <span className="text-neutral-500">→</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/wholesale-custom-jobwork"
                  className="hover:text-amber-400 transition-colors flex items-center justify-between text-amber-300"
                >
                  <span>Wholesale & Custom Job Work</span>
                  <span className="text-amber-400">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Inquiries */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Tooling Updates
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe for carbide cutter releases, speed & feed machining recommendations, and bulk B2B discounts.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2 pt-1">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-2.5 pl-3.5 pr-10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FBB03B] transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#FBB03B] hover:bg-[#e59e00] text-black p-1.5 rounded-md transition-colors"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-neutral-500">
                Official quotes and technical data sheets provided upon request.
              </p>
            </form>

            <div className="pt-2">
              <a
                href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20about%20Carbide%20Cutters"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold py-2 px-3 rounded-lg transition-colors"
              >
                <span>Chat on WhatsApp Directly</span>
              </a>
            </div>
          </div>
        </div>

        {/* Payment Badges & Legal Section */}
        <div className="pt-8 space-y-5 text-center">
          {/* Payment method badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {['Snapmint', 'AMEX', 'HDFC Bank', 'Net Banking', 'MobiKwik', 'Airtel Pay', 'VISA', 'Mastercard', 'PayPal', 'RuPay', 'Paytm', 'BHIM UPI', 'PhonePe', 'Cash on Delivery (COD)'].map((badge) => (
              <span
                key={badge}
                className="bg-neutral-900 border border-neutral-800 text-neutral-300 text-[11px] font-semibold px-2.5 py-1 rounded"
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="text-xs text-neutral-300 font-semibold">
            &copy; 2010 - 2026 MK Tooling. All Rights Reserved. New Delhi, Delhi - 110045, India.
          </p>
          <p className="text-[11px] text-neutral-500 max-w-3xl mx-auto leading-relaxed">
            MK Tooling is an established manufacturer & supplier of Plastic Injection Molds for Air Filter Cleaners, Automotive Parts, Two Wheeler Parts, Pressure Die Casting Molds & CNC High-Precision Solid Carbide Cutters.
          </p>
        </div>
      </div>
    </footer>
  );
}
