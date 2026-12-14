import React from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import PageShell from '@/components/PageShell';
import ContactFormClient from '@/components/ContactFormClient';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Contact Us | Engineering Support & B2B Quotes — MK Tooling',
  description:
    'Contact MK Tooling in Noida & New Delhi, India. Call or WhatsApp +91 9654592803, email sales@mktooling.com, or submit a technical inquiry for solid carbide CNC cutters and custom grinding.',
  keywords: [
    'Contact MK Tooling',
    'MK Tooling Noida New Delhi',
    'carbide cutter supplier phone number',
    'CNC tooling RFQ India',
  ],
  openGraph: {
    title: 'Contact Us | MK Tooling Engineering Desk',
    description:
      'Direct phone, WhatsApp, email, and technical inquiry form for solid carbide CNC cutters.',
    type: 'website',
  },
};

export default function ContactUsPage() {
  const whatsappDigits = MK_COMPANY.phonePrimary.replace(/\D/g, '');

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact MK Tooling',
      description: metadata.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: MK_COMPANY.name,
      telephone: MK_COMPANY.phonePrimary,
      email: MK_COMPANY.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 073, Block-A, Phase-II, Hosiery Complex',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Sa 10:00-19:00',
    },
  ];

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Contact Us' },
      ]}
      eyebrow="Direct Factory Support"
      metaNote={MK_COMPANY.hours}
      title="Contact MK Tooling Engineering Desk"
      subtitle="Questions about carbide grades, CNC speed & feed parameters, bulk tier discounts, or custom profile grinding? Reach our Noida & New Delhi technical desk by phone, WhatsApp, or the form below."
      icon={<Phone className="w-6 h-6" />}
      structuredData={structuredData}
    >
      {/* Top Contact Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.025)] space-y-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-[#111111] text-base">
            Direct Phone &amp; WhatsApp
          </h2>
          <p className="text-sm text-neutral-500">
            Instant stock confirmation, order tracking, and rapid quotations:
          </p>
          <div className="pt-1 space-y-1">
            <a
              href={`tel:${MK_COMPANY.phonePrimary.replace(/\s+/g, '')}`}
              className="text-base font-extrabold text-[#111111] hover:text-[#FF580D] transition-colors block"
            >
              {MK_COMPANY.phonePrimary}
            </a>
            <a
              href={`tel:${MK_COMPANY.phoneB2B.replace(/[^+\d]/g, '')}`}
              className="text-xs font-semibold text-neutral-600 hover:text-[#111111] block"
            >
              B2B Desk: {MK_COMPANY.phoneB2B}
            </a>
            <span className="text-xs text-emerald-700 font-semibold block pt-0.5">
              ● Live on WhatsApp during business hours
            </span>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.025)] space-y-3">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-[#111111] text-base">Official Email</h2>
          <p className="text-sm text-neutral-500">
            Send formal Purchase Orders (POs), GST details, and 2D/3D CAD drawings:
          </p>
          <div className="pt-1 space-y-1">
            <a
              href={`mailto:${MK_COMPANY.email}`}
              className="text-base font-bold text-[#111111] hover:text-[#FF580D] transition-colors block"
            >
              {MK_COMPANY.email}
            </a>
            <a
              href="mailto:quotes@mktooling.com"
              className="text-xs text-neutral-500 hover:text-[#111111] block"
            >
              quotes@mktooling.com
            </a>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.025)] space-y-3">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-[#111111] text-base">
            Manufacturing &amp; Dispatch Works
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            {MK_COMPANY.noidaAddress}
          </p>
          <p className="text-xs text-neutral-500">Delhi Office: {MK_COMPANY.delhiAddress}</p>
          <div className="pt-0.5 text-xs text-neutral-600 flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>{MK_COMPANY.hours}</span>
          </div>
        </div>
      </div>

      {/* Interactive Form + Support Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-8">
          <ContactFormClient />
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-[#111111] text-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#ffd20a] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Instant WhatsApp Support</span>
            </div>
            <h3 className="font-heading text-lg font-bold leading-snug">
              Need Faster Stock or Cutting Parameter Advice?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Chat directly with our tooling engineers for immediate SKU availability, courier AWB
              tracking, and bulk tier discounts.
            </p>
            <a
              href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                `Hello ${MK_COMPANY.name}, I have an inquiry regarding Carbide Cutters.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="apple-press w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp Now</span>
            </a>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
