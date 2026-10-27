import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Package, ShieldCheck, CheckCircle2, Phone, ArrowRight, Percent, Factory, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Wholesale & Custom Job Work - MK Tooling New Delhi',
  description: 'Bulk wholesale solid carbide endmills, custom profile grinding, private label CNC tools, and contract mold machining by MK Tooling.',
};

export default function WholesaleCustomJobWorkPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center text-xs text-neutral-500 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li className="mx-2 text-neutral-400">›</li>
            <li className="text-neutral-800 font-medium">Wholesale & Custom Job Work</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
              MK
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">B2B & Industrial Volume</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-4">
            Wholesale Cutter Supply & Custom CNC Tooling Job Work
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            Whether you are a high-volume tool room consuming hundreds of carbide endmills monthly, an industrial distributor looking for OEM private labeling, or require special step-cutters and form tools ground to custom prints, <strong>MK Tooling</strong> provides factory-direct wholesale pricing with guaranteed lead times.
          </p>
        </div>

        {/* Wholesale Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Percent className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Bulk Cutter Packs (10 to 500 pcs)</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Wholesale tier discounts up to 35% off catalog prices for standard 55 HRC, 65 HRC, DLC rainbow coated, and ballnose cutters in bulk industrial packaging.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Custom Form & Step Tools</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Non-standard reach cutters, special corner radii, dovetail milling cutters, chamfer mills, and combined step drill-cutters manufactured to your 2D engineering drawing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Factory className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Annual Tooling Rate Contracts</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Consignment inventory and fixed-rate annual supply agreements for tool rooms and production machining facilities to prevent line stoppage and stockouts.
            </p>
          </div>
        </div>

        {/* B2B Benefits Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs space-y-6 mb-8">
          <h2 className="text-lg font-bold text-neutral-900">Why Tool Rooms Partner with MK Tooling Direct</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-700">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-neutral-900 block mb-0.5">18% GST Input Credit Invoicing</strong>
                <span className="text-neutral-500">Official tax invoices for registered companies with correct HSN 8207 codes.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-neutral-900 block mb-0.5">Laser Marking & Custom Branding</strong>
                <span className="text-neutral-500">Fiber laser etching of your part numbers, company logo, or specific batch numbers on cutter shanks.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-neutral-900 block mb-0.5">Strict Batch Consistency</strong>
                <span className="text-neutral-500">Virgin tungsten carbide rods only, with automated CNC optical inspection on every single shank.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-neutral-900 block mb-0.5">Same-Day Dispatch on Standard Stock</strong>
                <span className="text-neutral-500">Over 10,000 cutters maintained in active stock in our New Delhi central fulfillment center.</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
              Request Wholesale Quotation / Custom Tool Print
            </h2>
            <p className="text-xs text-neutral-400">
              Send your required quantities, sizes, or custom tool sketches directly to our wholesale team.
            </p>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20a%20Wholesale%20or%20Custom%20Tooling%20inquiry"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
          >
            <Phone className="w-4 h-4" />
            <span>Connect on WhatsApp (+91 9654592803)</span>
          </a>
        </div>

      </div>
    </div>
  );
}
