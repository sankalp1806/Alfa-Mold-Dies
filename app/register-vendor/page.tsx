import React from 'react';
import type { Metadata } from 'next';
import { Building2, CheckCircle2, Globe2, Handshake, ShieldCheck } from 'lucide-react';
import PageShell from '@/components/PageShell';
import VendorRegisterFormClient from '@/components/VendorRegisterFormClient';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Vendor Registration Portal | Partner with MK Tooling',
  description:
    'Register as an approved manufacturer, importer, or authorized distributor with MK Tooling. Supply solid carbide cutters, inserts, tool holders, and PVD coating services across India.',
  keywords: [
    'MK Tooling vendor registration',
    'become CNC tooling supplier India',
    'carbide cutter distributor onboarding',
    'supplier register form MK Tooling',
  ],
  openGraph: {
    title: 'Vendor Registration Portal | MK Tooling',
    description:
      'Submit your company GSTIN and tooling catalog to partner with MK Tooling.',
    type: 'website',
  },
};

export default function RegisterVendorPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Vendor Registration - MK Tooling',
    description: metadata.description,
  };

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Vendor Registration' },
      ]}
      eyebrow="Supplier Onboarding"
      metaNote={`B2B Procurement · Est. ${MK_COMPANY.established}`}
      title="Vendor &amp; Supplier Registration"
      subtitle={`Partner with ${MK_COMPANY.name} to reach CNC machine shops, tool rooms, and industrial OEMs across India. We welcome precision carbide tool manufacturers, authorized distributors, and PVD coating specialists.`}
      icon={<Handshake className="w-6 h-6" />}
      structuredData={structuredData}
    >
      {/* Partner Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Globe2 className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-base text-[#111111]">
            Pan-India Industrial Reach
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            List your precision carbide cutters and tooling accessories across our nationwide B2B buyer network.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-base text-[#111111]">
            100% GST-Compliant Settlement
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Structured purchase orders, transparent HSN 8207 invoicing, and predictable payment cycles.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] shadow-xs space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-base text-[#111111]">
            Dedicated Procurement Desk
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Fast SKU onboarding, technical datasheet review, and long-term rate contract opportunities.
          </p>
        </div>
      </div>

      {/* Form + Eligibility Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-8">
          <VendorRegisterFormClient />
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-black/[0.08] space-y-4">
            <h3 className="font-heading text-base font-bold text-[#111111]">
              Onboarding Requirements
            </h3>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Active 15-digit GSTIN and registered business bank account.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Consistent dimensional tolerances and batch quality inspection records.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Protective industrial tube/box packaging suitable for express transit.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Committed dispatch SLA of 24–48 hours for cataloged stock items.</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#111111] text-white rounded-2xl p-6 space-y-2.5 text-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ffd20a]">
              Direct Procurement Desk
            </span>
            <p className="text-neutral-300 leading-relaxed">
              Prefer sending your PDF price list directly? Email our vendor onboarding desk at{' '}
              <a href={`mailto:${MK_COMPANY.email}`} className="text-white font-semibold underline">
                {MK_COMPANY.email}
              </a>{' '}
              or call <strong>{MK_COMPANY.phonePrimary}</strong>.
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
