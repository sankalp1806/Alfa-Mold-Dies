import React from 'react';
import type { Metadata } from 'next';
import { Scale, Building2, FileText, ShieldCheck, AlertCircle } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Legal Notice & Corporate Disclosures | MK Tooling',
  description:
    'Official Legal Notice, statutory business registration, GSTIN details (UP & Delhi), Grievance Redressal Officer, and E-Commerce compliance disclosures for MK Tooling.',
  keywords: [
    'MK Tooling Legal Notice',
    '09AARFA4712C1ZM',
    '07AARFA4712C1ZQ',
    'grievance officer MK Tooling',
  ],
  openGraph: {
    title: 'Legal Notice | MK Tooling',
    description: 'Statutory business registration, GST details, and compliance disclosures.',
    type: 'website',
  },
};

const TOC = [
  { id: 'corporate-identity', label: '1. Business & GST Disclosures' },
  { id: 'ecommerce-compliance', label: '2. E-Commerce & HSN Compliance' },
  { id: 'grievance-redressal', label: '3. Grievance Redressal Mechanism' },
  { id: 'trademarks-disclaimer', label: '4. Trademarks & Technical Disclaimer' },
];

export default function LegalNoticePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Legal Notice - MK Tooling',
    description: metadata.description,
  };

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Legal Notice' },
      ]}
      eyebrow="Statutory Disclosures"
      metaNote={`Est. ${MK_COMPANY.established} · India`}
      title="Legal Notice & Corporate Information"
      subtitle={`Official business registration, tax compliance identifiers, intellectual property notice, and statutory grievance redressal details for ${MK_COMPANY.name}.`}
      icon={<Scale className="w-6 h-6" />}
      toc={TOC}
      structuredData={structuredData}
    >
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-8 text-[15.5px] leading-relaxed text-neutral-700">
        <section id="corporate-identity" className="scroll-mt-28 space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-[#FF580D] shrink-0" />
            <span>1. Business Registration &amp; Tax Identifiers</span>
          </h2>

          <div className="border border-black/[0.08] rounded-xl overflow-hidden text-sm divide-y divide-black/[0.06]">
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5 bg-[#f4f4f4]">
              <span className="font-bold text-[#111111]">Legal Entity Name</span>
              <span className="sm:col-span-2 font-semibold text-[#111111]">
                {MK_COMPANY.name} (Partnership Firm · Est. {MK_COMPANY.established})
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">Managing Partner</span>
              <span className="sm:col-span-2 text-[#111111]">{MK_COMPANY.managingPartner}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">Nature of Business</span>
              <span className="sm:col-span-2 text-[#111111]">{MK_COMPANY.natureOfBusiness}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">Noida Works (UP)</span>
              <span className="sm:col-span-2 text-[#111111]">{MK_COMPANY.noidaAddress}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">New Delhi Office</span>
              <span className="sm:col-span-2 text-[#111111]">{MK_COMPANY.delhiAddress}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">GSTIN (Uttar Pradesh)</span>
              <span className="sm:col-span-2 font-mono font-bold text-[#111111]">
                {MK_COMPANY.gstinUP}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">GSTIN (Delhi)</span>
              <span className="sm:col-span-2 font-mono font-bold text-[#111111]">
                {MK_COMPANY.gstinDelhi}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">Official Contact</span>
              <span className="sm:col-span-2 text-[#111111]">
                {MK_COMPANY.phonePrimary} / {MK_COMPANY.phoneB2B} ·{' '}
                <a href={`mailto:${MK_COMPANY.email}`} className="underline font-semibold">
                  {MK_COMPANY.email}
                </a>
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
              <span className="font-semibold text-neutral-600">Operating Hours</span>
              <span className="sm:col-span-2 text-[#111111]">{MK_COMPANY.hours}</span>
            </div>
          </div>
        </section>

        <section id="ecommerce-compliance" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>2. E-Commerce &amp; Regulatory Compliance</span>
          </h2>
          <p>
            In compliance with the Consumer Protection (E-Commerce) Rules, 2020 and the Information
            Technology Act, 2000, {MK_COMPANY.name} displays transparent INR pricing, HSN 8207 tax
            classifications, accurate physical dimensions, country-of-supply disclosures, and a clear
            7-day defect replacement policy across all catalog listings.
          </p>
        </section>

        <section id="grievance-redressal" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-blue-600 shrink-0" />
            <span>3. Grievance Redressal Officer</span>
          </h2>
          <p>
            If you have any unresolved complaint regarding an order, invoice, product quality, or
            policy compliance, you may escalate directly to our Grievance Officer:
          </p>
          <div className="bg-[#f4f4f4] rounded-xl p-5 border border-black/[0.06] text-sm space-y-1.5">
            <p>
              <strong>Designated Officer:</strong> {MK_COMPANY.managingPartner} (Managing Partner)
            </p>
            <p>
              <strong>Email:</strong> {MK_COMPANY.email}
            </p>
            <p>
              <strong>Telephone:</strong> {MK_COMPANY.phonePrimary} ({MK_COMPANY.hours})
            </p>
            <p className="text-neutral-600 pt-1">
              All written grievances are acknowledged within <strong>48 hours</strong> and resolved
              within <strong>15 working days</strong> of receipt.
            </p>
          </div>
        </section>

        <section id="trademarks-disclaimer" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>4. Intellectual Property &amp; Technical Disclaimer</span>
          </h2>
          <p>
            All third-party manufacturer marks (such as Tabikut, Sharp Tools, Mahavir, and STS)
            remain the property of their respective owners and are used strictly to identify genuine
            tooling specifications. Recommended HRC ratings and speed/feed notes are industrial
            guidelines; final CNC programming parameters depend on machine rigidity, clamping, and
            coolant delivery.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
