import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { FileCheck, ShieldAlert, Award, RefreshCw, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service & Warranty - MK Tooling | Industrial CNC Terms',
  description: 'Read the Terms and Conditions and Tooling Warranty of MK Tooling. Clear policies on order acceptance, CNC cutter specifications, tolerances, and warranty terms.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen py-12 sm:py-18">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center text-sm text-neutral-500 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li className="mx-2 text-neutral-400">›</li>
            <li className="text-neutral-800 font-medium">Terms & Conditions</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">MK Tooling Agreements</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">Terms of Service & Warranty</h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed">
            Welcome to <strong>MK Tooling</strong>. By accessing our catalog or purchasing precision solid carbide cutters, you agree to the following terms and industrial conditions.
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl p-7 sm:p-11 border border-neutral-200/80 shadow-xs space-y-8 text-neutral-700 text-base leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-amber-600" />
              1. Product Specifications & Substrate Quality
            </h2>
            <p>
              All carbide endmills, ballnose cutters, and tooling listed on MK Tooling are manufactured from virgin micro-grain tungsten carbide rods with physical hardness tolerances calibrated for 45 HRC to 65 HRC machining.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-600">
              <li>Shank diameter tolerance: h6 standard for precision hydraulic and shrink-fit chucks.</li>
              <li>Cutting diameter tolerance: -0.010mm / -0.020mm for high-precision contouring.</li>
              <li>Coatings (AlTiN, TiAlN, DLC) are applied via industrial cathodic PVD arc deposition.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-emerald-600" />
              2. Tooling Warranty & Defect Guarantee
            </h2>
            <p>
              We guarantee 100% material integrity against manufacturing defects, including micro-cracks, coating delamination upon unboxing, or out-of-tolerance runout prior to machine installation.
            </p>
            <p className="text-neutral-500 text-sm">
              * Note: Operating tools outside recommended speed and feed parameters, improper clamping, dry cutting without adequate coolant/air blast, or operator collision (crash) voids warranty coverage.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <RefreshCw className="w-5 h-5 text-blue-600" />
              3. Orders, Pricing & GST Invoicing
            </h2>
            <p>
              Prices shown in INR include standard industrial packaging. All sales are accompanied by a computerized GST tax invoice displaying our New Delhi registration. 18% Input Tax Credit (ITC) can be claimed by entering your valid GSTIN during purchase.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-purple-600" />
              4. Custom Profile Grinding &amp; Special Cutters
            </h2>
            <p>
              Custom-ground profile carbide cutters and special non-standard endmills are subject to written approval of CAD 3D models or 2D technical drawings before production commences.
            </p>
          </section>

          <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-neutral-500">
              Need technical clarification? Call our engineering desk at <strong>+91 9654592803</strong>.
            </p>
            <Link
              href="/carbide-cutters"
              className="bg-neutral-900 hover:bg-black text-white text-sm font-bold px-6 py-3 rounded-full transition-colors apple-press"
            >
              Back to Catalog
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
