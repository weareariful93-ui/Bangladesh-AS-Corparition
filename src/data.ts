import { Product, TrustIndicator, Certificate, Testimonial, FAQItem } from './types';

export const EXPORT_PRODUCTS: Product[] = [
  {
    id: 'potato',
    name: 'Premium Export Potatoes',
    scientificName: 'Solanum tuberosum',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=600&auto=format&fit=crop',
    description: 'High dry matter content potatoes. Popular varieties include Diamant, Cardinal, and Granola. Handpicked and free from physical blemishes or dust.',
    moq: '14 Metric Tons (1x20 Ft reefer container)',
    packaging: '10kg / 20kg / 25kg red or yellow Mesh PP bags or custom cartons.',
    capacity: '2,500 Metric Tons / Season',
    origin: 'Bogura & Munshiganj, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Size: 45mm - 65mm & above',
      'Dry Matter Content: Min 18%',
      'Skin: Clean, bright, and free from scab or green patches',
      'Customs Code: 0701.90'
    ]
  },
  {
    id: 'onion',
    name: 'High-Quality Red Onions',
    scientificName: 'Allium cepa',
    image: 'https://images.unsplash.com/photo-1508747703725-7197771375a0?q=80&w=600&auto=format&fit=crop',
    description: 'Highly aromatic and pungent red onions sourced from Pabna and Faridpur hubs. Known for superb shelf-life and crisp texture.',
    moq: '14 Metric Tons (1x20 Ft reefer container)',
    packaging: '20kg / 25kg Leno mesh bags.',
    capacity: '1,000 Metric Tons / Season',
    origin: 'Pabna & Faridpur, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Size: 40mm - 60mm & above',
      'Variety: Desi Red / High Yielding Pungent',
      'Moisture: Fully cured skin, well-dried root',
      'Purity: 99% free of foreign matter'
    ]
  },
  {
    id: 'pointed-gourd',
    name: 'Fresh Pointed Gourd (Potal)',
    scientificName: 'Trichosanthes dioica',
    image: 'https://images.unsplash.com/photo-1628556209706-f7614d6438ca?q=80&w=600&auto=format&fit=crop',
    description: 'Prized vegetable for South Asian and Middle Eastern diaspora. Harvested at an immature tender stage to assure perfect green seeds and soft skin.',
    moq: '2 Metric Tons (Air Freight)',
    packaging: '5kg / 10kg corrugated ventilation boxes.',
    capacity: '150 Metric Tons / Month',
    origin: 'Jessore & Rajshahi, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Length: 6cm - 10cm',
      'Color: Crisp light-green with subtle white stripes',
      'Temperature limits: 8°C - 10°C during transport',
      'Standard: Chemical-free, GAP certified'
    ]
  },
  {
    id: 'bitter-gourd',
    name: 'Fresh Bitter Gourd (Karela)',
    scientificName: 'Momordica charantia',
    image: 'https://images.unsplash.com/photo-1583226233516-72aa46187b61?q=80&w=600&auto=format&fit=crop',
    description: 'Rich in nutritional values. We export dark green, long, spiky varieties harvested daily and pre-cooled to extend export crispness.',
    moq: '2 Metric Tons (Air Freight / LCL Reefer)',
    packaging: '6kg ventilation carton packaging.',
    capacity: '200 Metric Tons / Month',
    origin: 'Narsingdi & Jashore, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Length: 12cm - 18cm',
      'Girth: Balanced, firm spikes',
      'Pre-cooling: Done within 3 hours of harvest',
      'Pesticide Residue: Zero / FDA MRL complaint'
    ]
  },
  {
    id: 'green-chilli',
    name: 'Fiery Fresh Green Chilli',
    scientificName: 'Capsicum frutescens',
    image: 'https://images.unsplash.com/photo-1588252399623-7a916327b9c9?q=80&w=600&auto=format&fit=crop',
    description: 'Extremely popular pungent green chillies with visual uniformity. Carefully sorted, stalk-attached, and protected against weight loss.',
    moq: '1 Metric Ton (Air Cargo)',
    packaging: '4kg / 5kg standard export carton boxes with proper air holes.',
    capacity: '80 Metric Tons / Month',
    origin: 'Bogura & Jamalpur, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Length: 5cm - 8cm',
      'Color: Vibrant deep green without yellowing',
      'Stalk: Attached, fresh green',
      'Pungency: High Scoville rating'
    ]
  },
  {
    id: 'eggplant',
    name: 'Organic Fresh Eggplant (Brinjal)',
    scientificName: 'Solanum melongena',
    image: 'https://images.unsplash.com/photo-1590371971477-9d7a2fa71158?q=80&w=600&auto=format&fit=crop',
    description: 'Long and round dark violet varieties. Free from seed hardness and insects. Sourced directly from contract farmers with strict GAP controls.',
    moq: '2 Metric Tons (Air Freight)',
    packaging: '7kg sturdy export cartons with foam separators.',
    capacity: '120 Metric Tons / Month',
    origin: 'Comilla & Jashore, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Shape: Long, uniform / Round glossy violet',
      'Skin: Lustrous surface, non-wrinkled',
      'Purity: 100% insect-hole-free verified',
      'Peduncle: Left intact'
    ]
  },
  {
    id: 'okra',
    name: 'Selected Fresh Okra (Lady\'s Finger)',
    scientificName: 'Abelmoschus esculentus',
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop',
    description: 'Premium soft tender okra pods. Checked for effortless snapping at fingertips. Packed carefully to avoid friction bruising and blackening.',
    moq: '1.5 Metric Tons (Air Cargo)',
    packaging: '5kg corrugated packing boxes with food-grade paper liners.',
    capacity: '100 Metric Tons / Month',
    origin: 'Narsingdi & Cumilla, Bangladesh',
    category: 'Vegetables',
    specifications: [
      'Length: 8cm - 12cm',
      'Fibrousness: Tender, non-woody texture',
      'Moisture control: Sourced during pre-dawn hours',
      'Temperature: 9°C holding temperature'
    ]
  },
  {
    id: 'fresh-mango',
    name: 'Premium Bangladesh Mangos (Himsagar/Haribhanga)',
    scientificName: 'Mangifera indica',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=600&auto=format&fit=crop',
    description: 'Internationally acclaimed naturally-sweet mangoes. Leading export varieties are Himsagar, Gopalbhog, Amrapali, and Haribhanga. Directly from Rajshahi orchards.',
    moq: '3 Metric Tons (Air Freight / Controlled Atmosphere Container)',
    packaging: '5kg single-layer boxes with custom soft-mold trays.',
    capacity: '300 Metric Tons / Season (May to July)',
    origin: 'Rajshahi & Chapainawabganj, Bangladesh',
    category: 'Fruits',
    specifications: [
      'Brix Scale Value: 18% - 22% (High Sweetness)',
      'Ripening: Natural, strictly carbide-free',
      'Certification: Hot Water Treated (HWT) certified',
      'Weight: 250g - 350g per unit'
    ]
  },
  {
    id: 'seasonal-vegetables',
    name: 'Seasonal Crop Bundle (Lemon, Pumpkin, Yardlong)',
    scientificName: 'Varies',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop',
    description: 'We pack bespoke mixed vegetable consolidations including seedless Elachi Limon, sweet pumpkin slices, yardlong beans, and Colocasia stems.',
    moq: '2 Metric Tons (Air / Sea consolidation)',
    packaging: 'Assorted custom aeration packaging as specified by client.',
    capacity: '250 Metric Tons / Month',
    origin: 'Srimangal & Countrywide FARMS',
    category: 'Agricultural',
    specifications: [
      'Lemon: Seedless Elachi variety with heavy juice content',
      'Sweet Pumpkin: Firm orange flesh, thick skin',
      'Compliance: Phytosanitary certification for each mixed cargo lot',
      'Pest Control: Mechanical sorting and cold disinfection'
    ]
  }
];

