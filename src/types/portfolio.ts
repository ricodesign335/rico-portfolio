export type CollaboratorShape = 'circle' | 'square' | 'triangle' | 'cross' | 'target' | 'grid';

export type ServiceIconType = 'identity' | 'editorial' | 'direction' | 'motion';

export type SosmedIconType = 'leaf' | 'send' | 'crown' | 'megaphone' | 'chart';

export interface CollaboratorItem {
  id: string;
  name: string;
  shape: CollaboratorShape;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  role: string;
  layoutWidth: 'wide' | 'standard';
  image: string;
  secondaryImage: string;
  challenge: string;
  solution: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  highlight?: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  scope: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  icon: ServiceIconType;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface PriceFeatureItem {
  id: string;
  text: string;
  included: boolean;
}

export interface PriceTierItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  featured: boolean;
  featuredLabel: string;
  ctaLabel: string;
  icon?: SosmedIconType;
  layout?: 'row3' | 'row2';
  features: PriceFeatureItem[];
}

export interface ThemeSettings {
  accentColor: string;
  backgroundColor: string;
  showGridPattern: boolean;
}

export interface PortfolioData {
  brandName: string;
  navCtaLabel: string;
  whatsappNumber: string;
  hero: {
    availabilityText: string;
    availabilityHeading: string;
    locationLabel: string;
    heroDisplayWord: string;
    headlinePrefix: string;
    headlineHighlight: string;
    disciplineLabel: string;
    disciplineValue: string;
    bioPrefix: string;
    bioName: string;
    bioSuffix: string;
    ctaLabel: string;
    heroPhotoUrl: string;
    heroPhotoCaption: string;
    heroPhotoSubcaption: string;
    heroTrustCount: string;
    heroTrustText: string;
    testimonialQuote: string;
    testimonialAuthor: string;
    testimonialRole: string;
    marqueeText: string;
    collaborationsLabel: string;
    collaborations: CollaboratorItem[];
  };
  work: {
    kicker: string;
    headingPrefix: string;
    headingHighlight: string;
    categories: string[];
    projects: ProjectItem[];
  };
  about: {
    kicker: string;
    headingPrefix: string;
    headingHighlight: string;
    portraitUrl: string;
    portraitName: string;
    portraitRole: string;
    portraitEst: string;
    bio: string;
    metrics: MetricItem[];
    clientsHeading: string;
    clients: ClientItem[];
    toolsHeading: string;
    tools: string[];
  };
  services: {
    kicker: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    ctaLabel: string;
    items: ServiceItem[];
  };
  priceList: {
    kicker: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    tiers: PriceTierItem[];
    sosmedHeadingPrefix: string;
    sosmedHeadingHighlight: string;
    sosmedDescription: string;
    sosmedTiers: PriceTierItem[];
  };
  contact: {
    kicker: string;
    responseNote: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    emailLabel: string;
    email: string;
    footerBrand?: string;
    copyrightText: string;
    socialLinks: SocialLinkItem[];
  };
  theme: ThemeSettings;
}

export type EditorTab = 'hero' | 'work' | 'about' | 'services' | 'pricelist' | 'contact' | 'theme';
