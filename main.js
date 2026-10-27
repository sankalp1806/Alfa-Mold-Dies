// ========================================
// MK TOOLING - CARBIDE CUTTERS DATA & LOGIC
// ========================================

const categories = [
  { name: 'Ballnose (55 HRC)', type: 'ballnose-gold', flutes: 2 },
  { name: 'Endmill - 55 HRC', type: 'endmill-bronze', flutes: 4 },
  { name: 'Endmill (3 Flute) DLC', type: 'endmill-rainbow', flutes: 3 },
  { name: 'Endmill (65 HRC)', type: 'endmill-blue', flutes: 4 },
  { name: 'Ballnose (65 HRC)', type: 'ballnose-blue-holder', flutes: 2 },
  { name: 'Uncoated End & Ball', type: 'endmill-uncoated-blue-holder', flutes: 4 },
  { name: 'Endmill (60 HRC)', type: 'endmill-bronze', flutes: 4 },
  { name: 'Ballnose (60 HRC)', type: 'ballnose-gold', flutes: 2 },
  { name: 'Endmill (45 HRC)', type: 'endmill-bronze', flutes: 4 },
  { name: 'Ballnose (45 HRC)', type: 'ballnose-gold', flutes: 2 },
  { name: '2 Flute Endmill', type: 'endmill-bronze', flutes: 2 },
  { name: '3 Flute DLC Ball', type: 'endmill-rainbow', flutes: 3 },
  { name: 'Micro Endmill', type: 'endmill-thin', flutes: 2 },
  { name: 'Nano Ballnose', type: 'ballnose-gold', flutes: 2 },
  { name: 'Roughing Endmill', type: 'endmill-roughing', flutes: 4 },
  { name: 'Tapered Endmill', type: 'endmill-tapered', flutes: 4 },
];

const products = [
  {
    id: 1,
    vendor: 'Tabikut | HMRPL',
    title: '6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM',
    price: 816.00,
    originalPrice: null,
    rating: 4.5,
    reviews: 2,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a8a8a8',
    etching: 'TABIKUT',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 2,
    vendor: 'Tabikut | HMRPL',
    title: '8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM',
    price: 1170.00,
    originalPrice: null,
    rating: 5.0,
    reviews: 1,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#a46825',
    shankColor: '#9e9e9e',
    etching: 'TABIKUT',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 3,
    vendor: 'Tabikut | HMRPL',
    title: '4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long.',
    price: 526.00,
    originalPrice: null,
    rating: 4.0,
    reviews: 1,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a8a8a8',
    etching: 'TABIKUT',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 4,
    vendor: 'Tabikut | HMRPL',
    title: '10mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150 MM',
    price: 1079.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-tool',
    tubeBase: '#e53935',
    sleeveColor: '#ffffff',
    label: 'TABIKUT HRC55',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 5,
    vendor: 'Tabikut | HMRPL',
    title: '3 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 MM',
    price: 500.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-tool',
    tubeBase: '#e53935',
    sleeveColor: '#ffffff',
    label: 'TABIKUT HRC55',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 6,
    vendor: 'Tabikut | HMRPL',
    title: '12mm Carbide Endmill 55 HRC 4 Flutes Total Length 75/100/150 MM',
    price: 975.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-tool',
    tubeBase: '#e53935',
    sleeveColor: '#ffffff',
    label: 'TABIKUT HRC55',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 7,
    vendor: 'Tabikut | HMRPL',
    title: '5 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 5 MM Flute Length 10 Mm Total Length Is 50/75/100 Mm',
    price: 792.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-ballnose',
    tubeBase: '#1e88e5',
    sleeveColor: '#ffffff',
    label: 'TABIKUT BN-50L',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Ballnose 55 HRC'
  },
  {
    id: 8,
    vendor: 'Tabikut | HMRPL',
    title: '6 mm 2 flute cutter 45/55 hrc pack of 1',
    price: 310.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-tool',
    tubeBase: '#e53935',
    sleeveColor: '#ffffff',
    label: 'TABIKUT 2F',
    soldOut: false,
    brand: 'Tabikut',
    productType: '2 flute carbide cutter'
  },
  {
    id: 9,
    vendor: 'Tabikut | HMRPL',
    title: '2.5 mm Carbide Endmill 55 HRC PACK OF 2',
    price: 658.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a0a0a0',
    etching: '2.5x4Dx50L 4F',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 10,
    vendor: 'Tabikut | HMRPL',
    title: '4 mm Carbide Ballnose 55 HRC 2 flutes Tabikut',
    price: 584.00,
    originalPrice: null,
    rating: 5.0,
    reviews: 1,
    badge: null,
    type: 'blue-holder-ballnose',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Ballnose 55 HRC'
  },
  {
    id: 11,
    vendor: 'Tabikut | HMRPL',
    title: '1 mm Carbide Endmill 55 HRC PACK OF 2',
    price: 658.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#909090',
    etching: 'Φ1.0x4Dx50L 4F',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 12,
    vendor: 'Tabikut | HMRPL',
    title: '1.5 mm Carbide Endmill 55 HRC PACK OF 2',
    price: 658.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#909090',
    etching: 'Φ1.5x4Dx50L 4F',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 13,
    vendor: 'Tabikut | HMRPL',
    title: '8mm 3 flute endmill 60/100 mm long DLC coated pack of 1',
    price: 1202.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'packed-dlc',
    tubeBase: '#e53935',
    sleeveColor: '#ffffff',
    label: 'TABIKUT DLC',
    soldOut: false,
    brand: 'Tabikut',
    productType: '2 flute carbide cutter'
  },
  {
    id: 14,
    vendor: 'Tabikut | HMRPL',
    title: '1 mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2',
    price: 736.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#996025',
    shankColor: '#888888',
    etching: 'Φ1.0x4Dx50L 4F',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Ballnose 60 HRC'
  },
  {
    id: 15,
    vendor: 'Tabikut | HMRPL',
    title: '2 Mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2',
    price: 736.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#996025',
    shankColor: '#888888',
    etching: 'Φ2.0x4Dx50L 4F',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Ballnose 60 HRC'
  },
  {
    id: 16,
    vendor: 'Tabikut | HMRPL',
    title: '16mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 100/150 MM',
    price: 4724.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a8a8a8',
    etching: 'TABIKUT 16mm',
    soldOut: false,
    brand: 'Sharp Tools',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 17,
    vendor: 'Tabikut | HMRPL',
    title: '2 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long',
    price: 693.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a0a0a0',
    etching: 'TABIKUT 2.0',
    soldOut: false,
    brand: 'Tabikut',
    productType: 'Carbide Endmill 55 HRC'
  },
  {
    id: 18,
    vendor: 'Tabikut | HMRPL',
    title: '3 mm Carbide Ballnose 55 HRC 2 Flutes Tabikut PACK OF 1',
    price: 586.00,
    originalPrice: null,
    rating: null,
    reviews: 0,
    badge: null,
    type: 'framed-tool',
    fluteColor: '#b27733',
    shankColor: '#a0a0a0',
    etching: 'TABIKUT R1.5',
    soldOut: true,
    brand: 'Tabikut',
    productType: 'Carbide Ballnose 55 HRC'
  }
];

