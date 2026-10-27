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
    <div className="bg-[#FAF8F5] min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center text-xs text-neutral-500 font-normal">
            <li>
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
            </li>
            <li className="mx-2 text-neutral-400">›</li>
            <li className="text-neutral-800 font-medium">Terms & Conditions</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D]">MK Tooling Agreements</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Terms of Service & Warranty</h1>
            </div>
          </div>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Welcome to <strong>MK Tooling</strong>. By accessing our catalog, purchasing precision carbide cutters, or commissioning custom mold tooling, you agree to the following terms and industrial conditions.
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/80 shadow-xs space-y-8 text-neutral-700 text-sm leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              1. Product Specifications & Substrate Quality
            </h2>
            <p>
              All carbide endmills, ballnose cutters, and tooling listed on MK Tooling are manufactured from virgin micro-grain tungsten carbide rods with physical hardness tolerances calibrated for 45 HRC to 65 HRC machining.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
              <li>Shank diameter tolerance: h6 standard for precision hydraulic and shrink-fit chucks.</li>
              <li>Cutting diameter tolerance: -0.010mm / -0.020mm for high-precision contouring.</li>
              <li>Coatings (AlTiN, TiAlN, DLC) are applied via industrial cathodic PVD arc deposition.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-emerald-600" />
              2. Tooling Warranty & Defect Guarantee
            </h2>
            <p>
              We guarantee 100% material integrity against manufacturing defects, including micro-cracks, coating delamination upon unboxing, or out-of-tolerance runout prior to machine installation.
            </p>
            <p className="text-neutral-500 text-xs">
              * Note: Operating tools outside recommended speed and feed parameters, improper clamping, dry cutting without adequate coolant/air blast, or operator collision (crash) voids warranty coverage.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-blue-600" />
              3. Orders, Pricing & GST Invoicing
            </h2>
            <p>
              Prices shown in INR include standard industrial packaging. All sales are accompanied by a computerized GST tax invoice displaying our New Delhi registration. 18% Input Tax Credit (ITC) can be claimed by entering your valid GSTIN during purchase.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-purple-600" />
              4. Custom Job Work & Mold Commissioning
            </h2>
            <p>
              Custom plastic injection molds, pressure die casting tooling, and special non-standard cutters are subject to written approval of CAD 3D models or 2D technical drawings before production commences.
            </p>
          </section>

          <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-neutral-500">
              Need technical clarification? Call our engineering desk at <strong>+91 9654592803</strong>.
            </p>
            <Link
              href="/"
              className="bg-neutral-900 hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors"
            >
              Back to Catalog
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
