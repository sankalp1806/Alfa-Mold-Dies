'use client';

import React from 'react';
import { CreditCard, RefreshCcw, Percent, Check } from 'lucide-react';

export default function ValuePropositions() {
  const propositions = [
    {
      icon: CreditCard,
      title: 'GST Input Credit',
      desc: 'Get GST invoice and save up to 18% on your corporate & industrial purchases.',
    },
    {
      icon: RefreshCcw,
      title: '7-Day Return',
      desc: 'If you receive a defective product, return it within 7 days and get 100% refund.',
    },
    {
      icon: Percent,
      title: 'Lowest Prices',
      desc: 'We are offering precision solid carbide cutters at direct factory rates in the industry.',
    },
    {
      icon: Check,
      title: 'Highest Quality',
      desc: 'We strive to provide best quality carbide endmills, ballnose, and CNC cutters.',
    },
  ];

  return (
    <section className="bg-white border-t border-neutral-200 py-4 sm:py-6">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
          {propositions.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-center space-y-1 px-2">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#2a2b2a] stroke-[1.6]" />
                <h3 className="font-heading text-[14.5px] sm:text-[15px] font-bold text-[#2a2b2a]">{item.title}</h3>
                <p className="text-[12.5px] sm:text-[13px] text-[#555555] leading-[1.35] max-w-[270px]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
