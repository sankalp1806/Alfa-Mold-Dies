'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, CheckCircle, ShieldAlert, Wrench } from 'lucide-react';
import { SPRING_DEFAULT } from '@/lib/apple-motion';

export default function CollectionDescription() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white border-t border-black/[0.06] py-12 sm:py-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-[#f5f5f7] border border-black/[0.07] rounded-3xl p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className="type-title text-xl sm:text-2xl font-bold text-[#1d1d1f]">
              Carbide Cutters: High-Speed Precision CNC Milling Guide
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
            Facing rough surface finishes or frequent tool wear during CNC milling? Solid carbide cutters engineered with micro-grain tungsten carbide provide unmatched rigidity, superior heat resistance, and mirror-smooth surface finishes even when machining hardened tool steels, alloy steels (P20, H13, D2), stainless steel, and aerospace-grade alloys.
          </p>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={SPRING_DEFAULT}
                className="overflow-hidden"
              >
                <div className="mt-6 space-y-6 text-sm sm:text-base text-[#515154] leading-relaxed border-t border-black/[0.08] pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="bg-white p-5 rounded-2xl border border-black/[0.06]">
                      <h3 className="font-bold text-[#1d1d1f] text-base mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-[18px] h-[18px] text-emerald-600 shrink-0" />
                        55 HRC Endmills
                      </h3>
                      <p className="text-sm text-[#6e6e73]">
                        Ideal for carbon steel, pre-hardened alloy steels, and general CNC shop milling with long tool life and minimal deflection.
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-black/[0.06]">
                      <h3 className="font-bold text-[#1d1d1f] text-base mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-[18px] h-[18px] text-emerald-600 shrink-0" />
                        65 HRC Hardened Series
                      </h3>
                      <p className="text-sm text-[#6e6e73]">
                        Specifically designed for high-speed machining (HSM) on heat-treated steels up to 68 HRC with specialized AlTiN / Nano composite coatings.
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-black/[0.06]">
                      <h3 className="font-bold text-[#1d1d1f] text-base mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-[18px] h-[18px] text-emerald-600 shrink-0" />
                        3 Flute DLC for Non-Ferrous
                      </h3>
                      <p className="text-sm text-[#6e6e73]">
                        Ultra-smooth Diamond-Like Carbon (DLC) coating prevents chip adhesion when milling aluminum, copper, brass, and plastics.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="font-bold text-[#1d1d1f] text-base">
                      Recommended Best Practices for Maximum Tool Life:
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#515154]">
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

                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-900">
                    <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>MK Tooling B2B &amp; Wholesale Inquiries:</strong> Looking to purchase carbide cutters in packs of 10, 50, or 500, or custom-ground step and form cutters? As an established supplier based in Noida and New Delhi, we provide official GST invoices with 18% input tax credit.
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 pt-2">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="apple-press inline-flex items-center gap-1.5 text-sm font-bold text-[#FF580D] hover:underline"
            >
              <span>{isExpanded ? 'Show less' : 'Read full industrial guide'}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
