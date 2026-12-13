import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { FileCheck, Percent, Building2, CheckCircle2, ShieldCheck, Download, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'GST Invoice & 18% Input Tax Credit (ITC) - MK Tooling',
  description: 'Learn how to claim 18% GST Input Tax Credit on your solid carbide CNC cutting tool orders from MK Tooling with valid tax invoices and HSN 8207 codes.',
};

export default function GstInputCreditPage() {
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
            <li className="text-neutral-800 font-medium">GST Invoice & 18% Input Tax Credit</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Percent className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-blue-700">B2B Tax Benefit</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                GST Invoice & 18% Input Tax Credit (ITC)
              </h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed">
            As a registered manufacturer and supplier based in Noida &amp; New Delhi, <strong>MK Tooling</strong> provides valid computerized GST tax invoices with every shipment. Registered manufacturing units, CNC job shops, and enterprises can claim full <strong>18% Input Tax Credit (ITC)</strong> on all solid carbide cutter purchases.
          </p>
        </div>

        {/* Step-by-Step ITC Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-9">
          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-800 font-bold text-base flex items-center justify-center mb-3.5">
              1
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Enter Your GSTIN</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Provide your 15-digit GSTIN number and company name during WhatsApp order or website checkout.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-base flex items-center justify-center mb-3.5">
              2
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Official Tax Invoice</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              We generate a computerized GST invoice with correct HSN code <strong>8207</strong> (interchangeable solid carbide milling tools &amp; cutters).
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-800 font-bold text-base flex items-center justify-center mb-3.5">
              3
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Claim Full 18% ITC</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              We upload the transaction to the GST Portal (GSTR-1), allowing immediate reflection in your GSTR-2B for tax credit.
            </p>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="bg-white rounded-2xl p-7 sm:p-11 border border-neutral-200/80 shadow-xs space-y-8 text-neutral-700 text-base leading-relaxed">
          
          <div>
            <h2 className="text-lg font-bold text-neutral-900 mb-3.5 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-600" />
              Example Tax Savings on a Bulk Tooling Purchase:
            </h2>
            <div className="border border-neutral-200 rounded-xl overflow-hidden text-sm">
              <div className="grid grid-cols-2 p-3.5 bg-neutral-50 border-b border-neutral-200 font-semibold text-neutral-900">
                <span>Tooling Order Value</span>
                <span>₹50,000.00</span>
              </div>
              <div className="grid grid-cols-2 p-3.5 border-b border-neutral-200 text-neutral-700">
                <span>Applicable GST (18%)</span>
                <span>₹9,000.00</span>
              </div>
              <div className="grid grid-cols-2 p-3.5 bg-emerald-50 border-b border-neutral-200 text-emerald-900 font-bold">
                <span>Input Tax Credit (ITC) Claimable in GSTR-3B</span>
                <span>- ₹9,000.00</span>
              </div>
              <div className="grid grid-cols-2 p-4 bg-neutral-900 text-white font-extrabold text-base">
                <span>Net Effective Cost to Your Business</span>
                <span>₹41,000.00</span>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-600" />
              HSN Codes & Tax Classification
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>HSN 8207:</strong> Interchangeable tools for hand tools or machine-tools (solid carbide endmills, ballnoses, drills, reamers, roughers) - 18% GST.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>HSN 8207 90 90:</strong> Custom-ground profile endmills, chamfer cutters, T-slot cutters, and specialty solid carbide CNC tools - 18% GST.</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm text-neutral-500">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Registered in UP (09AARFA4712C1ZM) &amp; Delhi (07AARFA4712C1ZQ) with full GST compliance.</span>
            </div>
            <Link
              href="/carbide-cutters"
              className="bg-neutral-900 hover:bg-black text-white text-sm font-bold px-6 py-3 rounded-full transition-colors apple-press shrink-0"
            >
              Order with GST Invoice
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
