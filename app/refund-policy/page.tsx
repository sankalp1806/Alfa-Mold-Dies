import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { RotateCcw, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: '7-Day Refund & Replacement Guarantee - MK Tooling',
  description: 'Learn about MK Tooling 7-day hassle-free replacement and refund guarantee on carbide cutters, endmills, and CNC tooling.',
};

export default function RefundPolicyPage() {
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
            <li className="text-neutral-800 font-medium">Refund & Replacement Guarantee</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">Buyer Protection</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                7-Day Refund & Replacement Guarantee
              </h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed">
            At <strong>MK Tooling</strong>, we inspect every solid carbide endmill and ballnose cutter under optical tool presetting before dispatch. If your shipment arrives damaged or with a dimension mismatch, our 7-Day Guarantee covers you completely.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-9">
          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 font-bold text-base flex items-center justify-center mb-3.5">
              1
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Notify Us in 7 Days</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Send a photo of the received cutter tube/box and invoice to our WhatsApp desk (+91 9654592803) within 7 days of delivery.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-800 font-bold text-base flex items-center justify-center mb-3.5">
              2
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Instant Verification</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Our engineering team verifies the batch number, SKU, and specifications within 4 business hours.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-base flex items-center justify-center mb-3.5">
              3
            </div>
            <h3 className="font-bold text-neutral-900 text-base mb-2">Replacement or Refund</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              We dispatch a free replacement via express air cargo or issue a 100% refund to your original UPI/bank account.
            </p>
          </div>
        </div>

        {/* Policy Details Card */}
        <div className="bg-white rounded-2xl p-7 sm:p-11 border border-neutral-200/80 shadow-xs space-y-7 text-neutral-700 text-base leading-relaxed">
          
          <div>
            <h2 className="text-lg font-bold text-neutral-900 mb-3.5 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              What is Covered Under the 7-Day Guarantee:
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Wrong Item Delivered:</strong> Shipped size, diameter, shank, or flute length differs from your confirmed order.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Transit Damage:</strong> Cutter arrived chipped or with broken protective container packaging during courier handling.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span><strong>Coating/Substrate Flaw:</strong> Delamination or visible manufacturing flaw prior to cutting on machine.</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900 mb-3.5 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Non-Eligible Returns:
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✗</span>
                <span>Cutters that have already been mounted on machine spindles and subjected to cutting, collision, or regrinding.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✗</span>
                <span>Custom-tailored or custom-ground solid carbide cutters specifically fabricated from buyer-approved drawings.</span>
              </li>
            </ul>
          </div>

          {/* Action Strip */}
          <div className="pt-7 border-t border-neutral-100 bg-neutral-50 -mx-7 -mb-7 p-7 sm:-mx-11 sm:-mb-11 sm:p-9 rounded-b-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <p className="text-sm text-neutral-600">
                Need to request a replacement right now? Chat with our returns coordinator on WhatsApp.
              </p>
            </div>
            <a
              href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20need%20assistance%20with%20a%20Replacement%20or%20Refund"
              target="_blank"
              rel="noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-6 py-3 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Returns Desk</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
