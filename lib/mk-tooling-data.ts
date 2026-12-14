export const MK_COMPANY = {
  name: 'MK TOOLING',
  established: 2010,
  yearsExperience: 16,
  managingPartner: 'Mr. Afzal Ahmad Khan',
  employeeCount: '20 Skilled Engineers & Technicians',
  natureOfBusiness: 'Manufacturer, Exporter & Supplier of Solid Carbide Cutters',
  noidaAddress:
    'Plot No. 073, Block-A, Phase-II, Hosiery Complex, Gautam Buddha Nagar, Noida, Uttar Pradesh - 201301, India',
  delhiAddress: 'New Delhi, Delhi - 110045, India',
  gstinUP: '09AARFA4712C1ZM',
  gstinDelhi: '07AARFA4712C1ZQ',
  phonePrimary: '+91 9654592803',
  phoneB2B: '+91-8047767471',
  email: 'sales@mktooling.com',
  hours: '10:00 AM - 07:00 PM IST (Monday to Saturday)',
};

export interface CircularCategory {
  name: string;
  image: string;
  href: string;
  categoryFilter?: string;
}

export const CIRCULAR_CATEGORIES: CircularCategory[] = [
  {
    name: 'Endmill 55 HRC',
    image: '/images/categories/endmill-55-hrc.jpg',
    href: '/carbide-cutters?category=endmill-55-hrc',
    categoryFilter: 'Endmill - 55 HRC',
  },
  {
    name: 'Ballnose 55 HRC',
    image: '/images/categories/ballnose-55-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-55-hrc',
    categoryFilter: 'Ballnose (55 HRC)',
  },
  {
    name: 'Endmill 60 HRC',
    image: '/images/categories/endmill-60-hrc.jpg',
    href: '/carbide-cutters?category=endmill-60-hrc',
    categoryFilter: 'Endmill - 60 HRC',
  },
  {
    name: 'Ballnose 60 HRC',
    image: '/images/categories/ballnose-60-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-60-hrc',
    categoryFilter: 'Ballnose (60 HRC)',
  },
  {
    name: 'Endmill 65 HRC',
    image: '/images/categories/endmill-65-hrc.jpg',
    href: '/carbide-cutters?category=endmill-65-hrc',
    categoryFilter: 'Endmill (65 HRC)',
  },
  {
    name: 'Ballnose 65 HRC',
    image: '/images/categories/ballnose-65-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-65-hrc',
    categoryFilter: 'Ballnose (65 HRC)',
  },
  {
    name: 'HRC63 Nano Coated',
    image: '/images/categories/hrc63nano-coated.jpg',
    href: '/carbide-cutters?category=hrc63nano-coated',
    categoryFilter: 'HRC63 (Nano Coated)',
  },
  {
    name: '3 Flute DLC',
    image: '/images/categories/endmill-3-flute-dlc.jpg',
    href: '/carbide-cutters?category=endmill-3-flute-dlc',
    categoryFilter: 'Endmill (3 Flute) DLC',
  },
  {
    name: 'Chamfer Cutter',
    image: '/images/categories/chamfer-cutter.jpg',
    href: '/carbide-cutters?category=chamfer-cutter',
    categoryFilter: 'Chamfer Cutter',
  },
  {
    name: 'DSM (Titanium/SS)',
    image: '/images/categories/dsm-titanium-ss.png',
    href: '/carbide-cutters?category=dsm-titanium-ss',
    categoryFilter: 'DSM (Titanium/SS)',
  },
  {
    name: 'Long Neck Cutters',
    image: '/images/categories/long-neck-cutters.jpg',
    href: '/carbide-cutters?category=long-neck-cutters',
    categoryFilter: 'Long Neck Cutters',
  },
  {
    name: 'Micro Ballnose',
    image: '/images/categories/micro-endmill-ballnose.jpg',
    href: '/carbide-cutters?category=micro-endmill-ballnose',
    categoryFilter: 'Micro Endmill Ballnose',
  },
];

export interface PedestalCard {
  label: string;
  image: string;
  href: string;
  categoryFilter?: string;
}

export const ENDMILL_55_PEDESTALS: PedestalCard[] = [
  {
    label: 'ENDMILL 55 HRC',
    image: '/images/categories/endmill-55-hrc.jpg',
    href: '/carbide-cutters?category=endmill-55-hrc',
    categoryFilter: 'Endmill - 55 HRC',
  },
  {
    label: 'BALLNOSE 55 HRC',
    image: '/images/categories/ballnose-55-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-55-hrc',
    categoryFilter: 'Ballnose (55 HRC)',
  },
  {
    label: 'DLC ENDMILL COATED',
    image: '/images/categories/endmill-3-flute-dlc.jpg',
    href: '/carbide-cutters?category=endmill-3-flute-dlc',
    categoryFilter: 'Endmill (3 Flute) DLC',
  },
  {
    label: 'ROUGHER ENDMILL',
    image: '/images/categories/rough-endmills.jpg',
    href: '/carbide-cutters?category=rough-endmills',
    categoryFilter: 'Rougher Endmills',
  },
  {
    label: 'CHAMFER CUTTERS',
    image: '/images/categories/chamfer-cutter.jpg',
    href: '/carbide-cutters?category=chamfer-cutter',
    categoryFilter: 'Chamfer Cutter',
  },
];

