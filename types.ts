export enum Platform {
  FACEBOOK = 'Facebook',
  INSTAGRAM = 'Instagram',
  LINKEDIN = 'LinkedIn',
  GOOGLE_SEARCH = 'Google Search',
  EMAIL = 'Email Marketing',
  BLOG = 'Blog Post',
  TIKTOK = 'TikTok Script',
  LANDING_PAGE = 'Landing Page'
}

export enum Tone {
  PROFESSIONAL = 'Profissional',
  WITTY = 'Bem-humorado',
  URGENT = 'Urgente',
  INSPIRATIONAL = 'Inspirador',
  CASUAL = 'Casual',
  LUXURY = 'Luxuoso',
  FRIENDLY = 'Amigável'
}

export enum Language {
  PT = 'Português (Brasil)',
  PT_PT = 'Português (Portugal)',
  EN = 'English (US)',
  ES = 'Español',
  FR = 'Français',
  DE = 'Deutsch',
  ZH = 'Mandarim (Chinês)',
  AR = 'Árabe',
  RU = 'Russo'
}

export interface AdContent {
  headline: string;
  primaryText: string;
  callToAction: string;
  hashtags?: string[];
  explanation?: string; // Why this copy works
}

export interface GeneratedAd {
  id: string;
  platform: Platform;
  content: AdContent;
  imageUrl?: string; // Base64 or URL
  timestamp: number;
}

export interface CampaignInput {
  productName: string;
  description: string;
  targetAudience: string;
  tone: Tone;
  platforms: Platform[];
  language: string;
}

export interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
}

// Novos tipos para Copywriter
export enum CopyFramework {
  AIDA = 'AIDA (Atenção, Interesse, Desejo, Ação)',
  PAS = 'PAS (Problema, Agitação, Solução)',
  STORYTELLING = 'Storytelling',
  DIRECT = 'Oferta Direta'
}

// Novos tipos para Vídeo
export interface VideoGenerationResult {
  videoUri: string;
  mimeType: string;
}

// Tipos para Landing Page
export interface LandingPageInput {
  productName: string;
  valueProposition: string;
  benefits: string;
  targetAudience: string;
  tone: string;
  language: string;
}

// Tipos de Pagamento
export type PaymentMethodType = 'visa' | 'pix' | 'stripe' | 'paypal' | 'multicaixa';

export interface PaymentMethod {
  id: PaymentMethodType;
  label: string;
  icon: any; // Lucide icon
}