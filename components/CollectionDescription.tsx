'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, ShieldAlert, Wrench } from 'lucide-react';

export default function CollectionDescription() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white border-t border-neutral-200 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-neutral-50/70 border border-neutral-200/80 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
              <Wrench className="w-4 h-4" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-neutral-900">
              Carbide Cutters: High-Speed Precision CNC Milling & Mold Making Guide
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Facing rough surface finishes or frequent tool wear during CNC milling? Solid carbide cutters engineered with micro-grain tungsten carbide provide unmatched rigidity, superior heat resistance, and mirror-smooth surface finishes even when machining hardened tool steels, die steel (P20, H13, D2), stainless steel, and aerospace grade alloys.
          </p>

          {isExpanded && (
            <div className="mt-5 space-y-5 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-200 pt-5">
              {/* Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-neutral-200">
                  <h3 className="font-bold text-neutral-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    55 HRC Endmills
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Ideal for carbon steel, pre-hardened steels, casting, and general CNC shop milling with long tool life and minimal deflection.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-neutral-200">
                  <h3 className="font-bold text-neutral-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    65 HRC Hardened Series
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Specifically designed for high-speed machining (HSM) on heat-treated steels up to 68 HRC with specialized AlTiN / Nano composite coatings.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-neutral-200">
                  <h3 className="font-bold text-neutral-900 mb-1 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    3 Flute DLC for Non-Ferrous
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Ultra-smooth Diamond-Like Carbon (DLC) coating prevents chip adhesion when milling aluminum, copper, brass, and plastics.
                  </p>
                </div>
              </div>

              {/* Maintenance & Machining Tips */}
              <div className="space-y-2">
                <h4 className="font-bold text-neutral-900 text-sm">
                  Recommended Best Practices for Maximum Tool Life:
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-xs text-neutral-600">
                  <li>
                    <strong>Rigid Tool Holding:</strong> Use high-precision ER collets, shrink-fit, or hydraulic chucks with total runout under 0.005mm.
                  </li>
                  <li>
                    <strong>Coolant Application:</strong> For steels over 55 HRC, air-blow or oil mist often outperforms flood coolant by preventing thermal cracking of the carbide substrate.
                  </li>
                  <li>
                    <strong>Climb Milling:</strong> Always utilize climb milling (down milling) to reduce cutting edge chipping and improve surface roughness.
                  </li>
                </ul>
              </div>

              {/* Wholesale and Tax Note */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2.5 text-xs text-amber-900">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong>MK Tooling B2B & Wholesale Inquiries:</strong> Looking to purchase in packs of 10, 50, or custom CNC tooling contracts for injection mold or die-casting manufacturing? As an established manufacturer based in New Delhi, we provide official GST invoices with 18% input tax credit and custom tooling solutions. Contact our engineering desk directly or visit our Wholesale page.
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#FF580D] hover:underline"
            >
              <span>{isExpanded ? 'Show less' : 'Read full industrial guide'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
