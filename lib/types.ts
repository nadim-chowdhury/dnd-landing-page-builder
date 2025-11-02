export type ComponentType =
  | 'hero'
  | 'features'
  | 'pricing'
  | 'testimonials'
  | 'cta'
  | 'faq'
  | 'footer'
  | 'header'
  | 'stats'
  | 'team'
  | 'contact'
  | 'newsletter';

export interface ComponentStyle {
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  imageUrl?: string;
  alignment?: 'left' | 'center' | 'right';
  variant?: 'default' | 'split' | 'centered' | 'minimal';
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesContent {
  title: string;
  subtitle?: string;
  description?: string;
  features: FeatureItem[];
  layout?: 'grid' | 'list' | 'cards';
  columns?: 2 | 3 | 4;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
  buttonLink: string;
}

export interface PricingContent {
  title: string;
  subtitle?: string;
  description?: string;
  tiers: PricingTier[];
  billingToggle?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number;
}

export interface TestimonialsContent {
  title: string;
  subtitle?: string;
  testimonials: TestimonialItem[];
  layout?: 'grid' | 'carousel' | 'masonry';
}

export interface CTAContent {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  variant?: 'default' | 'gradient' | 'split' | 'minimal';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQContent {
  title: string;
  subtitle?: string;
  faqs: FAQItem[];
}

export interface FooterLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterContent {
  brandName: string;
  brandDescription?: string;
  columns: FooterColumn[];
  socialLinks?: {
    twitter?: string;
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    github?: string;
  };
  copyrightText?: string;
}

export interface StatsItem {
  id: string;
  value: string;
  label: string;
  description?: string;
}

export interface StatsContent {
  title?: string;
  subtitle?: string;
  stats: StatsItem[];
  layout?: 'horizontal' | 'grid';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  avatar?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface TeamContent {
  title: string;
  subtitle?: string;
  description?: string;
  members: TeamMember[];
  layout?: 'grid' | 'list';
}

export interface ContactContent {
  title: string;
  subtitle?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  showForm?: boolean;
}

export interface NewsletterContent {
  title: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  variant?: 'inline' | 'card' | 'minimal';
}

export interface HeaderContent {
  brandName: string;
  logo?: string;
  links: FooterLink[];
  ctaButton?: {
    text: string;
    link: string;
  };
  variant?: 'default' | 'transparent' | 'minimal';
}

export type ComponentContent =
  | HeroContent
  | FeaturesContent
  | PricingContent
  | TestimonialsContent
  | CTAContent
  | FAQContent
  | FooterContent
  | StatsContent
  | TeamContent
  | ContactContent
  | NewsletterContent
  | HeaderContent;

export interface BuilderComponent {
  id: string;
  type: ComponentType;
  content: ComponentContent;
  style: ComponentStyle;
  order: number;
}

export interface BuilderState {
  components: BuilderComponent[];
  selectedComponentId: string | null;
  history: BuilderComponent[][];
  historyIndex: number;
  previewMode: boolean;
  deviceMode: 'desktop' | 'tablet' | 'mobile';
}

export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  components: BuilderComponent[];
  category: 'business' | 'saas' | 'portfolio' | 'ecommerce' | 'landing';
}
