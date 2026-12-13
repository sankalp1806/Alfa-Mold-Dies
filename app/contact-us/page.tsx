import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us - MK Tooling | Solid Carbide CNC Cutters New Delhi',
  description: 'Contact MK Tooling in New Delhi & Noida, India. Phone & WhatsApp: +91 9654592803. Direct supplier of solid carbide CNC cutters, endmills, and ballnose tools.',
};

export default function ContactUsPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-18">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center text-sm text-neutral-500 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li className="mx-2 text-neutral-400">›</li>
            <li className="text-neutral-800 font-medium">Contact Us</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-8 rounded bg-[#FBB03B] text-black font-black text-sm flex items-center justify-center">
              MK
            </span>
            <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">Direct Factory Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-3">
            Contact MK Tooling Engineering Desk
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed max-w-3xl">
            Have questions about cutter speed/feed recommendations, bulk order discounts, or custom carbide cutter specifications? Our technical team in New Delhi is available Monday through Saturday.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-9">
          
          {/* Phone & WhatsApp */}
          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Direct Phone & WhatsApp</h3>
            <p className="text-sm text-neutral-500">
              For instant orders, quotation requests, and live stock queries:
            </p>
            <div className="pt-1">
              <a
                href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry"
                target="_blank"
                rel="noreferrer"
                className="text-base font-extrabold text-neutral-900 hover:text-[#FF580D] transition-colors block"
              >
                +91 9654592803
              </a>
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                ● Live on WhatsApp (Instant Response)
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3.5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Official Email</h3>
            <p className="text-sm text-neutral-500">
              Send formal purchase orders (POs), RFQs, and CAD 3D drawings:
            </p>
            <div className="pt-1">
              <a
                href="mailto:sales@mktooling.com"
                className="text-base font-bold text-neutral-900 hover:text-[#FF580D] transition-colors block"
              >
                sales@mktooling.com
              </a>
              <span className="text-xs text-neutral-400 mt-1 block">
                quotes@mktooling.com
              </span>
            </div>
          </div>

          {/* Factory Location */}
          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Manufacturing Works</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Plot No. 073, Block-A, Phase-II, Hosiery Complex, Gautam Buddha Nagar, Noida, UP - 201301 &amp; New Delhi - 110045, India.
            </p>
            <div className="pt-1 text-xs text-neutral-500 flex items-center gap-2">
              <Clock className="w-4 h-4 text-neutral-400" />
              <span>Mon - Sat: 10:00 AM - 7:00 PM IST</span>
            </div>
          </div>

        </div>

        {/* WhatsApp Fast CTA Banner */}
        <div className="bg-neutral-900 text-white rounded-2xl p-7 sm:p-11 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-sm font-bold uppercase mb-1.5">
              <ShieldCheck className="w-[18px] h-[18px]" />
              <span>100% Factory Direct Assurance</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Start Your Tooling Inquiry on WhatsApp
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Fastest way to get speed/feed recommendations, pricing, and stock confirmation.
            </p>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20regarding%20Carbide%20Cutters"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-7 py-4 rounded-xl flex items-center gap-2.5 transition-colors whitespace-nowrap shadow-xs"
          >
            <MessageSquare className="w-[18px] h-[18px]" />
            <span>Chat with Sales Team Now</span>
          </a>
        </div>

      </div>
    </div>
  );
}
