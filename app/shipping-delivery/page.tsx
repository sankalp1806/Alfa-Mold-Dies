import React from 'react';
import type { Metadata } from 'next';
import { Truck, Clock, MapPin, ShieldCheck, CheckCircle2, Box, Globe } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { MK_COMPANY } from '@/lib/mk-tooling-data';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | Pan-India Express Logistics — MK Tooling',
  description:
    'Fast express courier delivery across India for solid carbide cutters, endmills, and CNC tooling. Free shipping on orders ₹999+, same-day dispatch before 2 PM IST, and rigid telescopic packaging.',
  keywords: [
    'MK Tooling Shipping Policy',
    'free shipping carbide cutters India',
    'CNC tooling delivery Delhi Noida',
    'Blue Dart Delhivery tool delivery',
  ],
  openGraph: {
    title: 'Shipping & Delivery Policy | MK Tooling',
    description:
      'Pan-India express shipping timelines, free delivery threshold, and heavy-duty carbide tool packaging.',
    type: 'website',
  },
};

const TOC = [
  { id: 'timelines', label: '1. Dispatch & Transit Timelines' },
  { id: 'rates', label: '2. Shipping Charges & Free Delivery' },
  { id: 'packaging', label: '3. Precision Tool Packaging' },
  { id: 'couriers', label: '4. Courier Partners & Tracking' },
  { id: 'transit-cover', label: '5. Transit Insurance & International' },
];

export default function ShippingDeliveryPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Shipping & Delivery Policy - MK Tooling',
    description: metadata.description,
  };

  return (
    <PageShell
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Shipping & Delivery Policy' },
      ]}
      eyebrow="Nationwide Logistics"
      metaNote="Free Shipping Over ₹999 · Same-Day Dispatch Before 2:00 PM IST"
      title="Shipping & Delivery Policy"
      subtitle={`${MK_COMPANY.name} dispatches precision solid carbide tooling from our Noida Phase-II and New Delhi warehouses to CNC job shops, tool rooms, and OEM plants across all 28 states and union territories in India.`}
      icon={<Truck className="w-6 h-6" />}
      iconBgClassName="bg-[#FF580D] text-white"
      toc={TOC}
      structuredData={structuredData}
    >
      {/* Delivery Timelines Grid */}
      <div id="timelines" className="scroll-mt-28 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-[#FF580D] font-bold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            <span>Delhi NCR &amp; North</span>
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">1–2 Days</div>
          <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
            Same-day dispatch from Noida &amp; Delhi for confirmed orders before 2:00 PM IST.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-blue-700 font-bold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            <span>Tier-1 Metro Hubs</span>
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">2–4 Days</div>
          <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
            Pune, Mumbai, Bengaluru, Chennai, Ahmedabad, Rajkot, Coimbatore via Air Express.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-black/[0.08] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            <span>Rest of India</span>
          </div>
          <div className="font-heading text-2xl font-bold text-[#111111]">3–6 Days</div>
          <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
            Industrial estates, Tier 2/3 towns, and North-East via DTDC &amp; India Post Speed Post.
          </p>
        </div>
      </div>

      {/* Policy Details Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] space-y-8 text-[15.5px] leading-relaxed text-neutral-700">
        <section id="rates" className="scroll-mt-28 space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Box className="w-5 h-5 text-amber-600 shrink-0" />
            <span>2. Shipping Charges &amp; Free Delivery Threshold</span>
          </h2>
          <p>
            Shipping fees are calculated transparently based on your order subtotal at checkout:
          </p>

          <div className="border border-black/[0.08] rounded-xl overflow-hidden text-sm">
            <div className="grid grid-cols-3 bg-[#f4f4f4] px-4 py-3 font-bold text-[#111111] border-b border-black/[0.08]">
              <span>Order Value</span>
              <span>Shipping Fee</span>
              <span>Service Level</span>
            </div>
            <div className="grid grid-cols-3 px-4 py-3.5 border-b border-black/[0.06] bg-emerald-50/60 text-emerald-950 font-semibold">
              <span>₹999 &amp; Above</span>
              <span className="text-emerald-700 font-bold">FREE</span>
              <span>Priority Air / Express</span>
            </div>
            <div className="grid grid-cols-3 px-4 py-3.5 border-b border-black/[0.06]">
              <span>Below ₹999</span>
              <span className="font-semibold text-[#111111]">₹99 Flat</span>
              <span>Standard Express</span>
            </div>
            <div className="grid grid-cols-3 px-4 py-3.5">
              <span>Bulk / Heavy Cargo</span>
              <span className="font-semibold text-[#111111]">Custom Quote</span>
              <span>Dedicated Surface / Air</span>
            </div>
          </div>

          <p className="text-xs text-neutral-500">
            Note: Orders placed on Sundays or public holidays are processed on the next business day
            ({MK_COMPANY.hours}).
          </p>
        </section>

        <section id="packaging" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>3. Heavy-Duty Carbide Tool Packaging</span>
          </h2>
          <p>
            Solid carbide flutes have micro-ground cutting edges that must remain isolated during transit.
            Every shipment follows a 3-layer protection standard:
          </p>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Individual Telescopic PVC Tubes:</strong> Each endmill or ballnose cutter is
                suspended inside a rigid protective box so tips never contact container walls.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Shock-Absorbing Cushioning:</strong> Multi-item packs are wrapped in high-density
                bubble cushioning inside double-wall corrugated cartons.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Tamper-Evident Sealing &amp; GST Pouch:</strong> Parcels are sealed with branded
                security tape and carry an external waterproof GST tax invoice pouch.
              </span>
            </li>
          </ul>
        </section>

        <section id="couriers" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
            <span>4. Courier Partners &amp; Live Tracking</span>
          </h2>
          <p>
            We dispatch through <strong>Blue Dart Express, Delhivery, DTDC Prime, Trackon, and India Post Speed Post</strong>,
            selecting the fastest serviceable carrier for your industrial PIN code. Your Airway Bill (AWB)
            tracking link is shared automatically via WhatsApp and email upon hub scan.
          </p>
        </section>

        <section id="transit-cover" className="scroll-mt-28 pt-6 border-t border-black/[0.06] space-y-3">
          <h2 className="font-heading text-xl font-bold text-[#111111] flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-purple-600 shrink-0" />
            <span>5. Transit Loss Coverage &amp; International Inquiries</span>
          </h2>
          <p>
            Every domestic shipment is insured against verified carrier loss or physical transit damage
            prior to delivery. If a package appears tampered with upon arrival, please record an unboxing
            video and contact us immediately within 7 days under our 7-Day Refund &amp; Return Policy.
          </p>
          <p>
            <strong>International Orders:</strong> Export orders outside India are not processed through
            automated checkout. For international shipping rates, export HSN documentation, and DHL/FedEx
            air freight quotes, email{' '}
            <a href={`mailto:${MK_COMPANY.email}`} className="font-semibold underline text-[#111111]">
              {MK_COMPANY.email}
            </a>.
          </p>
        </section>

        </div>
      </PageShell>
  );
}
