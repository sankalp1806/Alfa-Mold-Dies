import React from 'react';
import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';

export const metadata: Metadata = {
  title: 'MK TOOLING | Precision Solid Carbide CNC Cutters & Endmills',
  description:
    'MK TOOLING (Est. 2010, Noida & New Delhi) — Manufacturer and direct supplier of Solid Carbide CNC Cutters, 55 HRC & 65 HRC Endmills, Ballnose Cutters, Corner Radius, Roughing & Micro Endmills. GSTIN: 09AARFA4712C1ZM.',
};

export default function HomePage() {
  return <HomePageClient />;
}
