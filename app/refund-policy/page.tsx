import React from 'react';
import type { Metadata } from 'next';
import {
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Phone,
  Ban,
} from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Refund & Return Policy | 7-Day Replacement Guarantee — MK Tooling',
  description:
    'MK Tooling offers a 7-day return, replacement, and refund policy for defective, damaged, or mismatched solid carbide cutters. Fast verification and 3–5 business day refund processing.',
  keywords: [
    'MK Tooling Refund Policy',
    '7 day return carbide cutters',
    'CNC endmill replacement guarantee',
    'order cancellation refund India',
  ],
  openGraph: {
    title: 'Refund & Return Policy | MK Tooling',
    description:
      '7-day hassle-free return and replacement guarantee on solid carbide CNC cutters.',
    type: 'website',
  },
};

const TOC = [
  { id: 'overview', label: '1. 7-Day Guarantee Overview' },
  { id: 'how-it-works', label: '2. Return & Claim Process' },
  { id: 'eligibility', label: '3. Eligible vs. Non-Eligible Items' },
  { id: 'cancellation', label: '4. Order Cancellations' },
  { id: 'refund-timelines', label: '5. Refund Inspection & Timelines' },
];

export default function RefundPolicyPage() {
  const whatsappDigits = MK_COMPANY.phonePrimary.replace(/\D/g, '');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Refund & Return Policy - MK Tooling',
    description: metadata.description,
  };

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Refund & Return Policy' },
      ]}
      eyebrow="Buyer Protection"
      metaNote="7-Day Return Window · Last Updated: December 2026"
      title="7-Day Refund & Replacement Policy"
      subtitle={`Every ${MK_COMPANY.name} solid carbide endmill, ballnose cutter, and insert undergoes dimensional and visual verification prior to dispatch. If an order arrives damaged, incorrect, or defective, our 7-Day Guarantee protects your purchase end to end.`}
      icon={<RotateCcw className="w-6 h-6" />}
      iconBgClassName="bg-emerald-600 text-white"
      toc={TOC}
      structuredData={structuredData}
    >
      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            Claim Window
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">7 Days</div>
          <p className="text-xs text-neutral-500 mt-1">From the date of courier delivery</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-[#FF580D] mb-1">
            Engineering Review
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">4 Hours</div>
          <p className="text-xs text-neutral-500 mt-1">Fast batch &amp; SKU verification</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
            Refund Credit
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">3–5 Days</div>
          <p className="text-xs text-neutral-500 mt-1">Business days post-inspection</p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-8 text-[15.5px] leading-relaxed text-neutral-700">
        <section id="overview" className="scroll-mt-28 space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111]">
            1. 7-Day Return &amp; Replacement Overview
          </h2>
          <p>
            We offer a <strong>7-day return and replacement policy</strong> from the date of delivery.
            To be eligible for a return, tools must remain unused, unmounted on any spindle or collet,
            and inside their original protective plastic tube or box with all labels and the accompanying
            GST invoice intact.
          </p>
        </section>

        <section id="how-it-works" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#111111]">
            2. Step-by-Step Return &amp; Claim Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#f4f4f4] p-5 rounded-xl border border-black/[0.05]">
              <div className="w-8 h-8 rounded-lg bg-[#ffd20a] text-[#111111] font-extrabold text-sm flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="font-bold text-[#111111] text-sm mb-1.5">Report Within 7 Days</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Share your Order ID, GST invoice copy, and clear photos/unboxing video on WhatsApp ({MK_COMPANY.phonePrimary}) or email {MK_COMPANY.email}.
              </p>
            </div>

            <div className="bg-[#f4f4f4] p-5 rounded-xl border border-black/[0.05]">
              <div className="w-8 h-8 rounded-lg bg-[#111111] text-[#ffd20a] font-extrabold text-sm flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="font-bold text-[#111111] text-sm mb-1.5">Verification &amp; Pickup</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Our engineering desk validates SKU/batch specs within 4 business hours and schedules reverse courier pickup at no cost for verified defects.
              </p>
            </div>

            <div className="bg-[#f4f4f4] p-5 rounded-xl border border-black/[0.05]">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-extrabold text-sm flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="font-bold text-[#111111] text-sm mb-1.5">Replacement or Refund</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Choose an instant express replacement dispatch or a 100% refund credited to your original UPI, card, or bank account.
              </p>
            </div>
          </div>
        </section>

        <section id="eligibility" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-5">
          <h2 className="font-heading text-xl font-bold text-[#111111]">
            3. Eligible vs. Non-Eligible Returns
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-3">
              <h3 className="font-bold text-emerald-900 text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Covered Under Guarantee</span>
              </h3>
              <ul className="space-y-2 text-sm text-emerald-950/90">
                <li>• Incorrect cutting diameter, shank size, length, or flute count shipped.</li>
                <li>• Transit damage, broken plastic tube, or chipped cutting tip noticed on unboxing.</li>
                <li>• Manufacturing defect, visible PVD coating flaw, or out-of-spec runout prior to use.</li>
                <li>• Unused standard catalog items in sealed original packaging (within 7 days).</li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 space-y-3">
              <h3 className="font-bold text-amber-950 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>Not Eligible for Return</span>
              </h3>
              <ul className="space-y-2 text-sm text-amber-950/90">
                <li>• Cutters already mounted in tool holders, run on CNC spindles, chipped, or reground.</li>
                <li>• Custom-ground profile tools or special lengths fabricated to buyer drawings (unless out of approved tolerance).</li>
                <li>• Items returned without original protective packaging or past the 7-day window.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="cancellation" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Ban className="w-5 h-5 text-[#FF580D] shrink-0" />
            <span>4. Order Cancellations</span>
          </h2>
          <p>
            Standard stock orders can be canceled prior to courier hand-off (typically 2:00 PM IST same
            business day) by messaging our dispatch desk with your Order ID. If an order is canceled
            before shipping or cannot be fulfilled due to stock constraints, a full 100% refund is
            initiated immediately.
          </p>
        </section>

        <section id="refund-timelines" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-blue-600 shrink-0" />
            <span>5. Refund Inspection &amp; Settlement Timelines</span>
          </h2>
          <p>
            Once a returned parcel reaches our New Delhi / Noida quality inspection desk, we notify you
            of approval status within 24 hours. Approved refunds are processed within{' '}
            <strong>3 to 5 business days</strong> to your original payment method (UPI, Net Banking,
            Credit/Debit Card). Depending on your issuing bank, card statements may take up to 7–15
            business days to reflect the credit.
          </p>
          <p className="text-sm text-neutral-500">
            For B2B GST-billed orders, a corresponding GST Credit Note is issued so your input tax
            records remain fully reconciled.
          </p>
        </section>

        {/* Bottom CTA Strip */}
        <div className="bg-[#111111] text-white rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base">Need a Return or Replacement?</h3>
              <p className="text-xs sm:text-sm text-neutral-400">
                Keep your Order ID ready and message our returns desk ({MK_COMPANY.hours}).
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <a
              href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                `Hello ${MK_COMPANY.name}, I need assistance with a 7-Day Return or Replacement.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="apple-press bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-5 py-3 rounded-xl flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Returns Desk</span>
            </a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
