export type FallbackIconName =
  | 'headphones'
  | 'watch'
  | 'speaker'
  | 'mouse'
  | 'keyboard'
  | 'ear'
  | 'zap'
  | 'home';

export interface ProductFinish {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  initials: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: 'Vektor Labs' | 'ChronoPulse' | 'Aura Acoustics';
  category: CategoryId;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  badge?: string;
  sku: string;
  seriesCode: string;
  image?: string;
  gallery?: string[];
  fallbackIcon: FallbackIconName;
  tagline: string;
  description: string;
  overviewParagraphs: string[];
  highlights: string[];
  finishes: ProductFinish[];
  specs: ProductSpec[];
  inTheBox: string[];
  reviews: ProductReview[];
}

export type CategoryId =
  | 'headphones'
  | 'smartwatches'
  | 'speakers'
  | 'gaming'
  | 'chargers'
  | 'computer'
  | 'smart-home';

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  shortLabel: string;
  count: number;
  image?: string;
  fallbackIcon: FallbackIconName;
  accentNote: string;
}

export const BRANDS = ['Vektor Labs', 'ChronoPulse', 'Aura Acoustics'] as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'headphones',
    label: 'Headphones & Earbuds',
    shortLabel: 'Audio',
    count: 3,
    image: '/images/hero_headphones_3d.jpg',
    fallbackIcon: 'headphones',
    accentNote: 'ANC & Spatial',
  },
  {
    id: 'smartwatches',
    label: 'Smartwatches',
    shortLabel: 'Wearables',
    count: 2,
    image: '/images/prod_smartwatch.jpg',
    fallbackIcon: 'watch',
    accentNote: 'Titanium Chassis',
  },
  {
    id: 'speakers',
    label: 'Speakers',
    shortLabel: 'Speakers',
    count: 2,
    image: '/images/prod_speaker.jpg',
    fallbackIcon: 'speaker',
    accentNote: '360° Acoustics',
  },
  {
    id: 'gaming',
    label: 'Gaming Accessories',
    shortLabel: 'Gaming',
    count: 1,
    image: '/images/prod_mouse.jpg',
    fallbackIcon: 'mouse',
    accentNote: '8K Polling',
  },
  {
    id: 'chargers',
    label: 'Chargers & Cables',
    shortLabel: 'Power',
    count: 1,
    image: '/images/prod_voltgan_hub.jpg',
    fallbackIcon: 'zap',
    accentNote: 'GaN 140W',
  },
  {
    id: 'computer',
    label: 'Computer Accessories',
    shortLabel: 'Desk',
    count: 2,
    image: '/images/prod_keyboard.jpg',
    fallbackIcon: 'keyboard',
    accentNote: 'Mechanical',
  },
  {
    id: 'smart-home',
    label: 'Smart Home Devices',
    shortLabel: 'Ambient',
    count: 1,
    image: '/images/prod_ambient_hub.jpg',
    fallbackIcon: 'home',
    accentNote: 'Thread + Matter',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-anc-pro',
    slug: 'vektor-studio-anc-pro',
    name: 'Vektor Studio ANC Pro',
    shortName: 'Studio ANC Pro',
    brand: 'Vektor Labs',
    category: 'headphones',
    categoryLabel: 'Headphones & Earbuds',
    price: 33500,
    originalPrice: 39900,
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    isBestSeller: true,
    badge: '-17%',
    sku: 'VK-HP-2026-PRO',
    seriesCode: 'SERIES 04 · AUDIO',
    image: '/images/hero_headphones_3d.jpg',
    gallery: [
      '/images/hero_headphones_3d.jpg',
      '/images/promo_setup_banner.jpg',
      '/images/prod_speaker.jpg',
    ],
    fallbackIcon: 'headphones',
    tagline: 'Dual-core adaptive noise cancellation with lossless spatial head tracking.',
    description:
      'Engineered with 45mm custom beryllium-coated drivers and anodized aluminum yokes, Vektor Studio ANC Pro delivers reference-grade clarity across 48 hours of continuous playback.',
    overviewParagraphs: [
      'Designed inside our San Francisco acoustic chamber, Vektor Studio ANC Pro balances deep studio sub-bass with airy high-frequency separation. Eight beamforming microphones sample ambient noise 48,000 times per second to erase cabin rumble and office chatter without ear pressure.',
      'Seamless multipoint switching lets you move instantly between your workstation, tablet, and phone over Bluetooth 5.4 or lossless USB-C wired audio. Plush protein-leather cushions and a balanced 258g clamping curve keep long mastering or travel sessions effortless.',
    ],
    highlights: [
      'Adaptive hybrid ANC reducing ambient noise up to 44dB',
      'Lossless 24-bit/96kHz playback via USB-C cable or aptX Adaptive',
      '48-hour battery with 10-minute rapid charge for 6 hours listening',
      '6-axis gyroscope spatial audio with dynamic head tracking',
    ],
    finishes: [
      { name: 'Arctic Mist', hex: '#DCEBFF' },
      { name: 'Obsidian Slate', hex: '#171827' },
      { name: 'Vektor Violet', hex: '#6538D4' },
    ],
    specs: [
      { label: 'Driver Architecture', value: '45mm Beryllium Dynamic' },
      { label: 'Frequency Response', value: '10Hz – 40,000Hz (Hi-Res)' },
      { label: 'Noise Cancellation', value: 'Hybrid Adaptive (-44dB)' },
      { label: 'Wireless Codec', value: 'BT 5.4 · LDAC · aptX Adaptive' },
      { label: 'Battery Life', value: '48 hrs (ANC On) / 62 hrs (Off)' },
      { label: 'Charging', value: 'USB-C PD (10 min = 6 hrs)' },
      { label: 'Weight', value: '258g (Anodized Alloy Frame)' },
      { label: 'Warranty', value: '2-Year Vektor Care' },
    ],
    inTheBox: [
      'Vektor Studio ANC Pro Headphones',
      'Molded Hard-Shell Travel Case',
      'Braided USB-C to USB-C Audio & Charge Cable (1.2m)',
      '3.5mm Gold-Plated Aux Cable',
      'Quick Start Acoustic Guide',
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Elena Vance',
        initials: 'EV',
        role: 'Mixing Engineer',
        rating: 5,
        date: 'March 14, 2026',
        comment:
          'The sub-bass control and zero-hiss transparency mode rival wired open-back cans twice the price. I wear them eight hours a day with zero fatigue.',
        verified: true,
      },
      {
        id: 'rev-2',
        author: 'Devon Brooks',
        initials: 'DB',
        role: 'Product Designer',
        rating: 5,
        date: 'February 28, 2026',
        comment:
          'Arctic Mist looks incredible in person. Multipoint switching between my MacBook and phone has not dropped once.',
        verified: true,
      },
      {
        id: 'rev-3',
        author: 'Priya Nair',
        initials: 'PN',
        role: 'Frequent Flyer',
        rating: 5,
        date: 'February 11, 2026',
        comment:
          'Flew Tokyo to SF on a single charge with ANC running the entire flight and still landed at 64% battery.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-chronopulse-s4',
    slug: 'chronopulse-titanium-s4',
    name: 'ChronoPulse Titanium S4',
    shortName: 'ChronoPulse S4',
    brand: 'ChronoPulse',
    category: 'smartwatches',
    categoryLabel: 'Smartwatches',
    price: 45500,
    originalPrice: 53900,
    rating: 4.8,
    reviewCount: 289,
    inStock: true,
    isBestSeller: true,
    badge: '-15%',
    sku: 'CP-WT-S4-TI',
    seriesCode: 'SERIES 04 · WEARABLE',
    image: '/images/prod_smartwatch.jpg',
    gallery: ['/images/prod_smartwatch.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'watch',
    tagline: 'Grade-5 brushed titanium wearable with sapphire LTPO glass and 10-day stamina.',
    description:
      'Built for relentless clarity from city streets to alpine trails, ChronoPulse Titanium S4 pairs dual-frequency L1+L5 GPS with continuous HRV and sleep architecture coaching.',
    overviewParagraphs: [
      'A 1.47-inch edge-to-edge sapphire crystal protects a 2,000-nit LTPO AMOLED display that remains razor sharp under direct midday glare while sipping minimal power at 1Hz always-on mode.',
      'The CNC-machined Grade-5 titanium chassis weighs just 38 grams without a strap, offering 10ATM water resistance, skin-temperature trend tracking, and contactless NFC transit payments.',
    ],
    highlights: [
      'Grade-5 brushed titanium bezel with flat sapphire crystal',
      'Dual-band L1+L5 GPS with offline topographic breadcrumb maps',
      'Up to 10 days battery life in smart mode (32 hours GPS)',
      'ECG, SpO2, skin temperature, and recovery readiness score',
    ],
    finishes: [
      { name: 'Raw Titanium', hex: '#CBD5E1' },
      { name: 'Deep Graphite', hex: '#1E2235' },
      { name: 'Violet Band', hex: '#6538D4' },
    ],
    specs: [
      { label: 'Case Material', value: 'Grade-5 Titanium (44mm)' },
      { label: 'Display', value: '1.47" Sapphire LTPO AMOLED · 2000 nits' },
      { label: 'Water Resistance', value: '10ATM / Swim & Free-Dive' },
      { label: 'Battery Life', value: 'Up to 10 Days Typical' },
      { label: 'Positioning', value: 'Dual-Band L1+L5 GNSS' },
      { label: 'Sensors', value: 'ECG · SpO2 · Temp · HRV' },
      { label: 'Weight', value: '38g (Case Only)' },
      { label: 'Compatibility', value: 'iOS 17+ & Android 12+' },
    ],
    inTheBox: [
      'ChronoPulse Titanium S4 Watch',
      'Fluoroelastomer Performance Strap',
      'Magnetic USB-C Fast Charge Puck',
      'Quick Setup Card',
    ],
    reviews: [
      {
        id: 'rev-c1',
        author: 'Marcus Chen',
        initials: 'MC',
        role: 'Trail Runner',
        rating: 5,
        date: 'March 9, 2026',
        comment:
          'GPS lock happens in seconds under heavy tree cover and I genuinely only charge this every other Sunday.',
        verified: true,
      },
      {
        id: 'rev-c2',
        author: 'Hannah Ortiz',
        initials: 'HO',
        role: 'Architect',
        rating: 5,
        date: 'February 20, 2026',
        comment:
          'Finally a serious sports watch that also looks refined beside a crisp shirt cuff at client meetings.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-aura-speaker',
    slug: 'aura-360-spatial-speaker',
    name: 'Aura 360 Spatial Speaker',
    shortName: 'Aura 360 Speaker',
    brand: 'Aura Acoustics',
    category: 'speakers',
    categoryLabel: 'Speakers',
    price: 19900,
    rating: 4.9,
    reviewCount: 198,
    inStock: true,
    isBestSeller: true,
    badge: 'POPULAR',
    sku: 'AA-SP-360-WH',
    seriesCode: 'SERIES 03 · ACOUSTICS',
    image: '/images/prod_speaker.jpg',
    gallery: ['/images/prod_speaker.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'speaker',
    tagline: 'Omnidirectional room-filling sound wrapped in woven acoustic fabric.',
    description:
      'Engineered with dual passive radiators and a 360° upward-firing acoustic diffuser, Aura 360 calibrates automatically to your desk, shelf, or living room.',
    overviewParagraphs: [
      'A custom 3.5-inch long-throw woofer collaborates with three perimeter tweeters to project consistent tonal balance in every direction—no sweet spot required.',
      'Pair two Aura 360 units wirelessly for dedicated stereo imaging, or stream uncompressed audio over Wi-Fi AirPlay 2 and Bluetooth 5.3 with a subtle violet ambient ring.',
    ],
    highlights: [
      'Real-time room acoustics calibration via built-in mic',
      'Dual opposing passive radiators for deep distortion-free bass',
      '18-hour rechargeable playback or continuous USB-C desk power',
      'IPX5 splash-resistant woven acoustic grille',
    ],
    finishes: [
      { name: 'Glacier White', hex: '#F1F5F9' },
      { name: 'Ice Slate', hex: '#BBD7FF' },
      { name: 'Midnight Ink', hex: '#171827' },
    ],
    specs: [
      { label: 'Acoustic Output', value: '42W Peak Class-D' },
      { label: 'Driver Array', value: '1× 3.5" Woofer + 3× Tweeters' },
      { label: 'Frequency Range', value: '45Hz – 22,000Hz' },
      { label: 'Connectivity', value: 'Wi-Fi · AirPlay 2 · BT 5.3' },
      { label: 'Battery Life', value: '18 hrs Portable' },
      { label: 'Protection', value: 'IPX5 Splash Resistant' },
      { label: 'Dimensions', value: '112 × 112 × 184 mm' },
      { label: 'Weight', value: '1.14 kg' },
    ],
    inTheBox: [
      'Aura 360 Spatial Speaker',
      'Braided USB-C Power Cable (1.5m)',
      '30W GaN Wall Adapter',
      'Acoustic Placement Guide',
    ],
    reviews: [
      {
        id: 'rev-a1',
        author: 'Sora Takahashi',
        initials: 'ST',
        role: 'Interior Stylist',
        rating: 5,
        date: 'March 12, 2026',
        comment:
          'Blends right into my studio shelf and fills the whole open-plan apartment with warm, balanced clarity.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-hyperglide-mouse',
    slug: 'hyperglide-pro-8k-mouse',
    name: 'HyperGlide Pro 8K Mouse',
    shortName: 'HyperGlide 8K',
    brand: 'Vektor Labs',
    category: 'gaming',
    categoryLabel: 'Gaming Accessories',
    price: 10500,
    originalPrice: 13500,
    rating: 4.9,
    reviewCount: 342,
    inStock: true,
    isBestSeller: true,
    badge: '-20%',
    sku: 'VK-GM-8K-ICE',
    seriesCode: 'SERIES 04 · ESPORTS',
    image: '/images/prod_mouse.jpg',
    gallery: ['/images/prod_mouse.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'mouse',
    tagline: '49-gram magnesium-skeleton precision mouse with native 8,000Hz wireless polling.',
    description:
      'Built for split-second tracking and effortless desktop navigation, HyperGlide Pro 8K pairs a 30,000 DPI optical sensor with crisp optical micro-switches.',
    overviewParagraphs: [
      'Every millimeter of the symmetrical shell is pared back to 49 grams without honeycomb cutouts, keeping dust out and palm feel silky smooth.',
      'The included 8K low-profile dongle delivers 0.125ms wireless response with up to 90 hours of stamina at 1,000Hz or 28 hours in full competitive 8,000Hz mode.',
    ],
    highlights: [
      'True native 8,000Hz wireless polling (0.125ms latency)',
      'Ultra-light 49g solid-shell magnesium composite build',
      'Optical switches rated for 90 million crisp clicks',
      '100% virgin PTFE rounded glide skates pre-installed',
    ],
    finishes: [
      { name: 'Cloud White', hex: '#F8FAFC' },
      { name: 'Ultraviolet Trim', hex: '#6538D4' },
      { name: 'Stealth Carbon', hex: '#171827' },
    ],
    specs: [
      { label: 'Sensor', value: 'Vektor Focus 30K Optical' },
      { label: 'Max DPI', value: '30,000 DPI (750 IPS)' },
      { label: 'Polling Rate', value: '125 – 8,000 Hz Wireless' },
      { label: 'Switches', value: 'Optical (90M Clicks)' },
      { label: 'Battery Life', value: '90 hrs @ 1K / 28 hrs @ 8K' },
      { label: 'Weight', value: '49g ± 1g' },
      { label: 'Connection', value: '2.4GHz HyperLink · USB-C' },
      { label: 'Skates', value: 'Virgin Grade PTFE' },
    ],
    inTheBox: [
      'HyperGlide Pro 8K Mouse',
      '8,000Hz Desktop Receiver Dongle',
      'Super-Flex Paracord USB-C Cable',
      'Replacement PTFE Skate Set',
    ],
    reviews: [
      {
        id: 'rev-h1',
        author: 'Leo Alvarez',
        initials: 'LA',
        role: 'Motion Designer',
        rating: 5,
        date: 'March 5, 2026',
        comment:
          'Feels practically weightless in the hand. Bought it for late-night matches and ended up replacing my ergonomic work mouse too.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-airbuds-pro3',
    slug: 'vektor-airbuds-pro-3',
    name: 'Vektor AirBuds Pro 3',
    shortName: 'AirBuds Pro 3',
    brand: 'Vektor Labs',
    category: 'headphones',
    categoryLabel: 'Headphones & Earbuds',
    price: 22900,
    rating: 4.8,
    reviewCount: 224,
    inStock: true,
    isNewArrival: true,
    badge: 'NEW',
    sku: 'VK-EB-PRO3',
    seriesCode: 'SERIES 05 · IN-EAR',
    image: '/images/prod_airbuds_pro3.jpg',
    gallery: [
      '/images/prod_airbuds_pro3.jpg',
      '/images/promo_setup_banner.jpg',
      '/images/hero_headphones_3d.jpg',
    ],
    fallbackIcon: 'ear',
    tagline: 'Featherlight spatial earbuds with adaptive ear-canal EQ and pocket Qi2 case.',
    description:
      'Dual planar-dynamic hybrid drivers tucked inside an IP55 ergonomic shell deliver expansive soundstage clarity anywhere you commute.',
    overviewParagraphs: [
      'AirBuds Pro 3 scan your ear geometry in real time to optimize both active cancellation and tonal balance every time you put them on.',
      'The matte pocket case supports MagSafe/Qi2 magnetic charging and delivers 36 total hours of combined listening with crystal-clear voice isolation on wind-swept streets.',
    ],
    highlights: [
      'Dual-driver hybrid acoustic engine for crisp highs and punchy lows',
      'Real-time ear-canal ANC calibration with voice-aware transparency',
      '36 hours total playback with Qi2 magnetic wireless case',
      'IP55 sweat and rain resistance for daily workouts',
    ],
    finishes: [
      { name: 'Porcelain Ice', hex: '#EAF3FF' },
      { name: 'Obsidian', hex: '#171827' },
    ],
    specs: [
      { label: 'Driver', value: '11mm Dynamic + Micro-Planar' },
      { label: 'ANC Depth', value: 'Up to 42dB Adaptive' },
      { label: 'Playtime', value: '8 hrs Buds / 36 hrs w/ Case' },
      { label: 'Water Rating', value: 'IP55 (Earbuds)' },
      { label: 'Bluetooth', value: 'BT 5.4 Multipoint' },
      { label: 'Weight', value: '4.6g per earbud' },
    ],
    inTheBox: [
      'Vektor AirBuds Pro 3',
      'Qi2 Wireless Charging Case',
      '4 Sizes Silicone Ear Tips (XS–L)',
      'Short USB-C Charge Cable',
    ],
    reviews: [
      {
        id: 'rev-ab1',
        author: 'Nadia Kim',
        initials: 'NK',
        role: 'Podcast Producer',
        rating: 5,
        date: 'March 18, 2026',
        comment:
          'Call isolation on busy city sidewalks genuinely surprises everyone on the other end.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-tactile75',
    slug: 'tactile75-wireless-deck',
    name: 'Tactile75 Wireless Deck',
    shortName: 'Tactile75 Deck',
    brand: 'Vektor Labs',
    category: 'computer',
    categoryLabel: 'Computer Accessories',
    price: 25500,
    rating: 4.9,
    reviewCount: 276,
    inStock: true,
    isNewArrival: true,
    badge: 'NEW',
    sku: 'VK-KB-75-ALU',
    seriesCode: 'SERIES 05 · INPUT',
    image: '/images/prod_keyboard.jpg',
    gallery: ['/images/prod_keyboard.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'keyboard',
    tagline: 'CNC aluminum 75% gasket-mount keyboard with violet rotary encoder and tri-mode wireless.',
    description:
      'Acoustic-dampened layers, factory-lubed tactile switches, and double-shot PBT keycaps come together in a compact desk centerpiece built to type on for decades.',
    overviewParagraphs: [
      'Precision-milled from a solid billet of 6063 aluminum and mounted on Poron silicone gaskets, Tactile75 delivers a muted, creamy acoustic profile right out of the box.',
      'Connect up to five devices via 2.4GHz low-latency dongle, Bluetooth 5.3, or braided USB-C, and remap macros instantly without installing bloated background software.',
    ],
    highlights: [
      'Full CNC-machined 6063 aluminum frame with gasket mount',
      'Hot-swappable 5-pin PCB with pre-lubed Vektor Tactile switches',
      'Tri-mode connectivity: 2.4GHz, Bluetooth 5.3, USB-C wired',
      'CNC violet anodized volume & scrubbing knob',
    ],
    finishes: [
      { name: 'Snow + Violet', hex: '#EFE9FF' },
      { name: 'Slate + Lavender', hex: '#4B5563' },
    ],
    specs: [
      { label: 'Layout', value: '75% Compact (81 Keys + Knob)' },
      { label: 'Case', value: 'CNC 6063 Anodized Aluminum' },
      { label: 'Keycaps', value: 'Double-Shot PBT Cherry Profile' },
      { label: 'Switches', value: 'Hot-Swap Vektor Creamy Tactile' },
      { label: 'Battery', value: '4,000mAh (Up to 210 hrs)' },
      { label: 'Weight', value: '1.68 kg' },
    ],
    inTheBox: [
      'Tactile75 Wireless Deck',
      'Coiled USB-C Aviator Cable',
      'Dual Switch & Keycap Puller',
      '3× Extra Switches & Mac/Win Modifiers',
    ],
    reviews: [
      {
        id: 'rev-t1',
        author: 'Owen Patel',
        initials: 'OP',
        role: 'Staff Engineer',
        rating: 5,
        date: 'March 16, 2026',
        comment:
          'Sounds and feels like a custom 60,000 DA group-buy board. The violet knob has zero wobble.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-voltgan',
    slug: 'voltgan-140w-hub',
    name: 'VoltGaN 140W Hub',
    shortName: 'VoltGaN 140W',
    brand: 'Vektor Labs',
    category: 'chargers',
    categoryLabel: 'Chargers & Cables',
    price: 11900,
    rating: 4.8,
    reviewCount: 164,
    inStock: true,
    isNewArrival: true,
    badge: 'NEW',
    sku: 'VK-PW-140G',
    seriesCode: 'SERIES 04 · POWER',
    image: '/images/prod_voltgan_hub.jpg',
    gallery: [
      '/images/prod_voltgan_hub.jpg',
      '/images/promo_setup_banner.jpg',
    ],
    fallbackIcon: 'zap',
    tagline: 'Pocket-sized 4-port GaN III desktop power station with live wattage allocation.',
    description:
      'Power a 16-inch workstation, tablet, smartphone, and headphones simultaneously from one cool-running gallium nitride block.',
    overviewParagraphs: [
      'Next-generation GaN III semiconductors slash waste heat by 35%, enabling a footprint 42% smaller than legacy brick chargers while maintaining continuous PD 3.1 140W output on the primary USB-C port.',
      'Intelligent load balancing redistributes power automatically when a new device plugs in—without cutting off your active laptop session.',
    ],
    highlights: [
      'PD 3.1 140W single-port output charges a 16" laptop to 50% in 28 min',
      '3× USB-C + 1× USB-A smart distribution ports',
      'Active ThermalShield™ monitors temperature 1,000 times/second',
      'Foldable US plug with interchangeable EU/UK travel clips',
    ],
    finishes: [
      { name: 'Arctic White', hex: '#F1F5F9' },
      { name: 'Matte Graphite', hex: '#171827' },
    ],
    specs: [
      { label: 'Total Output', value: '140W Max (USB PD 3.1)' },
      { label: 'Ports', value: '3× USB-C · 1× USB-A' },
      { label: 'Technology', value: 'GaN III + Active ThermalShield' },
      { label: 'Dimensions', value: '74 × 66 × 31 mm' },
      { label: 'Weight', value: '248g' },
      { label: 'Warranty', value: '2-Year Replacement' },
    ],
    inTheBox: [
      'VoltGaN 140W Hub',
      '100W/240W Braided E-Marker USB-C Cable (2m)',
      'Travel Mesh Pouch',
    ],
    reviews: [
      {
        id: 'rev-v1',
        author: 'Rachel Lin',
        initials: 'RL',
        role: 'Creative Director',
        rating: 5,
        date: 'March 4, 2026',
        comment:
          'Replaced three bulky bricks in my carry-on immediately. Runs noticeably cooler than my previous 100W unit.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-ambient-hub',
    slug: 'vektor-ambient-hub',
    name: 'Vektor Ambient Hub',
    shortName: 'Ambient Hub',
    brand: 'Aura Acoustics',
    category: 'smart-home',
    categoryLabel: 'Smart Home Devices',
    price: 17500,
    rating: 4.7,
    reviewCount: 118,
    inStock: true,
    isNewArrival: true,
    badge: 'NEW',
    sku: 'AA-SH-HUB1',
    seriesCode: 'SERIES 05 · AMBIENT',
    image: '/images/prod_ambient_hub.jpg',
    gallery: [
      '/images/prod_ambient_hub.jpg',
      '/images/promo_setup_banner.jpg',
    ],
    fallbackIcon: 'home',
    tagline: 'Unified Matter & Thread desk controller with circadian bias lighting and air-quality sensing.',
    description:
      'Automate studio lighting, climate, and focus scenes from a single tactile dial that reads room CO₂, temperature, and ambient brightness.',
    overviewParagraphs: [
      'Built on open Thread and Matter protocols, Vektor Ambient Hub bridges every lamp, blind, and smart plug in your workspace locally—zero cloud lag and rock-solid privacy.',
      'Its soft rear halo gently shifts from cool morning daylight to warm evening amber, reducing eye strain during extended creative sprints.',
    ],
    highlights: [
      'Native Matter over Thread border router for instant local control',
      'High-precision CO₂, humidity, lux, and temperature sensors',
      'Adaptive circadian desk halo glow in 16 million muted tones',
      'Tactile aluminum dial for dimming, focus timers, and scenes',
    ],
    finishes: [
      { name: 'Mist White', hex: '#EAF3FF' },
      { name: 'Obsidian', hex: '#171827' },
    ],
    specs: [
      { label: 'Protocols', value: 'Matter · Thread · Wi-Fi 6' },
      { label: 'Sensors', value: 'CO₂ · Temp · Humidity · Lux' },
      { label: 'Lighting', value: '95+ CRI Adaptive Halo' },
      { label: 'Power', value: 'USB-C (5V/3A)' },
      { label: 'Diameter', value: '108 mm' },
    ],
    inTheBox: [
      'Vektor Ambient Hub',
      'Braided USB-C Cable (1.8m)',
      'Low-Profile Power Plug',
      'Matter Setup Card',
    ],
    reviews: [
      {
        id: 'rev-am1',
        author: 'Julian Park',
        initials: 'JP',
        role: 'Sound Designer',
        rating: 5,
        date: 'March 1, 2026',
        comment:
          'Love the CO₂ alert nudging me to crack a window before afternoon fatigue hits.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-ref-studio',
    slug: 'vektor-reference-studio',
    name: 'Vektor Reference Studio',
    shortName: 'Reference Studio',
    brand: 'Vektor Labs',
    category: 'headphones',
    categoryLabel: 'Headphones & Earbuds',
    price: 37500,
    originalPrice: 42900,
    rating: 4.9,
    reviewCount: 152,
    inStock: true,
    badge: '-12%',
    sku: 'VK-HP-REF-26',
    seriesCode: 'SERIES 05 · MASTERING',
    image: '/images/prod_ref_studio.jpg',
    gallery: ['/images/prod_ref_studio.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'headphones',
    tagline: 'Flat-response wireless monitoring headphones tuned for audio engineers.',
    description:
      'Ultra-low latency uncompressed 2.4GHz transmitter meets precision-matched 50mm biocellulose drivers for honest mix translation without a cable tether.',
    overviewParagraphs: [
      'Calibrated individually within ±1.2dB at our San Francisco lab, Vektor Reference Studio ships with its unique acoustic frequency plot card.',
      'Flip a dedicated hardware toggle to switch between transparent studio reference mode and relaxed listening curves.',
    ],
    highlights: [
      'Individually matched 50mm biocellulose drivers (±1.2dB)',
      '4.2ms ultra-low latency lossless wireless studio transmitter',
      'Dual-mode hardware switch: Flat Mastering / Hi-Fi',
      'Replaceable velour and protein-leather earpads included',
    ],
    finishes: [
      { name: 'Studio Silver', hex: '#DCEBFF' },
      { name: 'Graphite', hex: '#171827' },
    ],
    specs: [
      { label: 'Driver', value: '50mm Biocellulose' },
      { label: 'Latency', value: '4.2ms (Studio Link)' },
      { label: 'Frequency', value: '5Hz – 42,000Hz' },
      { label: 'Battery', value: '42 hrs Continuous' },
      { label: 'Weight', value: '272g' },
    ],
    inTheBox: [
      'Vektor Reference Studio Headphones',
      'USB-C Lossless Studio Transmitter',
      'Extra Velour Earpad Pair',
      'Balanced 4.4mm & 3.5mm Cables',
    ],
    reviews: [
      {
        id: 'rev-rf1',
        author: 'Tomasz Kowalski',
        initials: 'TK',
        role: 'Mastering Engineer',
        rating: 5,
        date: 'February 19, 2026',
        comment:
          'Being able to step back from the desk to check stereo imaging with zero latency is a game changer.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-chronopulse-lite',
    slug: 'chronopulse-sport-lite',
    name: 'ChronoPulse Sport Lite',
    shortName: 'ChronoPulse Lite',
    brand: 'ChronoPulse',
    category: 'smartwatches',
    categoryLabel: 'Smartwatches',
    price: 29500,
    originalPrice: 33500,
    rating: 4.7,
    reviewCount: 143,
    inStock: true,
    badge: '-12%',
    sku: 'CP-WT-LITE-41',
    seriesCode: 'SERIES 03 · SPORT',
    image: '/images/prod_sport_lite.jpg',
    gallery: ['/images/prod_sport_lite.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'watch',
    tagline: 'Slim 41mm aluminum smartwatch with effortless sleep & pace metrics.',
    description:
      'All the core wellness sensors and crisp AMOLED clarity of the Titanium S4 inside a featherweight matte aluminum case tailored for smaller wrists.',
    overviewParagraphs: [
      'At just 27 grams, ChronoPulse Sport Lite disappears during sleep tracking and marathon intervals alike.',
      'Fast magnetic top-ups grant two full days of tracking from a 15-minute morning shower charge.',
    ],
    highlights: [
      'Slim 41mm recycled matte aluminum body (27g)',
      '7-day everyday battery life with quick charge',
      'Built-in GPS and 100+ calibrated workout profiles',
      '5ATM swim-proof durability',
    ],
    finishes: [
      { name: 'Mist Aluminum', hex: '#DCEBFF' },
      { name: 'Lavender', hex: '#CEBDFF' },
    ],
    specs: [
      { label: 'Case Size', value: '41mm Recycled Aluminum' },
      { label: 'Display', value: '1.32" AMOLED · 1400 nits' },
      { label: 'Battery', value: 'Up to 7 Days' },
      { label: 'Water Rating', value: '5ATM' },
      { label: 'Weight', value: '27g' },
    ],
    inTheBox: [
      'ChronoPulse Sport Lite',
      'Soft-Touch Sport Band',
      'Magnetic USB-C Charger',
    ],
    reviews: [
      {
        id: 'rev-cl1',
        author: 'Maya Ross',
        initials: 'MR',
        role: 'Physiotherapist',
        rating: 5,
        date: 'February 8, 2026',
        comment:
          'Accurate heart-rate intervals and super comfortable to wear overnight.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-aura-mini',
    slug: 'aura-mini-desk-speaker',
    name: 'Aura Mini Desk Speaker',
    shortName: 'Aura Mini',
    brand: 'Aura Acoustics',
    category: 'speakers',
    categoryLabel: 'Speakers',
    price: 13500,
    rating: 4.8,
    reviewCount: 185,
    inStock: true,
    sku: 'AA-SP-MINI',
    seriesCode: 'SERIES 03 · COMPACT',
    image: '/images/prod_aura_mini.jpg',
    gallery: ['/images/prod_aura_mini.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'speaker',
    tagline: 'Compact near-field speaker designed specifically for clear laptop and desk audio.',
    description:
      'Sized to sit comfortably beside a studio display, Aura Mini brings articulate vocal clarity and surprising warmth to desks, bookshelves, and weekend cabins.',
    overviewParagraphs: [
      'A gentle 12-degree acoustic tilt directs sound straight toward ear level on standard desk heights.',
      'Connect cleanly with one USB-C audio cable or wirelessly via Bluetooth 5.3 multipoint.',
    ],
    highlights: [
      '12° upward acoustic tilt tuned for near-field listening',
      '14-hour portable battery with USB-C digital audio input',
      'Instant stereo pairing with a second Aura Mini',
      'Minimal matte woven grille matches Vektor desk hardware',
    ],
    finishes: [
      { name: 'Chalk Blue', hex: '#EAF3FF' },
      { name: 'Slate', hex: '#171827' },
    ],
    specs: [
      { label: 'Power Output', value: '20W Class-D' },
      { label: 'Frequency', value: '60Hz – 20,000Hz' },
      { label: 'Battery', value: '14 hrs Portable' },
      { label: 'Inputs', value: 'USB-C Digital · BT 5.3' },
      { label: 'Weight', value: '520g' },
    ],
    inTheBox: ['Aura Mini Desk Speaker', 'USB-C Audio/Charge Cable'],
    reviews: [
      {
        id: 'rev-am2',
        author: 'Chris Novak',
        initials: 'CN',
        role: 'Video Editor',
        rating: 5,
        date: 'February 24, 2026',
        comment:
          'Punchy vocals and zero desk clutter. Two paired together beat every soundbar I tried.',
        verified: true,
      },
    ],
  },
  {
    id: 'prod-tactile60',
    slug: 'tactile60-travel-deck',
    name: 'Tactile60 Travel Deck',
    shortName: 'Tactile60 Deck',
    brand: 'Vektor Labs',
    category: 'computer',
    categoryLabel: 'Computer Accessories',
    price: 18900,
    originalPrice: 21500,
    rating: 4.8,
    reviewCount: 97,
    inStock: false,
    badge: '-13%',
    sku: 'VK-KB-60-TRV',
    seriesCode: 'SERIES 04 · PORTABLE',
    image: '/images/prod_tactile60_deck.jpg',
    gallery: ['/images/prod_tactile60_deck.jpg', '/images/promo_setup_banner.jpg'],
    fallbackIcon: 'keyboard',
    tagline: 'Ultra-portable 60% low-profile mechanical board with magnetic hardshell cover.',
    description:
      'Engineered to slide effortlessly alongside a tablet in any commuter sleeve while keeping genuine tactile travel and whisper-quiet stabilizers.',
    overviewParagraphs: [
      'A featherweight 540g anodized plate houses custom low-profile optical switches tuned to sound refined even in quiet cafés or open-plan studios.',
      'Currently restocking — reserve via wishlist to receive an instant alert when Batch 09 ships.',
    ],
    highlights: [
      'Ultra-slim 14.8mm profile with magnetic protective travel sleeve',
      'Whisper-quiet low-profile tactile switches',
      'Multi-host Bluetooth 5.3 switching across 3 devices',
      'USB-C fast charge delivering 180 hours standby',
    ],
    finishes: [
      { name: 'Frost White', hex: '#F1F5F9' },
      { name: 'Deep Navy', hex: '#1E293B' },
    ],
    specs: [
      { label: 'Layout', value: '60% Compact (61 Keys)' },
      { label: 'Profile', value: '14.8mm Low-Profile' },
      { label: 'Battery', value: '2,800mAh (~180 hrs)' },
      { label: 'Weight', value: '540g' },
      { label: 'Connectivity', value: 'BT 5.3 · USB-C' },
    ],
    inTheBox: ['Tactile60 Travel Deck', 'Magnetic Sleeve Cover', 'USB-C Cable'],
    reviews: [
      {
        id: 'rev-t60',
        author: 'Aiden Scott',
        initials: 'AS',
        role: 'Technical Writer',
        rating: 5,
        date: 'January 30, 2026',
        comment:
          'Makes working from flights and coffee shops feel like typing at home.',
        verified: true,
      },
    ],
  },
];

export interface GameGadget {
  id: string;
  label: string;
  shortCode: string;
  image?: string;
  fallbackIcon: FallbackIconName;
}

export const GAME_GADGETS: GameGadget[] = [
  {
    id: 'g-headphones',
    label: 'ANC Pro',
    shortCode: 'VK-01',
    image: '/images/hero_headphones_3d.jpg',
    fallbackIcon: 'headphones',
  },
  {
    id: 'g-watch',
    label: 'Chrono S4',
    shortCode: 'CP-02',
    image: '/images/prod_smartwatch.jpg',
    fallbackIcon: 'watch',
  },
  {
    id: 'g-mouse',
    label: 'Glide 8K',
    shortCode: 'VK-03',
    image: '/images/prod_mouse.jpg',
    fallbackIcon: 'mouse',
  },
  {
    id: 'g-speaker',
    label: 'Aura 360',
    shortCode: 'AA-04',
    image: '/images/prod_speaker.jpg',
    fallbackIcon: 'speaker',
  },
  {
    id: 'g-keyboard',
    label: 'Tactile75',
    shortCode: 'VK-05',
    image: '/images/prod_keyboard.jpg',
    fallbackIcon: 'keyboard',
  },
  {
    id: 'g-earbuds',
    label: 'AirBuds 3',
    shortCode: 'VK-06',
    image: '/images/prod_airbuds_pro3.jpg',
    fallbackIcon: 'ear',
  },
  {
    id: 'g-charger',
    label: 'VoltGaN',
    shortCode: 'VK-07',
    image: '/images/prod_voltgan_hub.jpg',
    fallbackIcon: 'zap',
  },
  {
    id: 'g-hub',
    label: 'Ambient',
    shortCode: 'AA-08',
    image: '/images/prod_ambient_hub.jpg',
    fallbackIcon: 'home',
  },
];

export function formatCurrency(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} DA`;
}

export function formatCurrencyExact(amount: number): string {
  return formatCurrency(amount);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
