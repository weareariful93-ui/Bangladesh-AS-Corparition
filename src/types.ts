export interface Product {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  description: string;
  moq: string; // e.g. "5 Metric Tons"
  packaging: string; // e.g. "25kg Mesh bags / Corrugated cartons"
  capacity: string; // e.g. "100 Metric Tons/Month"
  origin: string; // e.g. "Jessore / Bogra, Bangladesh"
  category: 'Vegetables' | 'Fruits' | 'Agricultural';
  specifications: string[];
}

export interface TrustIndicator {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Inquiry {
  id: string;
  name: string;
  companyName: string;
  country: string;
  email: string;
  whatsApp: string;
  productRequired: string;
  quantityRequired: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Quoted' | 'Processing' | 'Closed';
  notes?: string;
  timestamp: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  number: string;
  description: string;
  imagePlaceholder: string;
}

export interface Testimonial {
  id: string;
  buyerName: string;
  company: string;
  country: string;
  review: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