export const BALLNOSE_PEDESTALS: PedestalCard[] = [
  {
    label: 'BALLNOSE 55 HRC',
    image: '/images/categories/ballnose-55-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-55-hrc',
    categoryFilter: 'Ballnose (55 HRC)',
  },
  {
    label: 'BALLNOSE 60 HRC',
    image: '/images/categories/ballnose-60-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-60-hrc',
    categoryFilter: 'Ballnose (60 HRC)',
  },
  {
    label: 'BALLNOSE 65 HRC',
    image: '/images/categories/ballnose-65-hrc.jpg',
    href: '/carbide-cutters?category=ballnose-65-hrc',
    categoryFilter: 'Ballnose (65 HRC)',
  },
  {
    label: '4 FLUTE BALLNOSE',
    image: '/images/categories/ballnose-4-flute-55hrc.jpg',
    href: '/carbide-cutters?category=ballnose-4-flute-55hrc',
    categoryFilter: 'Ballnose 4 Flute (55HRC)',
  },
  {
    label: 'MICRO BALLNOSE',
    image: '/images/categories/micro-endmill-ballnose.jpg',
    href: '/carbide-cutters?category=micro-endmill-ballnose',
    categoryFilter: 'Micro Endmill Ballnose',
  },
];

export const HARDENED_PEDESTALS: PedestalCard[] = [
  {
    label: 'ENDMILL 60 HRC',
    image: '/images/categories/endmill-60-hrc.jpg',
    href: '/carbide-cutters?category=endmill-60-hrc',
    categoryFilter: 'Endmill - 60 HRC',
  },
  {
    label: 'HRC63 NANO COATED',
    image: '/images/categories/hrc63nano-coated.jpg',
    href: '/carbide-cutters?category=hrc63nano-coated',
    categoryFilter: 'HRC63 (Nano Coated)',
  },
  {
    label: 'ENDMILL 65 HRC',
    image: '/images/categories/endmill-65-hrc.jpg',
    href: '/carbide-cutters?category=endmill-65-hrc',
    categoryFilter: 'Endmill (65 HRC)',
  },
  {
    label: 'DSM TITANIUM / SS',
    image: '/images/categories/dsm-titanium-ss.png',
    href: '/carbide-cutters?category=dsm-titanium-ss',
    categoryFilter: 'DSM (Titanium/SS)',
  },
  {
    label: 'CORNER RADIUS',
    image: '/images/categories/corner-radius-endmill.jpg',
    href: '/carbide-cutters?category=corner-radius-endmill',
    categoryFilter: 'Corner Radius Endmill',
  },
];

export const SPECIALTY_PEDESTALS: PedestalCard[] = [
  {
    label: '2-FLUTE ENDMILLS',
    image: '/images/categories/endmill-2-flute.jpg',
    href: '/carbide-cutters?category=endmill-2-flute',
    categoryFilter: 'Endmill 2 Flute',
  },
  {
    label: 'SINGLE FLUTE',
    image: '/images/categories/single-flute-endmill.jpg',
    href: '/carbide-cutters?category=single-flute-endmill',
    categoryFilter: 'Single Flute Endmill',
  },
  {
    label: 'UNCOATED END & BALL',
    image: '/images/categories/uncoated-end-ball.jpg',
    href: '/carbide-cutters?category=uncoated-end-ball',
    categoryFilter: 'Uncoated End & Ball',
  },
  {
    label: 'LONG NECK SERIES',
    image: '/images/categories/long-neck-cutters.jpg',
    href: '/carbide-cutters?category=long-neck-cutters',
    categoryFilter: 'Long Neck Cutters',
  },
  {
    label: 'NON-STANDARD',
    image: '/images/categories/non-standard-endmills.jpg',
    href: '/carbide-cutters?category=non-standard-endmills',
    categoryFilter: 'Non Standard Endmills',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dhaval Patel',
    company: 'Precision VMC Works, Ahmedabad',
    headline: 'Product quality',
    quote:
      'Best solid carbide endmills, worth it, and consistent accuracy in finishing hardened steel pockets with zero chatter.',
    avatar: '',
  },
  {
    name: 'Ismail Khan',
    company: 'CNC Machining Unit, Noida Phase-II',
    headline: 'Good Quality',
    quote:
      'Received exact dimensions on 55 HRC carbide endmills and ballnose cutters. Very satisfied with edge life and finish.',
    avatar: '',
  },
  {
    name: 'Vishwas Das',
    company: 'Apex CNC Toolings, Faridabad',
    headline: 'Very good quality',
    quote:
      'Every flute geometry and shank tolerance is verified before dispatch, plus prompt 18% GST invoices for our workshop.',
    avatar: '',
  },
];
