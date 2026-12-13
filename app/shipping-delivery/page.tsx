import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Truck, Clock, MapPin, ShieldCheck, CheckCircle2, Box } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Across India - MK Tooling',
  description: 'Fast, secure courier delivery across India for solid carbide cutters, endmills, and ballnose tools. Free shipping over ₹999.',
};

export default function ShippingDeliveryPage() {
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
            <li className="text-neutral-800 font-medium">Shipping & Delivery</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#FF580D] text-white flex items-center justify-center shadow-xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">Nationwide Logistics</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                Shipping & Delivery Across India
              </h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed">
            <strong>MK Tooling</strong> partners with leading express air and surface cargo providers to deliver precision CNC tooling to manufacturing hubs, tool rooms, machine shops, and OEM facilities across all 28 states and union territories in India.
          </p>
        </div>

        {/* Delivery Timelines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-9">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="flex items-center gap-2 mb-2.5 text-[#FF580D] font-bold text-sm">
              <Clock className="w-[18px] h-[18px]" />
              <span>Delhi NCR & North</span>
            </div>
            <div className="text-3xl font-black text-neutral-900 mb-1.5">1 - 2 Days</div>
            <p className="text-sm text-neutral-500">
              Same day dispatch from New Delhi for orders placed before 2:00 PM.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="flex items-center gap-2 mb-2.5 text-blue-600 font-bold text-sm">
              <Clock className="w-[18px] h-[18px]" />
              <span>Tier 1 Metro Hubs</span>
            </div>
            <div className="text-3xl font-black text-neutral-900 mb-1.5">2 - 3 Days</div>
            <p className="text-sm text-neutral-500">
              Mumbai, Pune, Bengaluru, Chennai, Hyderabad, Ahmedabad via Air Express.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div className="flex items-center gap-2 mb-2.5 text-emerald-600 font-bold text-sm">
              <Clock className="w-[18px] h-[18px]" />
              <span>Rest of India</span>
            </div>
            <div className="text-3xl font-black text-neutral-900 mb-1.5">3 - 5 Days</div>
            <p className="text-sm text-neutral-500">
              Covers industrial areas, Tier 2/3 cities, and North-East via DTDC & Speed Post.
            </p>
          </div>
        </div>

        {/* Packaging & Charges */}
        <div className="bg-white rounded-2xl p-7 sm:p-11 border border-neutral-200/80 shadow-xs space-y-8 text-neutral-700 text-base leading-relaxed">
          
          <div className="space-y-3.5">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <Box className="w-5 h-5 text-amber-600" />
              Free Shipping Policy
            </h2>
            <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl text-emerald-900 text-sm">
              <strong>🎉 100% FREE Express Shipping on all orders above ₹999.00!</strong>
              <p className="mt-1.5 text-emerald-800">
                For smaller trial orders below ₹999, a nominal standard express shipping fee of ₹99 is applied at checkout.
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Heavy-Duty Tool Packaging Standards
            </h2>
            <p className="text-sm text-neutral-600">
              Precision carbide edges are delicate before cutting. To eliminate transit chipping:
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Every cutter is enclosed in an individual telescopic rigid plastic tube with cutter-tip suspension.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Multi-pack boxes are cushioned with multi-layer bubble wrap inside heavy corrugated boxes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Sealed with tamper-evident security tape and accompanied by an external invoice pouch.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Courier Partners
            </h2>
            <p className="text-sm text-neutral-600">
              We ship via <strong>Blue Dart Express, Delhivery, DTDC Prime, Trackon, and India Post Speed Post</strong>. Tracking numbers are shared automatically on WhatsApp as soon as your parcel is scanned at the hub.
            </p>
          </div>

          <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm text-neutral-500">
              Already have an order number? Track your parcel directly:
            </span>
            <Link
              href="/track-order"
              className="bg-neutral-900 hover:bg-black text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Track Your Shipment →
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
