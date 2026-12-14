import React from 'react';
import type { Metadata } from 'next';
import { Shield, Eye, Lock, FileText, Cookie, UserCheck, Database, Mail } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Privacy Policy | MK Tooling — Data Protection & B2B Confidentiality',
  description:
    'Read the MK Tooling Privacy Policy covering personal data, GSTIN billing details, cookies, CAD drawing confidentiality, and grievance redressal in compliance with Indian IT and DPDP laws.',
  keywords: [
    'MK Tooling Privacy Policy',
    'CNC tooling data protection',
    'GSTIN privacy India',
    'carbide cutters online policy',
  ],
  openGraph: {
    title: 'Privacy Policy | MK Tooling',
    description:
      'How MK Tooling collects, safeguards, and processes customer and B2B procurement information.',
    type: 'website',
  },
};

const TOC = [
  { id: 'overview', label: '1. Overview & Applicability' },
  { id: 'information-collected', label: '2. Information We Collect' },
  { id: 'data-usage', label: '3. How We Use Your Information' },
  { id: 'cookies-storage', label: '4. Cookies & Browser Storage' },
  { id: 'sharing-security', label: '5. Data Sharing & Confidentiality' },
  { id: 'retention-rights', label: '6. Retention & Your Rights' },
  { id: 'grievance-officer', label: '7. Grievance & Privacy Officer' },
];

export default function PrivacyPolicyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy - MK Tooling',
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
        { label: 'Privacy Policy' },
      ]}
      eyebrow="Legal & Compliance"
      metaNote="Last Updated: December 2026"
      title="Privacy Policy"
      subtitle={`At ${MK_COMPANY.name}, we respect your privacy and protect every personal, commercial, and technical record shared with us in accordance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.`}
      icon={<Shield className="w-6 h-6" />}
      toc={TOC}
      structuredData={structuredData}
    >
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-8 text-[15.5px] leading-relaxed text-neutral-700">
        <section id="overview" className="scroll-mt-28 space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#FF580D] shrink-0" />
            <span>1. Overview &amp; Applicability</span>
          </h2>
          <p>
            This Privacy Policy describes how <strong>{MK_COMPANY.name}</strong> (operating from{' '}
            {MK_COMPANY.noidaAddress} and {MK_COMPANY.delhiAddress}) collects, uses, stores, and
            protects personal and corporate information when you browse our solid carbide tooling
            catalog, request quotes, submit vendor applications, or place orders.
          </p>
          <p>
            By accessing our website or communicating with our engineering and sales teams via phone,
            email, or WhatsApp, you consent to the practices described in this policy.
          </p>
        </section>

        <section id="information-collected" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Eye className="w-5 h-5 text-amber-600 shrink-0" />
            <span>2. Information We Collect</span>
          </h2>
          <p>We collect only the information required to quote, manufacture, invoice, and deliver tooling accurately:</p>
          <ul className="list-disc pl-5 space-y-2 text-neutral-600">
            <li>
              <strong>Identity &amp; Contact Information:</strong> Full name, designation, mobile/WhatsApp
              number, email address, and shipping/billing addresses including city, state, and PIN code.
            </li>
            <li>
              <strong>B2B Tax &amp; Billing Credentials:</strong> Registered company/workshop name and
              15-digit GSTIN required to issue compliant HSN 8207 tax invoices for 18% Input Tax Credit.
            </li>
            <li>
              <strong>Technical &amp; RFQ Specifications:</strong> Workpiece hardness, machine RPM/feed
              requirements, and 2D/3D CAD drawings submitted for custom profile grinding.
            </li>
            <li>
              <strong>Device &amp; Usage Diagnostics:</strong> Browser type, viewport size, and session
              navigation data used to keep catalog search and filtering responsive.
            </li>
          </ul>
        </section>

        <section id="data-usage" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Database className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>3. How We Use Your Information</span>
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-neutral-600">
            <li>Process, pack, and dispatch solid carbide cutters, endmills, and ballnose tools.</li>
            <li>Generate computerized GST tax invoices and file corresponding GSTR-1 entries for ITC.</li>
            <li>Coordinate airway bill (AWB) tracking and delivery notifications with courier partners.</li>
            <li>Provide technical speed/feed recommendations, replacement support, and B2B account service.</li>
            <li>Verify prospective suppliers applying through our Vendor Registration Portal.</li>
          </ul>
        </section>

        <section id="cookies-storage" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Cookie className="w-5 h-5 text-purple-600 shrink-0" />
            <span>4. Cookies &amp; Browser Storage</span>
          </h2>
          <p>
            Our storefront uses browser <code>localStorage</code> and essential cookies strictly to
            preserve your active shopping bag, selected cutter variants, and signed-in session across
            page reloads. We do not sell behavioral profiles to advertising networks. You may clear
            site data from your browser settings at any time.
          </p>
        </section>

        <section id="sharing-security" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-blue-600 shrink-0" />
            <span>5. Data Sharing, Logistics &amp; Non-Disclosure</span>
          </h2>
          <p>
            <strong>{MK_COMPANY.name} never sells, rents, or trades customer contact lists to third-party brokers.</strong>{' '}
            Order shipping details are shared strictly with authorized courier partners (Blue Dart,
            Delhivery, DTDC, Trackon, India Post) and payment/tax compliance providers solely to fulfill
            your transaction.
          </p>
          <p>
            All engineering prints, STEP/DXF files, and custom step-tool drawings submitted for jobwork
            are treated as confidential manufacturing records.
          </p>
        </section>

        <section id="retention-rights" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <UserCheck className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>6. Data Retention &amp; Your Rights</span>
          </h2>
          <p>
            Transactional and GST invoice records are retained for the mandatory statutory period under
            Indian tax laws. Subject to statutory retention obligations, you have the right to request
            access to, correction of, or deletion of your personal contact profile at any time.
          </p>
        </section>

        <section id="grievance-officer" className="scroll-mt-28 pt-6 border-t border-black/[0.06]">
          <div className="bg-[#f4f4f4] rounded-xl p-5 sm:p-6 border border-black/[0.06] space-y-2.5">
            <h2 className="font-heading text-lg font-bold text-[#111111] flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#FF580D]" />
              <span>7. Privacy &amp; Grievance Redressal Officer</span>
            </h2>
            <p className="text-sm text-neutral-600">
              For privacy inquiries, data correction, or deletion requests, contact our compliance desk:
            </p>
            <div className="text-sm text-neutral-800 space-y-1">
              <p>
                <strong>Entity:</strong> {MK_COMPANY.name} (Attn: {MK_COMPANY.managingPartner})
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:privacy@mktooling.com" className="font-semibold underline">
                  privacy@mktooling.com
                </a>{' '}
                / <a href={`mailto:${MK_COMPANY.email}`} className="underline">{MK_COMPANY.email}</a>
              </p>
              <p>
                <strong>Phone / WhatsApp:</strong> {MK_COMPANY.phonePrimary} ({MK_COMPANY.hours})
              </p>
              <p>
                <strong>Address:</strong> {MK_COMPANY.noidaAddress}
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
