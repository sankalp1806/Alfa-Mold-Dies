'use client';

import React from 'react';
import { Receipt, RefreshCcw, Tag, Award, Sparkles } from 'lucide-react';

export default function ValuePropositions() {
  const propositions = [
    {
      icon: Receipt,
      title: 'GST Input Credit',
      desc: 'Get GST invoice and save up to 18% on your corporate & industrial purchases.',
      highlight: 'Save up to 18%',
    },
    {
      icon: RefreshCcw,
      title: '7-Day Return Guarantee',
      desc: 'If you receive a defective or damaged tool, return it within 7 days for a 100% refund.',
      highlight: '100% Refund',
    },
    {
      icon: Tag,
      title: 'Direct Industrial Pricing',
      desc: 'We offer solid carbide tools at the most competitive wholesale rates in the industry.',
      highlight: 'Best Market Rates',
    },
    {
      icon: Award,
      title: 'Certified Micro-Grain Quality',
      desc: 'Every tool is inspected for flute precision, runout accuracy, and hardness endurance.',
      highlight: 'High Precision',
    },
  ];

  return (
    <section className="bg-neutral-50/70 border-t border-neutral-200 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {propositions.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-neutral-200 rounded-xl p-5 hover:shadow-md hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 group-hover:bg-[#FBB03B] transition-colors flex items-center justify-center mb-3 text-amber-700 group-hover:text-neutral-900 shadow-2xs">
                    <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-sm font-bold text-neutral-900 mb-1 flex items-center justify-between">
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-[11px] font-semibold text-[#FF580D]">
                  <Sparkles className="w-3 h-3" />
                  <span>{item.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
