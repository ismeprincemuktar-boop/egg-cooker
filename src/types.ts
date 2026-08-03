export interface OrderFormData {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  deliveryAddress: string;
  state: string;
  city: string;
  selectedPackageId: string;
  quantity: number;
  includeOrderBump: boolean;
}

export interface PricingPackage {
  id: string;
  title: string;
  quantity: number;
  originalPrice: number;
  offerPrice: number;
  savingAmount: number;
  perUnitText: string;
  subtitle: string;
  badge?: string;
  isPopular?: boolean;
  isBestValue?: boolean;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FeatureCard {
  title: string;
  benefit: string;
  iconName: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  source: 'google' | 'facebook' | 'whatsapp';
}

export interface ContactSettings {
  businessName: string;
  phone: string;
  whatsapp: string;
  googleSheetsWebhookUrl: string;
}

export interface OrderRecord {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  whatsapp: string;
  email?: string;
  address: string;
  state: string;
  city: string;
  quantity: number | string;
  packageTitle: string;
  totalAmount: string;
  orderBump: boolean;
  orderBumpItem?: string;
  status: string;
}
