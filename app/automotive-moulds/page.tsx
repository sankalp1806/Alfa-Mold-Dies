import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Car, ShieldCheck, CheckCircle2, Phone, ArrowRight, Gauge, Wrench, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Automotive & 2-Wheeler Moulds - MK Tooling New Delhi',
  description: 'Precision molds for automotive, motorcycle, and scooter plastic and die cast parts. OEM grade tooling manufactured by MK Tooling in New Delhi.',
};

export default function AutomotiveMouldsPage() {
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
            <li className="text-neutral-800 font-medium">Automotive & 2-Wheeler Moulds</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded bg-[#FBB03B] text-black font-black text-xs flex items-center justify-center">
              MK
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">OEM Automotive Tooling</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight mb-4">
            Automotive & Two-Wheeler Parts Moulds
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl">
            <strong>MK Tooling</strong> provides robust tooling solutions for India&apos;s leading automotive Tier-1, Tier-2, and aftermarket manufacturers. From two-wheeler air filter housings, headlamp bezels, and mudguards to commercial vehicle engine brackets and interior trim molds, our tooling is engineered to rigorous automotive tolerances.
          </p>
        </div>

        {/* Sectors Served Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Two-Wheeler Plastic Components</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Moulds for motorcycle air filter bodies, side covers, front fender brackets, chain covers, tool boxes, and handle switch housings in high-impact polymers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Gauge className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Engine Bay & Under-the-Hood</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              High-heat resistant glass-filled nylon (PA66 GF30) moulds for radiator fan shrouds, fuse boxes, oil reservoir caps, and wire harness conduits.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-neutral-900 text-base">Die Cast Engine Brackets</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Aluminum pressure die casting tools for alternator brackets, throttle body housings, clutch levers, and transmission support brackets.
            </p>
          </div>
        </div>

        {/* Quality Standards Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs space-y-5 mb-8">
          <h2 className="text-lg font-bold text-neutral-900">Automotive Quality & Validation Standards</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-700">
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>CMM Dimensional Inspection</span>
              </div>
              <p className="text-neutral-500">
                Full 3D coordinate measuring machine inspection against CAD surface models before trial sampling.
              </p>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>T0 / T1 Initial Sample Reports</span>
              </div>
              <p className="text-neutral-500">
                First trial shot samples provided with complete ISIR (Initial Sample Inspection Report) and CPK data.
              </p>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Hardened Tool Steel In Core/Cavities</span>
              </div>
              <p className="text-neutral-500">
                H13, P20, and imported Japanese/German steels heat treated with certified hardness test certificates.
              </p>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Fast Lead Times & In-House Trialing</span>
              </div>
              <p className="text-neutral-500">
                Complete tool manufacturing from CAD to T1 sample within 35 to 45 calendar days.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-neutral-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
              Discuss Your Automotive Tooling Project
            </h2>
            <p className="text-xs text-neutral-400">
              Direct consultation with our senior mold design engineers in New Delhi.
            </p>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20have%20an%20inquiry%20regarding%20Automotive%20Moulds"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
          >
            <Phone className="w-4 h-4" />
            <span>Consult on WhatsApp (+91 9654592803)</span>
          </a>
        </div>

      </div>
    </div>
  );
}
