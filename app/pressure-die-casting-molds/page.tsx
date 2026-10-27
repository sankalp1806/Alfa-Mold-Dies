import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Flame, ShieldCheck, CheckCircle2, Phone, ArrowRight, Gauge, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pressure Die Casting Molds (HPDC/LPDC) - MK Tooling New Delhi',
  description: 'High-pressure die casting molds for aluminum, zinc, and magnesium alloys. Precision CNC machined and vacuum heat treated by MK Tooling in New Delhi.',
};

export default function PressureDieCastingMoldsPage() {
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
            <li className="text-neutral-800 font-medium">Pressure Die Casting Molds</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
              MK
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">High-Pressure Tooling</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-4">
            Pressure Die Casting Dies (Aluminum & Zinc Alloys)
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            <strong>MK Tooling</strong> designs and manufactures heavy-duty High Pressure Die Casting (HPDC) and Low Pressure Die Casting (LPDC) dies. Engineered to withstand intense thermal shock and high molten metal injection pressures, our dies deliver high dimensional stability, dense casting microstructures, and extended shot life.
          </p>
        </div>

        {/* Core Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Aluminum Die Casting Dies</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Designed for ADC12, A380, and AlSi9Cu3 alloys. Built with premium H13 / DIN 1.2344 ESR tool steels vacuum hardened to 46-50 HRC to resist heat checking and molten erosion.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Gauge className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Zinc (Zamak) Tooling</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Hot chamber die casting tooling for Zamak 3, Zamak 5, and miniature zinc precision parts. High-speed multi-cavity dies for electrical hardware and lock mechanisms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Runner & Gating Engineering</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Optimized tangential runner profiles, chill vent blocks, and vacuum-assisted evacuation channels to minimize gas porosity and air entrapment in critical castings.
            </p>
          </div>
        </div>

        {/* Technical Data Table */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs space-y-6 mb-8">
          <h2 className="text-lg font-bold text-neutral-900">Die Casting Tooling Technical Parameters</h2>
          <div className="border border-neutral-200 rounded-xl overflow-hidden text-xs">
            <div className="grid grid-cols-2 p-3 bg-neutral-50 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Die Insert Material</span>
              <span className="font-bold text-neutral-900">AISI H13 Premium, DIN 1.2344 ESR, Böhler W302 / Dievar Grade</span>
            </div>
            <div className="grid grid-cols-2 p-3 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Heat Treatment</span>
              <span className="font-bold text-neutral-900">Multi-Stage Vacuum Hardening + Triple Tempering (46 - 50 HRC)</span>
            </div>
            <div className="grid grid-cols-2 p-3 bg-neutral-50 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Surface Treatment</span>
              <span className="font-bold text-neutral-900">Gas Nitriding / Ferritic Nitrocarburizing (Surface hardness &gt; 65 HRC)</span>
            </div>
            <div className="grid grid-cols-2 p-3 border-b border-neutral-200">
              <span className="font-semibold text-neutral-600">Machine Tonnage Range</span>
              <span className="font-bold text-neutral-900">Suitable for 60T to 850T Cold/Hot Chamber Die Casting Machines</span>
            </div>
            <div className="grid grid-cols-2 p-3 bg-neutral-50">
              <span className="font-semibold text-neutral-600">Die Life Target</span>
              <span className="font-bold text-neutral-900">100,000 to 250,000+ Aluminum Shots with regular maintenance</span>
            </div>
          </div>
        </div>

        {/* RFQ Strip */}
        <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
              Request a Die Casting Tooling Quote
            </h2>
            <p className="text-xs text-neutral-400">
              Share your part drawing, alloy specification, and target tonnage machine parameters.
            </p>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20regarding%20a%20Pressure%20Die%20Casting%20Die"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
          >
            <Phone className="w-4 h-4" />
            <span>Connect with Die Casting Team</span>
          </a>
        </div>

      </div>
    </div>
  );
}
