export type ValueIconName = "sprout" | "handshake" | "shield-check" | "leaf";

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  attribution?: string;
  isIllustrativePlaceholder: boolean;
}

export interface BrandContent {
  name: string;
  shortTagline: string;
  logoFull: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  logoSymbol: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaMessage: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: ImageAsset;
  isPlaceholder: boolean;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  historyNote: string;
  image: ImageAsset;
  isPlaceholder: boolean;
}

export interface VisionMissionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  visionLabel: string;
  visionStatement: string;
  missionLabel: string;
  missions: string[];
  commitmentsLabel: string;
  commitments: string[];
  isPlaceholder: boolean;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  image: ImageAsset;
  isPlaceholder: boolean;
}

export interface ProgramsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProgramItem[];
  isPlaceholder: boolean;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  iconName: ValueIconName;
  isPlaceholder: boolean;
}

export interface ValuesSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ValueItem[];
  isPlaceholder: boolean;
}

export interface GalleryItem {
  id: string;
  image: ImageAsset;
  title: string;
  category: string;
}

export interface GallerySectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  notice: string;
  items: GalleryItem[];
  isPlaceholder: boolean;
}

export interface CtaSectionContent {
  eyebrow: string;
  headline: string;
  description: string;
  buttonLabel: string;
  whatsappMessage: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface ContactSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  whatsappCardTitle: string;
  whatsappCardDescription: string;
  whatsappButtonLabel: string;
  whatsappDefaultMessage: string;
  email: string | null;
  address: string | null;
  mapsUrl: string | null;
  operatingHours: string | null;
  socials: SocialLink[];
  unconfirmedNote: string;
}

export interface FooterContent {
  description: string;
  copyrightOwner: string;
  note: string;
}

export interface SiteContent {
  brand: BrandContent;
  navigation: NavItem[];
  navbarCta: {
    label: string;
    whatsappMessage: string;
  };
  floatingWhatsapp: {
    label: string;
    whatsappMessage: string;
  };
  hero: HeroContent;
  about: AboutContent;
  visionMission: VisionMissionContent;
  programs: ProgramsSectionContent;
  values: ValuesSectionContent;
  gallery: GallerySectionContent;
  cta: CtaSectionContent;
  contact: ContactSectionContent;
  footer: FooterContent;
}