// Active Shopping Cart State
let cart = [];
let wishlist = new Set();
let currentFilter = {
  brands: new Set(),
  types: new Set(),
  minPrice: 0,
  maxPrice: 41364,
  sortBy: 'best-selling',
  view: 'grid',
  page: 1
};

// ========================================
// STUDIO PODIUM CATEGORY SVG GENERATOR
// ========================================
function generateCategoryStudioSVG(index, cat) {
  let toolSVG = '';

  switch (cat.type) {
    case 'ballnose-gold':
      toolSVG = `
        <!-- Flute (Gold/Copper) -->
        <path d="M 72,50 Q 80,40 88,50 L 88,95 L 72,95 Z" fill="url(#metal-gold-${index})"/>
        <path d="M 72,60 Q 80,68 88,60 M 72,75 Q 80,83 88,75 M 72,90 Q 80,98 88,90" stroke="#7e4f1a" stroke-width="1.8" fill="none" opacity="0.6"/>
        <!-- Shank -->
        <rect x="73" y="95" width="14" height="48" fill="url(#steel-shank-${index})"/>
        <text x="80" y="125" font-family="'DM Sans',sans-serif" font-size="5" fill="#555" transform="rotate(-90 80 125)" text-anchor="middle" letter-spacing="0.5">TABIKUT</text>
      `;
      break;

    case 'endmill-bronze':
      toolSVG = `
        <!-- Flute (Bronze) -->
        <rect x="72" y="44" width="16" height="52" fill="url(#metal-bronze-${index})"/>
        <polygon points="72,44 80,38 88,44" fill="#a46825"/>
        <path d="M 72,52 Q 80,60 88,52 M 72,68 Q 80,76 88,68 M 72,84 Q 80,92 88,84" stroke="#683d0f" stroke-width="2" fill="none" opacity="0.6"/>
        <!-- Shank -->
        <rect x="72" y="96" width="16" height="47" fill="url(#steel-shank-${index})"/>
        <text x="80" y="125" font-family="'DM Sans',sans-serif" font-size="5.5" fill="#555" transform="rotate(-90 80 125)" text-anchor="middle" letter-spacing="0.5">TABIKUT</text>
      `;
      break;

    case 'endmill-rainbow':
      toolSVG = `
        <!-- Rainbow DLC Flute -->
        <rect x="73" y="42" width="14" height="54" fill="url(#metal-dlc-${index})"/>
        <polygon points="73,42 80,36 87,42" fill="#9c27b0"/>
        <path d="M 73,50 Q 80,58 87,50 M 73,65 Q 80,73 87,65 M 73,80 Q 80,88 87,80" stroke="#2196f3" stroke-width="1.8" fill="none" opacity="0.7"/>
        <!-- Shank -->
        <rect x="73" y="96" width="14" height="47" fill="url(#steel-shank-${index})"/>
        <text x="80" y="125" font-family="'DM Sans',sans-serif" font-size="5" fill="#555" transform="rotate(-90 80 125)" text-anchor="middle" letter-spacing="0.5">TABIKUT</text>
      `;
      break;

    case 'endmill-blue':
      toolSVG = `
        <!-- Blue Titanium Flute -->
        <rect x="72" y="44" width="16" height="52" fill="url(#metal-blue-${index})"/>
        <polygon points="72,44 80,38 88,44" fill="#0d47a1"/>
        <path d="M 72,52 Q 80,60 88,52 M 72,68 Q 80,76 88,68 M 72,84 Q 80,92 88,84" stroke="#002171" stroke-width="2" fill="none" opacity="0.7"/>
        <!-- Shank -->
        <rect x="72" y="96" width="16" height="47" fill="url(#steel-shank-${index})"/>
        <text x="80" y="125" font-family="'DM Sans',sans-serif" font-size="5.5" fill="#555" transform="rotate(-90 80 125)" text-anchor="middle" letter-spacing="0.5">18301 62X60D6X24F</text>
      `;
      break;

    case 'ballnose-blue-holder':
      toolSVG = `
        <!-- Ballnose on Blue/Black Collet Holder -->
        <rect x="76" y="52" width="8" height="40" fill="url(#metal-blue-${index})"/>
        <circle cx="80" cy="52" r="4" fill="#1565c0"/>
        <rect x="76" y="92" width="8" height="20" fill="url(#steel-shank-${index})"/>
        <!-- Black serrated Collet holder -->
        <rect x="70" y="112" width="20" height="28" rx="2" fill="#212121"/>
        <line x1="70" y1="118" x2="90" y2="118" stroke="#333" stroke-width="1.5"/>
        <line x1="70" y1="125" x2="90" y2="125" stroke="#333" stroke-width="1.5"/>
        <line x1="70" y1="132" x2="90" y2="132" stroke="#333" stroke-width="1.5"/>
      `;
      break;

    case 'endmill-uncoated-blue-holder':
      toolSVG = `
        <!-- Silver Uncoated Tool on Blue Plastic Base -->
        <rect x="77" y="52" width="6" height="48" fill="url(#steel-shank-${index})"/>
        <path d="M 77,58 Q 80,65 83,58 M 77,72 Q 80,79 83,72" stroke="#666" stroke-width="1.5" fill="none"/>
        <!-- Blue Square Case Base -->
        <rect x="71" y="112" width="18" height="28" rx="2" fill="#1976d2"/>
        <line x1="71" y1="118" x2="89" y2="118" stroke="#1565c0" stroke-width="1.5"/>
        <line x1="71" y1="125" x2="89" y2="125" stroke="#1565c0" stroke-width="1.5"/>
        <line x1="71" y1="132" x2="89" y2="132" stroke="#1565c0" stroke-width="1.5"/>
      `;
      break;

    default:
      toolSVG = `
        <rect x="73" y="48" width="14" height="48" fill="url(#metal-gold-${index})"/>
        <rect x="73" y="96" width="14" height="47" fill="url(#steel-shank-${index})"/>
      `;
  }

  return `
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Gold Gradient -->
        <linearGradient id="metal-gold-${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#966020"/>
          <stop offset="35%" stop-color="#e09d43"/>
          <stop offset="70%" stop-color="#fff1c4"/>
          <stop offset="100%" stop-color="#8c581a"/>
        </linearGradient>

        <!-- Bronze Gradient -->
        <linearGradient id="metal-bronze-${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#804a1b"/>
          <stop offset="35%" stop-color="#c9823b"/>
          <stop offset="70%" stop-color="#fedbb5"/>
          <stop offset="100%" stop-color="#703b12"/>
        </linearGradient>

        <!-- Blue Titanium Gradient -->
        <linearGradient id="metal-blue-${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0b3880"/>
          <stop offset="40%" stop-color="#1e70e3"/>
          <stop offset="75%" stop-color="#8fc1ff"/>
          <stop offset="100%" stop-color="#092d66"/>
        </linearGradient>

        <!-- DLC Rainbow Gradient -->
        <linearGradient id="metal-dlc-${index}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e91e63"/>
          <stop offset="25%" stop-color="#9c27b0"/>
          <stop offset="50%" stop-color="#2196f3"/>
          <stop offset="75%" stop-color="#00bcd4"/>
          <stop offset="100%" stop-color="#4caf50"/>
        </linearGradient>

        <!-- Steel Shank Gradient -->
        <linearGradient id="steel-shank-${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#808080"/>
          <stop offset="30%" stop-color="#c8c8c8"/>
          <stop offset="65%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#707070"/>
        </linearGradient>

        <!-- Pedestal Gradient -->
        <linearGradient id="pedestal-top-${index}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e2d8b5"/>
          <stop offset="100%" stop-color="#cfc49c"/>
        </linearGradient>

        <linearGradient id="pedestal-side-${index}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#b8ad85"/>
          <stop offset="50%" stop-color="#d9cfab"/>
          <stop offset="100%" stop-color="#aba078"/>
        </linearGradient>
      </defs>

      <!-- Background Studio Color -->
      <rect width="160" height="180" fill="#ede6c8"/>

      <!-- Base Ground Soft Shadow -->
      <ellipse cx="80" cy="164" rx="54" ry="8" fill="rgba(0,0,0,0.14)"/>

      <!-- 3D Pedestal Body -->
      <path d="M 32,143 L 32,156 Q 80,168 128,156 L 128,143 Z" fill="url(#pedestal-side-${index})"/>

      <!-- 3D Pedestal Top -->
      <ellipse cx="80" cy="143" rx="48" ry="11" fill="url(#pedestal-top-${index})" stroke="#c2b68c" stroke-width="0.8"/>

      <!-- Tool Shadow on Top of Pedestal -->
      <ellipse cx="80" cy="144" rx="14" ry="4" fill="rgba(0,0,0,0.2)"/>

      <!-- Industrial Carbide Tool -->
      ${toolSVG}
    </svg>
  `;
}

