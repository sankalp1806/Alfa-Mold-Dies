import React from 'react';
import type { Metadata } from 'next';
import {
  FileCheck,
  Award,
  ShieldAlert,
  Receipt,
  Wrench,
  Scale,
  CheckCircle2,
  XCircle,
  Clock,
  Shield,
} from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Industrial Tooling Agreement & Warranty — MK Tooling',
  description:
    'Read the Terms and Conditions of MK Tooling covering commercial eligibility, h6 carbide tolerances, 18% GST invoicing, tooling warranty & exclusions, custom profile grinding, and Indian governing law.',
  keywords: [
    'MK Tooling Terms and Conditions',
    'solid carbide cutter warranty',
    'industrial CNC tooling agreement',
    'custom profile grinding terms India',
  ],
  openGraph: {
    title: 'Terms & Conditions | MK Tooling',
    description:
      'Clear commercial terms, dimensional tolerances, GST invoicing rules, and industrial tooling warranty for MK Tooling.',
    type: 'website',
  },
};

const TOC = [
  { id: 'acceptance', label: '01. Acceptance & Eligibility' },
  { id: 'specifications', label: '02. Tolerances & Substrates' },
  { id: 'pricing-gst', label: '03. Pricing & 18% GST Invoicing' },
  { id: 'warranty', label: '04. Tooling Warranty & Exclusions' },
  { id: 'custom-grinding', label: '05. Custom Profile Grinding' },
  { id: 'cancellations-force', label: '06. Modifications & Force Majeure' },
  { id: 'ip-liability', label: '07. IP & Limitation of Liability' },
  { id: 'governing-law', label: '08. Governing Law & Jurisdiction' },
];

const TOLERANCE_SPECS = [
  { parameter: 'Carbide Substrate', standard: 'Virgin sub-micron tungsten carbide (0.4μm grain)' },
  { parameter: 'Shank Diameter Tolerance', standard: 'h6 precision ground (for shrink-fit & ER collets)' },
  { parameter: 'Cutting Diameter Tolerance', standard: '-0.010mm / -0.020mm (series dependent)' },
  { parameter: 'Hardness Coverage', standard: '45 HRC to 65 HRC tool & hardened steels' },
  { parameter: 'PVD / DLC Coatings', standard: 'TiSiN, AlTiN Nano, AlCrN & DLC (non-ferrous)' },
];

