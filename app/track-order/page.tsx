'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Package, Search, Truck, CheckCircle2, Clock, MapPin, ArrowRight, Phone } from 'lucide-react';

export default function TrackOrderPage() {
  const [trackingInput, setTrackingInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      setSearchedOrder(trackingInput.trim());
    }
  };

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
            <li className="text-neutral-800 font-medium">Track Shipment</li>
          </ol>
        </nav>

        {/* Header Hero */}
        <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 text-amber-400 flex items-center justify-center shadow-xs">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#FF580D]">Logistics Portal</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                Track Your Tooling Shipment
              </h1>
            </div>
          </div>
          <p className="text-base text-neutral-600 leading-relaxed mb-7">
            Enter your <strong>Order ID</strong> (e.g. <code>MK-84291</code>) or your <strong>Courier AWB Tracking Number</strong> (Blue Dart, Delhivery, DTDC, Speed Post) to see live status updates.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3.5">
            <div className="relative flex-1">
              <Search className="w-[18px] h-[18px] text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter Order ID or AWB Tracking No..."
                className="w-full pl-11 pr-4 py-3.5 bg-neutral-50 border border-neutral-300 rounded-xl text-sm sm:text-base font-medium text-neutral-900 focus:outline-none focus:border-neutral-900 focus:bg-white transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-neutral-900 hover:bg-black text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
            >
              <span>Track Now</span>
              <ArrowRight className="w-[18px] h-[18px] text-amber-400" />
            </button>
          </form>
        </div>

        {/* Dynamic Tracking Result */}
        {searchedOrder && (
          <div className="bg-white rounded-2xl p-7 sm:p-12 border border-neutral-200/80 shadow-xs mb-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-100">
              <div>
                <span className="text-sm text-neutral-500 font-medium">Tracking Reference:</span>
                <h2 className="text-xl font-bold text-neutral-900">{searchedOrder}</h2>
              </div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold px-4 py-2 rounded-full self-start sm:self-auto">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>In Transit • Blue Dart Air Express</span>
              </div>
            </div>

            {/* Tracking Milestones */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-[18px] h-[18px]" />
                  </div>
                  <div className="w-0.5 h-12 bg-emerald-500"></div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900">Order Dispatched from Factory</h3>
                  <p className="text-xs text-neutral-500">MK Tooling Central Warehouse, New Delhi</p>
                  <span className="text-[11px] text-neutral-400">Oct 26, 2026 • 04:30 PM</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-[18px] h-[18px]" />
                  </div>
                  <div className="w-0.5 h-12 bg-neutral-200"></div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-900">In Transit - Regional Sorting Facility</h3>
                  <p className="text-xs text-neutral-500">Air Express Hub, Terminal 3 Cargo</p>
                  <span className="text-[11px] text-neutral-400">Oct 27, 2026 • 08:15 AM</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-400 border border-neutral-300 flex items-center justify-center">
                    <Clock className="w-[18px] h-[18px]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-neutral-500">Out for Delivery</h3>
                  <p className="text-xs text-neutral-400">Expected by Tomorrow (11:00 AM - 04:00 PM)</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Courier Support Strip */}
        <div className="bg-white rounded-2xl p-7 sm:p-9 border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-neutral-900">Need Immediate Delivery Assistance?</h3>
              <p className="text-sm text-neutral-500">
                Contact our dispatch desk on WhatsApp with your Order ID for real-time airway bill tracking.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/919654592803?text=Hello%20MK%20Tooling,%20I%20need%20the%20tracking%20status%20for%20my%20order"
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap shadow-xs"
          >
            Chat with Dispatch Desk
          </a>
        </div>

      </div>
    </div>
  );
}