// ========================================
// PRODUCT CARD SVG GENERATOR
// ========================================
function generateProductSVG(p) {
  const id = p.id;
  
  if (p.type === 'packed-tool' || p.type === 'packed-ballnose' || p.type === 'packed-dlc') {
    const isRainbow = p.type === 'packed-dlc';
    return `
      <svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="psleeve-${id}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#e0e0e0" stop-opacity="0.8"/>
            <stop offset="30%" stop-color="#ffffff" stop-opacity="0.95"/>
            <stop offset="70%" stop-color="#ffffff" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#cccccc" stop-opacity="0.8"/>
          </linearGradient>
          <linearGradient id="ptool-${id}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${isRainbow ? '#9c27b0' : '#8c581a'}"/>
            <stop offset="50%" stop-color="${isRainbow ? '#00bcd4' : '#e09d43'}"/>
            <stop offset="100%" stop-color="${isRainbow ? '#ff9800' : '#703b12'}"/>
          </linearGradient>
        </defs>

        <!-- Drop shadow -->
        <ellipse cx="80" cy="204" rx="28" ry="6" fill="rgba(0,0,0,0.12)"/>

        <!-- Semi-transparent plastic sleeve tube -->
        <rect x="58" y="24" width="44" height="135" rx="3" fill="url(#psleeve-${id})" stroke="#d5d5d5" stroke-width="1"/>

        <!-- Tool visible inside tube -->
        <rect x="74" y="44" width="12" height="60" fill="url(#ptool-${id})" opacity="0.9"/>
        <rect x="74" y="104" width="12" height="42" fill="#b0b0b0" opacity="0.85"/>

        <!-- Yellow Spec Label on plastic sleeve -->
        <rect x="74" y="65" width="16" height="52" fill="#fed000" rx="1"/>
        <text x="82" y="94" font-family="'DM Sans',sans-serif" font-weight="900" font-size="5" fill="#111" transform="rotate(-90 82 94)" text-anchor="middle" letter-spacing="0.5">TABIKUT</text>

        <!-- Colored Square Base Cap -->
        <rect x="56" y="145" width="48" height="52" rx="3" fill="${p.tubeBase}"/>
        <line x1="56" y1="154" x2="104" y2="154" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
        <line x1="56" y1="165" x2="104" y2="165" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
        <line x1="56" y1="176" x2="104" y2="176" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
      </svg>
    `;
  }

  if (p.type === 'blue-holder-ballnose') {
    return `
      <svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bh-shank-${id}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#777"/>
            <stop offset="40%" stop-color="#ddd"/>
            <stop offset="70%" stop-color="#fff"/>
            <stop offset="100%" stop-color="#666"/>
          </linearGradient>
          <linearGradient id="bh-flute-${id}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8c581a"/>
            <stop offset="50%" stop-color="#e09d43"/>
            <stop offset="100%" stop-color="#6b3f0e"/>
          </linearGradient>
        </defs>

        <!-- Shadow -->
        <ellipse cx="80" cy="190" rx="24" ry="5" fill="rgba(0,0,0,0.12)"/>

        <!-- Ballnose head -->
        <circle cx="80" cy="50" r="5" fill="url(#bh-flute-${id})"/>
        <rect x="75" y="50" width="10" height="34" fill="url(#bh-flute-${id})"/>
        <path d="M 75,56 Q 80,62 85,56 M 75,68 Q 80,74 85,68 M 75,80 Q 80,86 85,80" stroke="#5a3307" stroke-width="1.5" fill="none"/>

        <!-- Polished Steel Shank -->
        <rect x="75" y="84" width="10" height="46" fill="url(#bh-shank-${id})"/>
        <text x="80" y="112" font-family="'DM Sans',sans-serif" font-size="4.5" fill="#444" transform="rotate(-90 80 112)" text-anchor="middle">TABIKUT</text>

        <!-- Blue Square Case Stand -->
        <rect x="68" y="128" width="24" height="48" rx="2" fill="#1976d2"/>
        <line x1="68" y1="136" x2="92" y2="136" stroke="#1565c0" stroke-width="1.5"/>
        <line x1="68" y1="144" x2="92" y2="144" stroke="#1565c0" stroke-width="1.5"/>
        <line x1="68" y1="152" x2="92" y2="152" stroke="#1565c0" stroke-width="1.5"/>
        <line x1="68" y1="160" x2="92" y2="160" stroke="#1565c0" stroke-width="1.5"/>

        <!-- Sleeve stand next to it -->
        <rect x="98" y="70" width="22" height="92" rx="2" fill="#fcfcfc" stroke="#ddd" stroke-width="0.8"/>
        <rect x="100" y="105" width="18" height="42" fill="#ffd200" rx="1"/>
        <text x="109" y="128" font-family="'DM Sans',sans-serif" font-size="4" fill="#000" font-weight="900" transform="rotate(-90 109 128)" text-anchor="middle">TABIKUT</text>
      </svg>
    `;
  }

  // Default: Framed Tool Photo style with metallic flutes and laser-etched shank
  return `
    <svg viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tool-flute-${id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#804a1b"/>
          <stop offset="35%" stop-color="${p.fluteColor || '#c9823b'}"/>
          <stop offset="70%" stop-color="#ffdfbe"/>
          <stop offset="100%" stop-color="#6b3a0f"/>
        </linearGradient>
        <linearGradient id="tool-shank-${id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#707070"/>
          <stop offset="30%" stop-color="#b0b0b0"/>
          <stop offset="65%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#606060"/>
        </linearGradient>
      </defs>

      <!-- Soft ground shadow -->
      <ellipse cx="80" cy="200" rx="14" ry="4" fill="rgba(0,0,0,0.2)"/>

      <!-- Spiral Cutting Flute (Bronze/Copper AlTiN) -->
      <rect x="73" y="34" width="14" height="66" fill="url(#tool-flute-${id})"/>
      <polygon points="73,34 80,26 87,34" fill="${p.fluteColor || '#a46825'}"/>
      <!-- Realistic helical flute grooves -->
      <path d="M 73,42 Q 80,50 87,42 M 73,56 Q 80,64 87,56 M 73,70 Q 80,78 87,70 M 73,84 Q 80,92 87,84 M 73,98 Q 80,104 87,98" stroke="#502808" stroke-width="2.2" fill="none" opacity="0.65"/>

      <!-- Polished Cylindrical Carbide Shank -->
      <rect x="73" y="100" width="14" height="96" fill="url(#tool-shank-${id})"/>

      <!-- Laser etched brand / dimensions -->
      <text x="80" y="152" font-family="'DM Sans', monospace, sans-serif" font-weight="600" font-size="5" fill="#333" transform="rotate(-90 80 152)" text-anchor="middle" letter-spacing="0.5">${p.etching || 'TABIKUT'}</text>
    </svg>
  `;
}

