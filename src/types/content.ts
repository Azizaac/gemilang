export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface LogoAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface OfferingItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface SiteContent {
  brand: {
    name: string;
    shortDescription: string;
    logoFull: LogoAsset;
    logoSymbol: LogoAsset;
  };
  navigation: NavItem[];
  whatsapp: {
    headerLabel: string;
    floatingLabel: string;
    primaryLabel: string;
    defaultMessage: string;
    unconfiguredNotice: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: HeroImageAsset;
  };
  marquee: {
    items: string[];
    ariaLabel: string;
  };
  about: {
    index: string;
    eyebrow: string;
    headline: string;
    paragraphs: string[];
  };
  offerings: {
    index: string;
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: OfferingItem[];
  };
  benefits: {
    index: string;
    eyebrow: string;
    headline: string;
    items: BenefitItem[];
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    description: string;
    buttonLabel: string;
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
  };
}