export const TRUST_INDICATORS: TrustIndicator[] = [
  {
    id: 'trust-1',
    title: 'Export License Verified',
    description: 'Officially registered exporter under CCIE, Government of Bangladesh.',
    iconName: 'FileCheck'
  },
  {
    id: 'trust-2',
    title: 'ERC Registered',
    description: 'Active Export Registration Certificate (ERC Number: 260322******).',
    iconName: 'ShieldCheck'
  },
  {
    id: 'trust-3',
    title: 'Trade License Verified',
    description: 'Fully operating with up-to-date city corporation trade permissions.',
    iconName: 'BookmarkCheck'
  },
  {
    id: 'trust-4',
    title: 'Phytosanitary Support',
    description: 'Mandatory Ministry of Agriculture certification for disease-free shipments.',
    iconName: 'Sprout'
  },
  {
    id: 'trust-5',
    title: 'Global Export Logistics',
    description: 'Air and Sea partnerships routing secure cold chains to any Global Hub.',
    iconName: 'Globe'
  },
  {
    id: 'trust-6',
    title: 'Quality Inspection Available',
    description: 'SGS, Bureau Veritas or custom 3rd party audits accommodated seamlessly.',
    iconName: 'ClipboardCheck'
  }
];

export const EXPORT_MARKETS = [
  { country: 'UAE', code: 'AE', coords: { x: '58%', y: '43%' }, hub: 'Dubai (DXB) / Jebel Ali' },
  { country: 'Saudi Arabia', code: 'SA', coords: { x: '51%', y: '46%' }, hub: 'Riyadh / Jeddah Port' },
  { country: 'Qatar', code: 'QA', coords: { x: '56%', y: '44%' }, hub: 'Hamad Sea Port / Doha' },
  { country: 'Oman', code: 'OM', coords: { x: '61%', y: '46%' }, hub: 'Sohar Port / Muscat' },
  { country: 'Kuwait', code: 'KW', coords: { x: '54%', y: '42%' }, hub: 'Shuwaikh Port' },
  { country: 'Malaysia', code: 'MY', coords: { x: '78%', y: '60%' }, hub: 'Port Klang / KLIA' },
  { country: 'Singapore', code: 'SG', coords: { x: '79%', y: '62%' }, hub: 'Changi / Singapore Port' },
  { country: 'United Kingdom', code: 'GB', coords: { x: '35%', y: '23%' }, hub: 'London Heathrow / Felixstowe' },
  { country: 'Germany', code: 'DE', coords: { x: '40%', y: '25%' }, hub: 'Frankfurt / Hamburg Port' }
];