// ========================================
// RENDER CATEGORIES SLIDER
// ========================================
function renderCategories() {
  const slider = document.getElementById('category-slider');
  if (!slider) return;

  slider.innerHTML = categories.map((cat, i) => `
    <div class="category-card" id="category-${i}" data-name="${cat.name}">
      <div class="category-card__image">
        ${generateCategoryStudioSVG(i, cat)}
      </div>
      <div class="category-card__name">${cat.name}</div>
    </div>
  `).join('');

  // Add click to filter by category
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const catName = card.dataset.name;
      showToast(`Showing category: ${catName}`);
    });
  });
}

// ========================================
// RENDER PRODUCTS
// ========================================
function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  let filtered = products.filter(p => {
    // Brand filter
    if (currentFilter.brands.size > 0 && !currentFilter.brands.has(p.brand)) {
      return false;
    }
    // Product type filter
    if (currentFilter.types.size > 0 && !currentFilter.types.has(p.productType)) {
      return false;
    }
    // Price filter
    if (p.price < currentFilter.minPrice || p.price > currentFilter.maxPrice) {
      return false;
    }
    return true;
  });

  // Sorting
  switch (currentFilter.sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'name-desc':
      filtered.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      // Best selling default
      break;
  }

  // Update Item Count
  const countEl = document.querySelector('.collection-header .item-count');
  if (countEl) {
    countEl.textContent = `(${filtered.length} Items)`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #666;">
        <h3 style="font-size: 18px; margin-bottom: 8px;">No products found</h3>
        <p>Try adjusting your filter options to find what you're looking for.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => {
    const ratingHTML = p.rating ? `
      <div class="product-card__rating">
        <span class="star">★</span>
        <span>${p.rating.toFixed(1)} | (${p.reviews})</span>
      </div>
    ` : '';

    const soldOutBadge = p.soldOut ? `<span class="product-card__badge product-card__badge--sold-out">Sold out</span>` : '';
    const isWishlisted = wishlist.has(p.id) ? 'active' : '';

    // Framed tool container or clean container
    const isFramed = p.type === 'framed-tool';
    const imageContainer = isFramed ? `
      <div class="product-card__image-frame">
        <div class="product-card__image">${generateProductSVG(p)}</div>
      </div>
    ` : `
      <div class="product-card__image">${generateProductSVG(p)}</div>
    `;

    return `
      <div class="product-card" id="product-${p.id}" data-id="${p.id}" style="animation-delay: ${i * 0.04}s;">
        <div class="product-card__image-wrap">
          ${soldOutBadge}
          <button class="product-card__wishlist ${isWishlisted}" aria-label="Add to wishlist" data-id="${p.id}">
            <svg viewBox="0 0 24 24" stroke="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          ${imageContainer}
          <button class="product-card__quickview-btn" data-id="${p.id}">Quick View</button>
        </div>
        <div class="product-card__info">
          ${ratingHTML}
          <div class="product-card__vendor">${p.vendor}</div>
          <h3 class="product-card__title" title="${p.title}">${p.title}</h3>
          <div class="product-card__price-row">
            <span class="product-card__price">₹ ${p.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <button class="product-card__add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  attachProductEvents();
}

// ========================================
// ATTACH PRODUCT INTERACTION EVENTS
// ========================================
function attachProductEvents() {
  // Wishlist clicks
  document.querySelectorAll('.product-card__wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (wishlist.has(id)) {
        wishlist.delete(id);
        btn.classList.remove('active');
        showToast('Removed from wishlist');
      } else {
        wishlist.add(id);
        btn.classList.add('active');
        showToast('Added to wishlist ♥');
      }
    });
  });

  // Quick view clicks
  document.querySelectorAll('.product-card__quickview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      openQuickView(id);
    });
  });

  // Add to Cart buttons
  document.querySelectorAll('.product-card__add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
}

// ========================================
// CART MANAGEMENT
// ========================================
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  updateCartUI();
  showToast(`Added to cart: ${product.title.slice(0, 32)}...`);
  openCartDrawer();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Update header badges
  const headerCount = document.getElementById('header-cart-count');
  const drawerCount = document.getElementById('cart-drawer-count');
  if (headerCount) headerCount.textContent = totalCount;
  if (drawerCount) drawerCount.textContent = totalCount;

  // Shipping progress (Free over ₹999)
  const freeThreshold = 999.00;
  const progressPercent = Math.min(100, (subtotal / freeThreshold) * 100);
  const progressBar = document.getElementById('shipping-progress');
  const meterText = document.getElementById('shipping-meter-text');

  if (progressBar) progressBar.style.width = `${progressPercent}%`;
  if (meterText) {
    if (subtotal >= freeThreshold) {
      meterText.textContent = `🎉 Congratulations! You qualify for FREE Shipping!`;
    } else {
      const remaining = freeThreshold - subtotal;
      meterText.textContent = `Add ₹${remaining.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} for FREE Shipping`;
    }
  }

  // Subtotal
  const subtotalEl = document.getElementById('cart-subtotal');
  if (subtotalEl) {
    subtotalEl.textContent = `₹ ${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Drawer body
  const body = document.getElementById('cart-drawer-body');
  const footer = document.getElementById('cart-drawer-footer');

  if (cart.length === 0) {
    if (footer) footer.style.display = 'none';
    if (body) {
      body.innerHTML = `
        <div class="cart-drawer__empty">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#ccc" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p>Your cart is empty</p>
          <button class="btn-primary" id="continue-shopping-btn">Continue Shopping</button>
        </div>
      `;
      document.getElementById('continue-shopping-btn')?.addEventListener('click', closeCartDrawer);
    }
  } else {
    if (footer) footer.style.display = 'block';
    if (body) {
      body.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item__image">${generateProductSVG(item)}</div>
          <div class="cart-item__info">
            <div class="cart-item__title">${item.title}</div>
            <div class="cart-item__price">₹ ${(item.price * item.qty).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <div class="cart-item__actions">
              <div class="cart-item__qty">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="qty-val">${item.qty}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
              </div>
              <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
}

// Drawer Open / Close
function openCartDrawer() {
  document.getElementById('cart-drawer')?.classList.add('active');
  document.getElementById('cart-drawer-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('active');
  document.getElementById('cart-drawer-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// ========================================
// QUICK VIEW MODAL
// ========================================
function openQuickView(productId) {
  const p = products.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById('quickview-modal');
  const overlay = document.getElementById('quickview-overlay');
  const body = document.getElementById('quickview-body');

  body.innerHTML = `
    <div class="qv-grid">
      <div class="qv-image">
        ${generateProductSVG(p)}
      </div>
      <div class="qv-details">
        <div class="qv-vendor">${p.vendor}</div>
        <h2 class="qv-title">${p.title}</h2>
        <div class="qv-price">₹ ${p.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        <div class="qv-specs">
          <div class="qv-specs-row"><span>Material</span><strong>Solid Carbide</strong></div>
          <div class="qv-specs-row"><span>Hardness</span><strong>55 HRC / 60 HRC</strong></div>
          <div class="qv-specs-row"><span>Flutes</span><strong>4 Flutes</strong></div>
          <div class="qv-specs-row"><span>Coating</span><strong>AlTiN Bronze</strong></div>
          <div class="qv-specs-row"><span>Delivery</span><strong>COD Available | 3-5 Days</strong></div>
        </div>
        <div class="qv-actions">
          <button class="qv-add-btn" id="qv-add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('qv-add-to-cart')?.addEventListener('click', () => {
    addToCart(p.id);
    closeQuickView();
  });

  modal.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quickview-modal')?.classList.remove('active');
  document.getElementById('quickview-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="3">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ========================================
// PRICE DROP NOTIFICATION PROMPT
// ========================================
function initPriceDropPrompt() {
  const prompt = document.getElementById('price-drop-prompt');
  if (!prompt) return;

  // Show prompt after 1.2s delay as in original
  setTimeout(() => {
    prompt.classList.add('visible');
  }, 1200);

  function hidePrompt() {
    prompt.classList.remove('visible');
    setTimeout(() => {
      prompt.style.display = 'none';
    }, 350);
  }

  document.getElementById('prompt-dismiss-btn')?.addEventListener('click', hidePrompt);
  document.getElementById('prompt-close-btn')?.addEventListener('click', hidePrompt);
  document.getElementById('prompt-allow-btn')?.addEventListener('click', () => {
    hidePrompt();
    showToast('✓ Notifications enabled for price drops!');
  });

  // Auto hide after 6 seconds
  setTimeout(hidePrompt, 6500);
}

// ========================================
// CATEGORY SLIDER CONTROLS
// ========================================
function initCategorySlider() {
  const slider = document.getElementById('category-slider');
  const prevBtn = document.getElementById('cat-prev-btn');
  const nextBtn = document.getElementById('cat-next-btn');

  if (!slider) return;

  prevBtn?.addEventListener('click', () => {
    slider.scrollBy({ left: -360, behavior: 'smooth' });
  });

  nextBtn?.addEventListener('click', () => {
    slider.scrollBy({ left: 360, behavior: 'smooth' });
  });
}

// ========================================
// HEADER SCROLL BEHAVIOR
// ========================================
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }, { passive: true });
}

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
  const hamburger = document.getElementById('mobile-hamburger-btn');
  const overlay = document.getElementById('mobile-overlay');
  const menu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-close-btn');

  function openMenu() {
    menu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);
  overlay?.addEventListener('click', closeMenu);
}

// ========================================
// FILTER TOGGLES & CHECKBOXES
// ========================================
function initFilterToggles() {
  // Collapse / expand headers
  document.querySelectorAll('.filter-group__header').forEach(header => {
    header.addEventListener('click', () => {
      const group = header.closest('.filter-group');
      group.classList.toggle('collapsed');
    });
  });

  // Brand checkboxes
  document.querySelectorAll('#filter-brand .filter-option').forEach(option => {
    option.addEventListener('click', () => {
      const checkbox = option.querySelector('.filter-option__checkbox');
      const brand = option.dataset.brand;
      checkbox.classList.toggle('checked');

      if (checkbox.classList.contains('checked')) {
        currentFilter.brands.add(brand);
      } else {
        currentFilter.brands.delete(brand);
      }
      renderProducts();
    });
  });

  // Product type checkboxes
  document.querySelectorAll('#product-type-options .filter-option').forEach(option => {
    option.addEventListener('click', () => {
      const checkbox = option.querySelector('.filter-option__checkbox');
      const label = option.querySelector('.filter-option__label').textContent.trim();
      checkbox.classList.toggle('checked');

      if (checkbox.classList.contains('checked')) {
        currentFilter.types.add(label);
      } else {
        currentFilter.types.delete(label);
      }
      renderProducts();
    });
  });
}

// ========================================
// VIEW TOGGLE (GRID / LIST)
// ========================================
function initViewToggle() {
  const gridBtn = document.getElementById('view-grid-btn');
  const listBtn = document.getElementById('view-list-btn');
  const productGrid = document.getElementById('product-grid');

  gridBtn?.addEventListener('click', () => {
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
    productGrid.classList.remove('list-view');
  });

  listBtn?.addEventListener('click', () => {
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
    productGrid.classList.add('list-view');
  });
}

// ========================================
// SORT FUNCTIONALITY
// ========================================
function initSort() {
  const select = document.getElementById('sort-select');
  select?.addEventListener('change', (e) => {
    currentFilter.sortBy = e.target.value;
    renderProducts();
  });
}

// ========================================
// PAGINATION
// ========================================
function initPagination() {
  document.querySelectorAll('.pagination__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pagination__btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      window.scrollTo({ top: 380, behavior: 'smooth' });
      showToast(`Switched to page ${btn.textContent.trim()}`);
    });
  });
}

// ========================================
// PRICE RANGE SLIDER
// ========================================
function initPriceSlider() {
  const slider = document.getElementById('price-range-slider');
  const track = document.getElementById('price-track');
  const thumbMin = document.getElementById('price-thumb-min');
  const thumbMax = document.getElementById('price-thumb-max');
  const inputMin = document.getElementById('price-min');
  const inputMax = document.getElementById('price-max');

  if (!slider || !thumbMin || !thumbMax) return;

  const maxPriceVal = 41364;
  let minPercent = 0;
  let maxPercent = 100;

  function updateSlider() {
    track.style.left = `${minPercent}%`;
    track.style.width = `${maxPercent - minPercent}%`;
    thumbMin.style.left = `${minPercent}%`;
    thumbMax.style.left = `${maxPercent}%`;

    const minVal = Math.round((minPercent / 100) * maxPriceVal);
    const maxVal = Math.round((maxPercent / 100) * maxPriceVal);

    inputMin.value = `₹ ${minVal}`;
    inputMax.value = `₹ ${maxVal}`;

    currentFilter.minPrice = minVal;
    currentFilter.maxPrice = maxVal;
  }

  // Thumb drag handling
  let activeThumb = null;

  function handleDrag(e) {
    if (!activeThumb) return;
    const rect = slider.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));

    if (activeThumb === thumbMin) {
      minPercent = Math.min(percent, maxPercent - 5);
    } else {
      maxPercent = Math.max(percent, minPercent + 5);
    }
    updateSlider();
  }

  function endDrag() {
    if (activeThumb) {
      activeThumb = null;
      renderProducts();
    }
    document.removeEventListener('mousemove', handleDrag);
    document.removeEventListener('mouseup', endDrag);
    document.removeEventListener('touchmove', handleDrag);
    document.removeEventListener('touchend', endDrag);
  }

  [thumbMin, thumbMax].forEach(thumb => {
    thumb.addEventListener('mousedown', (e) => {
      e.preventDefault();
      activeThumb = thumb;
      document.addEventListener('mousemove', handleDrag);
      document.addEventListener('mouseup', endDrag);
    });

    thumb.addEventListener('touchstart', (e) => {
      e.preventDefault();
      activeThumb = thumb;
      document.addEventListener('touchmove', handleDrag, { passive: false });
      document.addEventListener('touchend', endDrag);
    });
  });
}

// ========================================
// SEARCH PLACEHOLDER ANIMATION
// ========================================
function initSearchAnimation() {
  const input = document.getElementById('search-input');
  if (!input) return;

  const placeholders = [
    'Search for CNC Tools, Carbide Cutters...',
    'Search for Carbide Endmill...',
    'Search for Branded CNC Tools...',
    'Search for Ballnose Cutters...',
    'Search for DLC Coated Tools...',
  ];

  let currentIndex = 0;
  setInterval(() => {
    if (document.activeElement === input) return;
    currentIndex = (currentIndex + 1) % placeholders.length;
    input.style.transition = 'opacity 0.25s';
    input.style.opacity = '0.4';
    setTimeout(() => {
      input.setAttribute('placeholder', placeholders[currentIndex]);
      input.style.opacity = '1';
    }, 250);
  }, 4000);

  // Live search filtering
  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      renderProducts();
      return;
    }
    const filtered = products.filter(p => p.title.toLowerCase().includes(query) || p.vendor.toLowerCase().includes(query));
    const grid = document.getElementById('product-grid');
    if (grid) {
      grid.innerHTML = filtered.map((p, i) => `
        <div class="product-card" id="product-${p.id}">
          <div class="product-card__image-wrap">
            <div class="product-card__image-frame">
              <div class="product-card__image">${generateProductSVG(p)}</div>
            </div>
            <button class="product-card__quickview-btn" data-id="${p.id}">Quick View</button>
          </div>
          <div class="product-card__info">
            <div class="product-card__vendor">${p.vendor}</div>
            <h3 class="product-card__title">${p.title}</h3>
            <div class="product-card__price-row">
              <span class="product-card__price">₹ ${p.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <button class="product-card__add-btn" data-id="${p.id}">Add to Cart</button>
            </div>
          </div>
        </div>
      `).join('');
      attachProductEvents();
    }
  });
}

// ========================================
// SHOW MORE BUTTON
// ========================================
function initShowMore() {
  const btn = document.getElementById('show-more-type');
  if (!btn) return;

  let expanded = false;
  const additionalTypes = [
    { name: 'Carbide Endmill 60 HRC', count: 25 },
    { name: 'Carbide Endmill 65 HRC', count: 18 },
    { name: 'DLC Coated Endmill', count: 12 },
    { name: 'Micro Endmill', count: 15 },
  ];

  btn.addEventListener('click', () => {
    const container = document.getElementById('product-type-options');

    if (!expanded) {
      additionalTypes.forEach(type => {
        const div = document.createElement('div');
        div.className = 'filter-option extra-type';
        div.innerHTML = `
          <div class="filter-option__left">
            <div class="filter-option__checkbox"></div>
            <span class="filter-option__label">${type.name}</span>
          </div>
          <span class="filter-option__count">(${type.count})</span>
        `;
        div.addEventListener('click', () => {
          div.querySelector('.filter-option__checkbox').classList.toggle('checked');
          const label = type.name;
          if (div.querySelector('.filter-option__checkbox').classList.contains('checked')) {
            currentFilter.types.add(label);
          } else {
            currentFilter.types.delete(label);
          }
          renderProducts();
        });
        container.insertBefore(div, btn);
      });
      btn.textContent = 'Show less';
      expanded = true;
    } else {
      container.querySelectorAll('.extra-type').forEach(el => el.remove());
      btn.textContent = 'Show more';
      expanded = false;
    }
  });
}

// ========================================
// NEWSLETTER FORM
// ========================================
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.footer__newsletter-input');
    if (input && input.value) {
      showToast('🎉 Thank you for subscribing!');
      input.value = '';
    }
  });
}

// ========================================
// INITIALIZE APPLICATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderProducts();
  initCategorySlider();
  initHeaderScroll();
  initMobileMenu();
  initFilterToggles();
  initViewToggle();
  initPagination();
  initSort();
  initPriceSlider();
  initSearchAnimation();
  initShowMore();
  initNewsletter();
  initPriceDropPrompt();

  // Cart Drawer triggers
  document.getElementById('cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('cart-drawer-close')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-drawer-overlay')?.addEventListener('click', closeCartDrawer);

  // Quick View close triggers
  document.getElementById('quickview-close')?.addEventListener('click', closeQuickView);
  document.getElementById('quickview-overlay')?.addEventListener('click', closeQuickView);

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeQuickView();
    }
  });
});
