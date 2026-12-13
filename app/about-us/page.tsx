import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Building2, Award, Cpu, Users, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - MK Tooling | Solid Carbide CNC Cutters & Endmills',
  description: 'Learn about MK Tooling, established in 2010 in New Delhi. Direct manufacturer and supplier of precision solid carbide CNC milling cutters, endmills, and ballnose tools.',
};

export default function AboutUsPage() {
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
            <li className="text-neutral-800 font-medium">About Our Company</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-7 sm:p-14 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3 mb-3.5">
            <span className="w-8 h-8 rounded bg-[#FBB03B] text-black font-black text-sm flex items-center justify-center">
              MK
            </span>
            <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">Established 2010 • Noida &amp; New Delhi, India</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-neutral-900 tracking-tight mb-5 leading-tight">
            Engineering Precision in Solid Carbide CNC Cutters &amp; High-Speed Endmills
          </h1>
          <p className="text-base sm:text-[17px] text-neutral-600 leading-relaxed max-w-4xl">
            <strong>MK Tooling</strong> is a Partnership firm established in <strong>2010</strong> and led by Managing Partner <strong>Mr. Afzal Ahmad Khan</strong>. Operating facilities at <strong>Plot No. 073, Block-A, Phase-II, Hosiery Complex, Noida, UP - 201301</strong> and New Delhi - 110045 (GSTIN: <strong>09AARFA4712C1ZM</strong> / <strong>07AARFA4712C1ZQ</strong>), we specialize in <strong>Solid Carbide CNC Cutters</strong> including 55 HRC &amp; 65 HRC Flat Endmills, Ballnose Cutters, Corner Radius Endmills, 3-Flute Aluminum DLC Cutters, Roughing Cutters, and Micro Endmills.
          </p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-9">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-3xl sm:text-4xl font-black text-neutral-900 mb-1.5">2010</div>
            <p className="text-sm text-neutral-500 font-medium">Year Established</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-3xl sm:text-4xl font-black text-[#FF580D] mb-1.5">50+</div>
            <p className="text-sm text-neutral-500 font-medium">Carbide Cutter SKUs</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-3xl sm:text-4xl font-black text-neutral-900 mb-1.5">55-65 HRC</div>
            <p className="text-sm text-neutral-500 font-medium">Cutter Hardness Specs</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 text-center shadow-xs">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 mb-1.5">100%</div>
            <p className="text-sm text-neutral-500 font-medium">GST Compliant ITC</p>
          </div>
        </div>

        {/* Facilities & Core Competencies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-9">
          <div className="bg-white rounded-2xl p-7 sm:p-9 border border-neutral-200/80 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900">Modern CNC & Toolroom Infrastructure</h2>
            <p className="text-sm sm:text-[15.5px] text-neutral-600 leading-relaxed">
              Our New Delhi manufacturing facility is outfitted with multi-axis CNC grinding centers, high-speed VMC vertical machining centers, EDM wire-cut and spark erosion machinery, and optical tool presetting equipment.
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>5-Axis CNC Tool & Cutter Grinding</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Sub-Micron Profile Metrology & Quality Inspection</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>PVD Arc Cathodic Coating (AlTiN, TiAlN, DLC)</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-7 sm:p-9 border border-neutral-200/80 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900">Quality Assurance & Engineering First</h2>
            <p className="text-sm sm:text-[15.5px] text-neutral-600 leading-relaxed">
              Whether supplying standard solid carbide cutters in batches of 10 to 500, or custom-ground step and profile endmills for high-speed CNC machining, every cutter adheres to rigorous dimensional tolerances and metallurgical verification.
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pre-hardened & Hardened Tool Steel (P20, H13, D2, S7)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Virgin Tungsten Carbide Substrates (0.4μm grain size)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Full GST Invoices with 18% Input Tax Credit</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-neutral-950 text-white rounded-2xl p-7 sm:p-11 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">
              Ready to Partner with MK Tooling?
            </h2>
            <p className="text-sm text-neutral-400">
              Explore our in-stock carbide cutters or submit your custom tooling RFQ.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/carbide-cutters"
              className="bg-[#FF580D] hover:bg-[#e04d0b] text-white text-sm font-bold px-6 py-3 rounded-full transition-colors apple-press"
            >
              Shop Carbide Cutters
            </Link>
            <Link
              href="/wholesale-custom-jobwork"
              className="bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors border border-neutral-700"
            >
              Wholesale & Custom Job Work
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