export const EXPORT_STEPS = [
  {
    step: '1',
    title: 'Product Selection',
    description: 'Select products from our catalog and share your required sizing, packaging, and specific grading criteria.'
  },
  {
    step: '2',
    title: 'Quotation',
    description: 'We calculate competitive FOB (Dhaka/Chittagong) or CIF prices based on real-time market and logistics costs.'
  },
  {
    step: '3',
    title: 'Contract Confirmation',
    description: 'Formalize agreement via proforma invoice (PI) and establish secure payment modes like irrevocable L/C or T/T.'
  },
  {
    step: '4',
    title: 'Quality Inspection',
    description: 'Produce is harvested, sorted at our pack-house, cold-treated, and subjected to independent pre-shipment quarantine.'
  },
  {
    step: '5',
    title: 'Export Documentation',
    description: 'We arrange all local papers including Phytosanitary Certificates, GSP Certificate of Origin, and customs files.'
  },
  {
    step: '6',
    title: 'International Shipping',
    description: 'Shipment departs via Reefer Sea Container or Express Air Cargo with active temperature monitoring guides.'
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Trade License',
    issuer: 'Dhaka North City Corporation',
    number: 'TRAD/DNCC/025983/2026',
    description: 'Official authorization of trade operations inside Bangladesh.',
    imagePlaceholder: 'Trade License authorized with seal'
  },
  {
    id: 'cert-2',
    title: 'ERC (Export Registration Certificate)',
    issuer: 'Office of Controller of Imports & Exports',
    number: 'REG-260322-875691',
    description: 'Mandatory federal credential permitting international B2B cargo shipments.',
    imagePlaceholder: 'Export Registration Certificate'
  },
  {
    id: 'cert-3',
    title: 'BIN (Business Identification Number)',
    issuer: 'National Board of Revenue (NBR)',
    number: '005439128-0101',
    description: 'Standard VAT and customs registration credentials inside Bangladesh fiscal zones.',
    imagePlaceholder: 'BIN Certificate 11-digit verified'
  },
  {
    id: 'cert-4',
    title: 'Phytosanitary Certificate',
    issuer: 'Ministry of Agriculture, Quarantine Office',
    number: 'PHYTO-BD-90432551',
    description: 'Verifies materials have been thoroughly inspected and found free from quarantine pests.',
    imagePlaceholder: 'Official Phytosanitary Security Release Form'
  },
  {
    id: 'cert-5',
    title: 'Quality Standards Auditing Certificate',
    issuer: 'SGS/Bureau Veritas certified support',
    number: 'AUDIT-REPORT-7721A',
    description: 'SGS pre-shipment compliance standards and pesticide residue tolerance limits certifications.',
    imagePlaceholder: 'SGS Quality Assurance Certificate'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    buyerName: 'Al-Farabi Food Trading LLC',
    company: 'Sourcing Director: Mr. Tariq Al-Masood',
    country: 'UAE (Dubai)',
    review: 'Bangladesh AS Corporation has been our primary potato and green chili supplier for the last 2 years. Sizing consistency is impeccable, and reefer temperatures arrived properly maintained.',
    rating: 5
  },
  {
    id: 'test-2',
    buyerName: 'Global Agri Import Ltd',
    company: 'Director of Produce: Ms. Sarah Jenkins',
    country: 'United Kingdom (London)',
    review: 'Extremely fast documentation! Their Phytosanitary certificates and English labels are perfect. The Air cargo shipments of fresh mangoes arrive in London retail markets within 24 hours of harvest.',
    rating: 5
  },
  {
    id: 'test-3',
    buyerName: 'Borneo Harvest Direct',
    company: 'Supply Chain Manager: Tan Kok Seng',
    country: 'Singapore',
    review: 'We regularly source pointed gourd and bitter gourd from Bangladesh AS Corporation. Competitively priced, clear communication through WhatsApp, and total transparency in shipment schedules.',
    rating: 5
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do you guarantee vegetables remain fresh during transit?',
    answer: 'We harvest strictly during pre-dawn hours to prevent moisture evaporation. Within 3 hours, produce is moved to our pre-cooling line. We pack sea shipments in high-performance Reefer cargo containers (carrier lines like Maersk/MSC) and air shipments in specialized corrugated aeration cases.'
  },
  {
    id: 'faq-2',
    question: 'What are the default payment terms for international buyers?',
    answer: 'Our standard terms are 100% Irrevocable Letter of Credit (L/C) at sight, or 40% T/T deposit with the remaining 60% paid against scanned draft Bill of Lading (B/L) and Phytosanitary certificates.'
  },
  {
    id: 'faq-3',
    question: 'Do you provide third-party inspection certificates?',
    answer: 'Yes! We facilitate on-demand inspection by independent agencies like SGS, Bureau Veritas, or Intertek at our warehouse before loading. Buyers can customize the testing parameters including specific MRL (Maximum Residue Limits) tests.'
  },
  {
    id: 'faq-4',
    question: 'Can you consolidate mixed vegetable shipments?',
    answer: 'Absolutely. For Air cargo, we offer consolidated boxes with multiple vegetables (e.g. green chilli, okra, eggplant, lemons) styled specifically to local distributor demands.'
  },
  {
    id: 'faq-5',
    question: 'How long does the export documentation process take?',
    answer: 'Standard paperwork including federal Phytosanitary Certificates, GSP Certificate of Origin, and export customs clearance takes 2-4 working days before vessel sailing or flight departure.'
  }
];
