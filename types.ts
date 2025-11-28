
export type PortfolioCategory = 'Ad Creatives' | 'Short Films' | 'Social Media Edits';

export interface PortfolioItem {
  id: number;
  title: string;
  category: PortfolioCategory;
  imageUrl: string;
  videoUrl: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: 'scissors' | 'bullhorn' | 'lightbulb';
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  name: string;
  href: string;
}

export interface SiteContent {
  hero: {
    heading: string;
    subHeading: string;
    description: string;
    videoUrl: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    imageUrl: string;
  };
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  process: ProcessStep[];
  faq: FAQItem[];
  contact: {
    heading: string;
    description: string;
    email: string;
    phone: string;
  };
  footer: {
    socials: SocialLink[];
  }
}
