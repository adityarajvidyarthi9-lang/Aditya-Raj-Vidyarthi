export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
  accent: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  services: string[];
  image: string;
  accentColor?: string;
  featured?: boolean;
  aspectRatio?: 'wide' | 'tall' | 'standard';
  caseStudy: {
    clientType: string;
    timeline: string;
    challenge: string;
    strategy: string;
    execution: string[];
    verifiedFocus: string;
    learnings: string;
    keyDeliverables: string[];
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  keyAction: string;
}

export interface ToolItem {
  name: string;
  category: string;
  iconName: string;
  badge?: string;
}

export interface ValueProp {
  title: string;
  description: string;
  icon: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  serviceCategory: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  business: string;
  serviceRequired: string;
  budget: string;
  message: string;
}
