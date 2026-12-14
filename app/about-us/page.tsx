import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Award,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Microscope,
  Layers,
  Truck,
} from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';
import { PRODUCTS, SUB_COLLECTIONS } from '@/lib/catalog-data';

export const metadata: Metadata = {
  title: 'About Us | Precision Solid Carbide CNC Tooling Since 2010 — MK Tooling',
  description:
    'Learn about MK Tooling (Est. 2010 in Noida & New Delhi, led by Mr. Afzal Ahmad Khan). Manufacturer and supplier of 55/60/65 HRC solid carbide endmills, ballnose cutters, and custom CNC tools.',
  keywords: [
    'About MK Tooling',
    'solid carbide cutter manufacturer Noida',
    'CNC endmill supplier New Delhi',
    'Afzal Ahmad Khan MK Tooling',
  ],
  openGraph: {
    title: 'About Us | MK Tooling',
    description:
      '16+ years of solid carbide CNC cutter engineering, optical inspection, and pan-India B2B supply.',
    type: 'website',
  },
};

const QUALITY_STAGES = [
  {
    step: '01',
    title: 'Virgin Tungsten Carbide Rods',
    desc: 'Sub-micron 0.4μm carbide substrates inspected for cobalt binder uniformity and transverse rupture strength.',
  },
  {
    step: '02',
    title: '5-Axis CNC Precision Grinding',
    desc: 'Automated flute, relief, and variable-helix grinding maintaining h6 shank tolerance for shrink-fit & ER chucks.',
  },
  {
    step: '03',
    title: 'Cathodic PVD & DLC Coatings',
    desc: 'TiSiN, AlTiN Nano, and Diamond-Like Carbon layers engineered for 45–65 HRC steels and non-ferrous aluminum.',
  },
  {
    step: '04',
    title: 'Optical Presetter Verification',
    desc: 'Every batch is checked for cutting diameter accuracy and ≤0.005mm concentricity before telescopic packaging.',
  },
];

export default function AboutUsPage() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About MK Tooling',
      description: metadata.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: MK_COMPANY.name,
      foundingDate: String(MK_COMPANY.established),
      email: MK_COMPANY.email,
      telephone: MK_COMPANY.phonePrimary,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 073, Block-A, Phase-II, Hosiery Complex',
        addressLocality: 'Noida',
        addressRegion: 'UP',
        postalCode: '201301',
        addressCountry: 'IN',
      },
    },
  ];

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'About Us' },
      ]}
      eyebrow={`Est. ${MK_COMPANY.established} · ${MK_COMPANY.yearsExperience} Years of Excellence`}
      metaNote="Noida Phase-II & New Delhi, India"
      title="Engineering Precision in Solid Carbide CNC Cutters &amp; High-Speed Endmills"
      subtitle={`${MK_COMPANY.name} is a Partnership firm established in ${MK_COMPANY.established} and led by Managing Partner ${MK_COMPANY.managingPartner}. Supported by ${MK_COMPANY.employeeCount}, we supply industrial tool rooms, VMC job shops, and OEM manufacturing plants across India.`}
      icon={<Award className="w-6 h-6" />}
      structuredData={structuredData}
    >
      {/* Key Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] text-center shadow-xs">
          <div className="font-heading text-3xl sm:text-4xl font-bold text-[#111111] mb-1">
            {MK_COMPANY.established}
          </div>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium">Year Established</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] text-center shadow-xs">
          <div className="font-heading text-3xl sm:text-4xl font-bold text-[#FF580D] mb-1">
            {PRODUCTS.length}+
          </div>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium">
            Catalog Tools ({SUB_COLLECTIONS.length} Series)
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] text-center shadow-xs">
          <div className="font-heading text-3xl sm:text-4xl font-bold text-[#111111] mb-1">
            45–65 HRC
          </div>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium">Workpiece Hardness Range</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-black/[0.08] text-center shadow-xs">
          <div className="font-heading text-3xl sm:text-4xl font-bold text-emerald-600 mb-1">
            18% GST
          </div>
          <p className="text-xs sm:text-sm text-neutral-500 font-medium">Full Input Tax Credit</p>
        </div>
      </div>

      {/* Infrastructure & Portfolio */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-7 sm:p-9 border border-black/[0.08] shadow-xs space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#111111] text-[#ffd20a] flex items-center justify-center">
            <Cpu className="w-6 h-6" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#111111]">
            Modern CNC &amp; Toolroom Infrastructure
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
            Operating from {MK_COMPANY.noidaAddress} and {MK_COMPANY.delhiAddress}, our facilities
            combine 5-axis CNC tool &amp; cutter grinding centers, high-speed VMC machining centers,
            and optical tool presetting metrology.
          </p>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>5-Axis CNC Solid Carbide Tool &amp; Step Grinding</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Optical Profile Metrology &amp; Runout Inspection (≤0.005mm)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Dual GST Registration (UP: {MK_COMPANY.gstinUP} · DL: {MK_COMPANY.gstinDelhi})</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-7 sm:p-9 border border-black/[0.08] shadow-xs space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#ffd20a]/25 text-[#111111] flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="font-heading text-xl font-bold text-[#111111]">
            Complete Solid Carbide Portfolio
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
            From general-purpose alloy steel milling to hardened die-steel finishing and high-RPM
            aluminum contouring, our catalog covers standard and deep-reach lengths (38mm to 200mm):
          </p>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>55 HRC, 60 HRC &amp; 65 HRC Flat Endmills &amp; Ballnose Cutters</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>3-Flute DLC Rainbow &amp; Single-Flute Aluminum Finishers</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Corner Radius, Roughing, Thread Mills, Chamfer &amp; Micro Tools</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 4-Stage Quality Assurance Pipeline */}
      <section className="bg-white rounded-2xl p-7 sm:p-10 border border-black/[0.08] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF580D] block mb-1">
              Quality Control Standard
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#111111] flex items-center gap-2.5">
              <Microscope className="w-6 h-6 text-[#111111]" />
              <span>4-Stage Metallurgical &amp; Dimensional Verification</span>
            </h2>
          </div>
          <span className="text-xs font-semibold bg-[#f4f4f4] text-neutral-700 px-3.5 py-1.5 rounded-full border border-black/[0.06] self-start sm:self-auto">
            7-Day Replacement Guarantee
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUALITY_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="bg-[#f4f4f4] rounded-xl p-5 border border-black/[0.05] space-y-2"
            >
              <span className="inline-block text-xs font-black px-2 py-0.5 rounded bg-[#111111] text-[#ffd20a]">
                {stage.step}
              </span>
              <h3 className="font-heading font-bold text-sm text-[#111111]">{stage.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Partner + CTA */}
      <div className="bg-[#111111] text-white rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#ffd20a]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Factory Direct Pricing</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4" />
              <span>Free Express Shipping ₹999+</span>
            </span>
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
            Ready to Equip Your CNC Shop Floor?
          </h2>
          <p className="text-sm text-neutral-400">
            Browse our full solid carbide catalog, request custom profile grinding quotes, or register as an approved supply partner.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/carbide-cutters"
            className="apple-press inline-flex items-center gap-2 bg-[#ffd20a] hover:bg-[#e8bf0a] text-[#111111] text-sm font-bold px-5 py-3 rounded-xl transition-colors"
          >
            <span>Shop Carbide Cutters</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/wholesale-custom-jobwork"
            className="apple-press bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            Wholesale &amp; Job Work
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
