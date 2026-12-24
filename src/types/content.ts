export type Locale = "id" | "en" | "zh";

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

export interface MarqueeItem {
  text: string;
  italic?: boolean;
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
  header: {
    committeeLinkLabel: string;
    registerCtaLabel: string;
    backToHomeAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageSwitcherAria: string;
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
    audiencesSrPrefix: string;
    image: ImageAsset;
    frameTopLeft: string;
    frameTopRight: string;
    floatingBadgeTitle: string;
    floatingBadgeSubtitle: string;
    frameBottomTag: string;
  };
  marquees: {
    primaryAriaLabel: string;
    primary: MarqueeItem[];
    activitiesAriaLabel: string;
    activities: MarqueeItem[];
  };
  about: {
    label: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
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
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
    samplePhotoTag: string;
    thumbNetworkingLabel: string;
    thumbKopdarLabel: string;
    items: ActivityItem[];
  };
  agenda: {
    label: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    cardTitle: string;
    cardBadge: string;
    cardHeadline: string;
    cardDescription: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
  };
  membershipCta: {
    label: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    steps: OnboardingStep[];
  };
  daftar: {
    backToHome: string;
    titlePrefix: string;
    titleItalic: string;
    titleSuffix: string;
    description: string;
    benefits: string[];
    calloutTitle: string;
    calloutBody: string;
    statusOptions: string[];
    form: {
      headingMember: string;
      headingCommittee: string;
      subtitle: string;
      roleLegend: string;
      roleAriaLabel: string;
      roleMemberLabel: string;
      roleCommitteeLabel: string;
      roleLimitedBadge: string;
      errorSummaryPrefix: string;
      errorSummarySuffix: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      cityLabel: string;
      cityPlaceholder: string;
      statusLabel: string;
      interestLabel: string;
      interestPlaceholder: string;
      reasonLabel: string;
      reasonPlaceholder: string;
      consentText: string;
      submitCooldown: string;
      submitMember: string;
      submitCommittee: string;
      successTitle: string;
      successSubtitle: string;
      openWhatsappButton: string;
      copyButton: string;
      copiedButton: string;
      footnote: string;
    };
  };
  contact: {
    sectionTitle: string;
    brandName: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
    phoneLabel: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    socials: SocialLinkItem[];
  };
  footer: {
    joinCta: string;
    navTitle: string;
    companyProfileLabel: string;
    communityTitle: string;
    joinMemberLink: string;
    joinCommitteeLink: string;
    whatsappCommitteeLink: string;
    socialTitle: string;
    socialPendingNote: string;
    copyrightOwner: string;
    rightsReserved: string;
    builtNote: string;
  };
}
