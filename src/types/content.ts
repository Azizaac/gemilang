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
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "network" | "presentation" | "handshake" | "wallet" | "coffee";
  image?: ImageAsset;
  tone?: "light" | "dark";
}

export interface OnboardingStep {
  number: string;
  title: string;
  description: string;
}

export interface SocialLinkItem {
  platform: "instagram" | "tiktok" | "facebook";
  label: string;
  href?: string;
}

export interface SiteContent {
  brand: {
    name: string;
    wordmarkTop: string;
    wordmarkBottom: string;
    shortDescription: string;
    logoFull: ImageAsset;
    logoSymbol: ImageAsset;
  };
  navigation: NavItem[];
  whatsapp: {
    floatingLabel: string;
    defaultMessage: string;
    memberMessage: string;
    committeeMessage: string;
  };
  hero: {
    badge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    description: string;
    memberCtaLabel: string;
    committeeCtaLabel: string;
    committeeBadge: string;
    audiences: string[];
    image: ImageAsset;
    floatingBadgeTitle: string;
    floatingBadgeSubtitle: string;
  };
  about: {
    label: string;
    headline: string;
    story: string;
    image: ImageAsset;
    pillars: PillarItem[];
    companyProfile: {
      title: string;
      description: string;
      buttonLabel: string;
      href: string;
      fileName: string;
    };
  };
  activities: {
    label: string;
    headline: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    items: ActivityItem[];
  };
  agenda: {
    label: string;
    headline: string;
    subtitle: string;
    cardTitle: string;
    cardDescription: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
  };
  membershipCta: {
    label: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    steps: OnboardingStep[];
  };
  daftar: {
    title: string;
    description: string;
    benefits: string[];
    calloutTitle: string;
    calloutBody: string;
    statusOptions: string[];
  };
  contact: {
    sectionTitle: string;
    brandName: string;
    address: string;
    hours: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    socials: SocialLinkItem[];
  };
  footer: {
    copyrightOwner: string;
    builtNote: string;
  };
}