export default function TermsAndConditionsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms and Conditions - MK Tooling',
    description: metadata.description,
    publisher: {
      '@type': 'Organization',
      name: MK_COMPANY.name,
      email: MK_COMPANY.email,
      telephone: MK_COMPANY.phonePrimary,
    },
  };

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Terms & Conditions' },
      ]}
      eyebrow="Commercial Agreements"
      metaNote="Effective: December 2026 · Version 2.1"
      title="Terms &amp; Conditions"
      subtitle={`These Terms and Conditions govern your access to the ${MK_COMPANY.name} storefront and apply to all standard catalog orders, bulk B2B supply contracts, and custom solid carbide CNC tooling inquiries.`}
      icon={<FileCheck className="w-6 h-6" />}
      toc={TOC}
      structuredData={structuredData}
    >
      {/* At-a-Glance Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#FF580D] mb-1">
            Precision Standard
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">h6 / 0.4μm</div>
          <p className="text-xs text-neutral-500 mt-1">
            Virgin tungsten carbide &amp; optical inspection
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
            Tax Compliance
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">18% GST ITC</div>
          <p className="text-xs text-neutral-500 mt-1">
            HSN 8207 invoices issued on every B2B order
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            Defect Guarantee
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">7 Days</div>
          <p className="text-xs text-neutral-500 mt-1">
            Covered prior to spindle installation
          </p>
        </div>
      </div>

      {/* Main Document */}
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-9 text-[15.5px] leading-relaxed text-neutral-700">
        {/* 01 */}
        <section id="acceptance" className="scroll-mt-28 space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              01
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111]">
              Acceptance of Terms &amp; Commercial Eligibility
            </h2>
          </div>
          <p>
            By browsing our catalog, requesting a quotation, submitting a vendor onboarding form,
            or placing an order with <strong>{MK_COMPANY.name}</strong>, you confirm that you are
            at least 18 years of age and possess the legal authority to enter into binding
            commercial agreements on behalf of yourself or your registered enterprise.
          </p>
          <p className="text-sm text-neutral-600">
            We reserve the right to revise these Terms &amp; Conditions periodically. Continued use
            of the platform following updates constitutes acceptance of the revised terms.
          </p>
        </section>

        {/* 02 */}
        <section id="specifications" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              02
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Product Specifications, Substrates &amp; Tolerances</span>
            </h2>
          </div>
          <p>
            All solid carbide endmills, ballnose cutters, chamfer mills, and specialty tooling are
            inspected to industrial metrology benchmarks prior to dispatch:
          </p>

          <div className="border border-black/[0.08] rounded-xl overflow-hidden text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-12 bg-[#f4f4f4] px-4 py-3 font-bold text-[#111111] border-b border-black/[0.08]">
              <span className="sm:col-span-5">Technical Parameter</span>
              <span className="sm:col-span-7">MK Tooling Standard</span>
            </div>
            <div className="divide-y divide-black/[0.06]">
              {TOLERANCE_SPECS.map((row) => (
                <div key={row.parameter} className="grid grid-cols-1 sm:grid-cols-12 px-4 py-3 gap-1">
                  <span className="sm:col-span-5 font-semibold text-[#111111]">
                    {row.parameter}
                  </span>
                  <span className="sm:col-span-7 text-neutral-600">{row.standard}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 */}
        <section id="pricing-gst" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              03
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Receipt className="w-5 h-5 text-blue-600 shrink-0" />
              <span>Orders, Pricing &amp; 18% GST Invoicing</span>
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-neutral-600">
            <li>
              <strong>Currency &amp; Pricing:</strong> All listed prices are in Indian Rupees (INR)
              and include protective telescopic industrial packaging. We reserve the right to
              correct typographical pricing errors or adjust rates prior to order dispatch.
            </li>
            <li>
              <strong>Order Acceptance:</strong> An automated order confirmation acknowledges receipt
              of your request; formal contract acceptance occurs upon stock verification and
              dispatch confirmation.
            </li>
            <li>
              <strong>GST Tax Invoices (HSN 8207):</strong> Every commercial shipment carries a
              computerized GST tax invoice issued under our registered GSTINs ({MK_COMPANY.gstinUP}{' '}
              / {MK_COMPANY.gstinDelhi}). Provide your valid 15-digit GSTIN at checkout to claim
              18% Input Tax Credit.
            </li>
          </ul>
        </section>

        {/* 04 */}
        <section id="warranty" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              04
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Tooling Warranty &amp; Operational Exclusions</span>
            </h2>
          </div>
          <p>
            Solid carbide cutting tools are precision wear consumables. Our warranty covers verified
            pre-use defects upon unboxing while excluding damage resulting from CNC machining
            parameters:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-2.5">
              <h3 className="font-heading font-bold text-emerald-950 text-sm uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Covered Under Warranty</span>
              </h3>
              <ul className="space-y-2 text-sm text-emerald-950/90">
                <li>• Substrate micro-cracks or chipped edges noticed before installation.</li>
                <li>• PVD coating peeling or delamination prior to cutting.</li>
                <li>• Out-of-tolerance shank runout or incorrect size/flute shipped.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 space-y-2.5">
              <h3 className="font-heading font-bold text-amber-950 text-sm uppercase tracking-wider flex items-center gap-2">
                <XCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Operational Exclusions</span>
              </h3>
              <ul className="space-y-2 text-sm text-amber-950/90">
                <li>• Breakage from excessive RPM, feed rate, or improper depth of cut.</li>
                <li>• Thermal shock from inadequate air-blast, mist, or flood coolant.</li>
                <li>• Spindle crashes, worn collets (runout &gt; 0.01mm), or regrinding.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 05 */}
        <section id="custom-grinding" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              05
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#FF580D] shrink-0" />
              <span>Custom Profile Grinding &amp; Special Tooling</span>
            </h2>
          </div>
          <p>
            Custom-ground form cutters, step drills, special corner-radius mills, and non-standard
            overall lengths require formal written buyer approval of 2D engineering drawings or 3D
            CAD files prior to grinding. Once production commences, custom jobwork orders cannot be
            canceled or returned unless verified outside agreed drawing tolerances.
          </p>
        </section>

        {/* 06 */}
        <section id="cancellations-force" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              06
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600 shrink-0" />
              <span>Order Modifications, Cancellations &amp; Force Majeure</span>
            </h2>
          </div>
          <p>
            Standard stock orders may be modified or canceled prior to courier hand-off (typically
            2:00 PM IST on business days). Neither party shall be liable for delays caused by events
            beyond reasonable control, including raw tungsten carbide supply disruptions, severe
            weather, carrier embargoes, or statutory lockdowns.
          </p>
        </section>

        {/* 07 */}
        <section id="ip-liability" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              07
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Shield className="w-5 h-5 text-neutral-700 shrink-0" />
              <span>Intellectual Property &amp; Limitation of Liability</span>
            </h2>
          </div>
          <p>
            All site branding, technical guides, and catalog content are the property of{' '}
            {MK_COMPANY.name} or respective partner manufacturers. To the maximum extent permitted
            by applicable Indian law, {MK_COMPANY.name}&apos;s aggregate liability arising out of any
            order or product claim shall not exceed the net invoice amount paid for the specific
            goods giving rise to the claim.
          </p>
        </section>

        {/* 08 */}
        <section id="governing-law" className="scroll-mt-28 pt-7 border-t border-black/[0.06] space-y-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-heading font-bold text-xs shrink-0">
              08
            </span>
            <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-600 shrink-0" />
              <span>Governing Law &amp; Dispute Resolution</span>
            </h2>
          </div>
          <p>
            These Terms &amp; Conditions are governed by the laws of India. Any unresolved dispute
            arising from transactions or website usage shall be subject to the exclusive
            jurisdiction of the competent courts in New Delhi / Gautam Buddha Nagar, Uttar Pradesh.
          </p>
        </section>

        {/* Clean Summary Contact Strip */}
        <div className="bg-[#f4f4f4] rounded-xl p-5 sm:p-6 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm text-neutral-700">
            <strong className="text-[#111111] block">Commercial &amp; Compliance Desk</strong>
            <span>
              {MK_COMPANY.name} · {MK_COMPANY.hours}
            </span>
          </div>
          <div className="text-sm font-semibold text-[#111111]">
            {MK_COMPANY.phonePrimary} &bull; {MK_COMPANY.email}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
