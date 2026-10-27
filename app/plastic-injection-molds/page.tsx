import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Layers, ShieldCheck, CheckCircle2, Phone, ArrowRight, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Plastic Injection Molds - MK Tooling | Manufacturer New Delhi',
  description: 'Custom plastic injection molds manufactured by MK Tooling in New Delhi. Air filter molds, automotive plastics, electrical enclosures, and high-cavity production tooling.',
};

export default function PlasticInjectionMoldsPage() {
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
            <li className="text-neutral-800 font-medium">Plastic Injection Molds</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
              MK
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">Custom Mold Manufacturing</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-4">
            High-Precision Plastic Injection Molds & Tooling
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            <strong>MK Tooling</strong> manufactures high-durability plastic injection molds for automotive components, air filter housings, electrical switchgear, appliances, and industrial packaging. Built with imported pre-hardened and hardened mold steels (P20, 718H, H13, 2316 stainless), our molds are engineered for long life cycles and fast cycle times.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Air Cleaner & Filter Molds</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Specialized molds for automotive air cleaner assemblies, filter frames, end caps, and intake ducts with precision sealing ribs and flash-free parting lines.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Automotive Components</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Complex two-wheeler and four-wheeler plastic components including brackets, clips, bezels, mirror housings, and engine bay enclosures.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Multi-Cavity & Hot Runner</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              High-volume multi-cavity injection molds with balanced cold runner or sequential hot runner systems (Yudo, Mold-Masters) for minimal cycle times.
            </p>
          </div>
        </div>

        {/* Technical Specs Table */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs space-y-6 mb-8">
          <h2 className="text-lg font-bold text-neutral-900">Technical Specifications & Mold Standards</h2>
          <div className="border border-neutral-200 rounded-xl overflow-hidden text-xs">
            <div className="grid grid-cols-2 p-3 bg-neutral-50 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Mold Base Standards</span>
              <span className="font-bold text-neutral-900">DME, HASCO, LKM, or Custom High-Rigidity Steel Bases</span>
            </div>
            <div className="grid grid-cols-2 p-3 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Core & Cavity Steel</span>
              <span className="font-bold text-neutral-900">AISI P20, 718H, DIN 1.2311, H13 (HRC 48-52), 2316 Stainless</span>
            </div>
            <div className="grid grid-cols-2 p-3 bg-neutral-50 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Molding Materials Handled</span>
              <span className="font-bold text-neutral-900">PP, ABS, Nylon (PA6/PA66 + Glass Filled), PC, POM, HDPE, PBT</span>
            </div>
            <div className="grid grid-cols-2 p-3 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Cooling System</span>
              <span className="font-bold text-neutral-900">Conformal & Baffled Water Line Circuitry for Rapid Heat Dissipation</span>
            </div>
            <div className="grid grid-cols-2 p-3 bg-neutral-50">
              <span className="font-semibold text-neutral-600">Expected Mold Life</span>
              <span className="font-bold text-neutral-900">300,000 to 1,000,000+ Shots Guarantee</span>
            </div>
          </div>
        </div>

        {/* RFQ Call to Action */}
        <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
              Have a Mold 3D Drawing or Sample Part?
            </h2>
            <p className="text-xs text-neutral-400">
              Share your STEP, IGES, or 2D CAD file for a formal DFM analysis and quotation.
            </p>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20regarding%20a%20Plastic%20Injection%20Mold"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
          >
            <Phone className="w-4 h-4" />
            <span>Submit Mold RFQ on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}
