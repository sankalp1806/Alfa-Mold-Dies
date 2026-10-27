import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Building2, Award, Cpu, Users, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - MK Tooling | Precision Molds, Dies & Solid Carbide Cutters',
  description: 'Learn about MK Tooling, established in 2010 in New Delhi. Leading manufacturer of plastic injection molds, pressure die casting tooling, and solid carbide CNC milling cutters.',
};

export default function AboutUsPage() {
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
            <li className="text-neutral-800 font-medium">About Our Company</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
              MK
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">Established 2010 • New Delhi, India</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-4">
            Engineering Precision in Tooling, Molds & High-Speed Carbide Cutters
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            <strong>MK Tooling</strong> is an established engineering manufacturer and exporter based in New Delhi, India. We specialize in the end-to-end design and manufacturing of <strong>Plastic Injection Molds, Pressure Die Casting Molds, Automotive Components Moulds</strong>, and <strong>High-Precision Solid Carbide Endmills and Ballnose Cutters</strong> for modern CNC and VMC machining centers.
          </p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 mb-1">2010</div>
            <p className="text-xs text-neutral-500 font-medium">Year Established</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#FF580D] mb-1">500+</div>
            <p className="text-xs text-neutral-500 font-medium">Molds & Dies Built</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 mb-1">55-65 HRC</div>
            <p className="text-xs text-neutral-500 font-medium">Cutter Hardness Specs</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 mb-1">100%</div>
            <p className="text-xs text-neutral-500 font-medium">GST Compliant ITC</p>
          </div>
        </div>

        {/* Facilities & Core Competencies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">Modern CNC & Toolroom Infrastructure</h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Our New Delhi manufacturing facility is outfitted with multi-axis CNC grinding centers, high-speed VMC vertical machining centers, EDM wire-cut and spark erosion machinery, and optical tool presetting equipment.
            </p>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>5-Axis CNC Tool & Cutter Grinding</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Sub-Micron Profile Metrology & Quality Inspection</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>PVD Arc Cathodic Coating (AlTiN, TiAlN, DLC)</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">Quality Assurance & Engineering First</h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Whether supplying standard solid carbide cutters in batches of 10 to 500, or delivering a multi-cavity injection mold for an automotive air cleaner, every project adheres to rigorous dimensional tolerances and metallurgical verification.
            </p>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pre-hardened & Hardened Tool Steel (P20, H13, D2, S7)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Virgin Tungsten Carbide Substrates (0.4μm grain size)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Full GST Invoices with 18% Input Tax Credit</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-neutral-950 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
              Ready to Partner with MK Tooling?
            </h2>
            <p className="text-xs text-neutral-400">
              Explore our in-stock carbide cutters or submit your custom tooling RFQ.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="bg-[#FF580D] hover:bg-[#e04d0b] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors"
            >
              Shop Carbide Cutters
            </Link>
            <Link
              href="/wholesale-custom-jobwork"
              className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors border border-neutral-700"
            >
              Wholesale & Custom Job Work
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
