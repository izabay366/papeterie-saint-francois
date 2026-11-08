export type BusinessId = 'papeterie' | 'joyful-advisor' | 'group';

export type Currency = 'RWF' | 'USD';

export interface ProductItem {
  id: string;
  name: string;
  nameRw?: string;
  category: 'school' | 'office' | 'it';
  description: string;
  imageUrl?: string;
  priceRwf: number;
  priceUsd: number;
  unit: string;
  inStock: boolean;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'it_training' | 'photography' | 'egov_secretariat' | 'print_binding' | 'consultancy' | 'proposals' | 'management' | 'training';
  description: string;
  imageUrl?: string;
  deliverables: string[];
  partnerLogos?: string[];
  badge?: string;
}

export interface PublicationItem {
  title: string;
  author: string;
  subtitle: string;
  description: string;
  keyPoints: string[];
  targetAudience: string[];
  priceRwf: number;
  priceUsd: number;
  format: string;
}
