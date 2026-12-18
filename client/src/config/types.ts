// Content model for the site. Everything editable lives in config.ts.
// Colours and fonts are design tokens in index.css / tailwind.config.ts (single theme).

export interface NavItem {
  id: string;
  label: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Figure {
  value: string;
  label: string;
}

/** A responsive image: `srcset` widths are generated files in client/public/img. */
export interface ResponsiveImage {
  /** Base path without width/extension, e.g. "/img/jet" → /img/jet-960.webp */
  base: string;
  widths: number[];
  /** Largest width also exported as JPG fallback */
  width: number;
  height: number;
  alt: string;
}

export interface Service {
  title: string;
  description: string;
  /** "For …" line under each service */
  audience: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface SiteConfig {
  meta: {
    businessName: string;
    shortName: string;
    descriptor: string;
    location: string;
    website: string;
  };
  contactDetails: {
    phone: string;
    phoneHref: string;
    email: string;
    location: string;
  };
  navigation: {
    items: NavItem[];
    lineLabel: string;
    mobileCallLabel: string;
  };
  hero: {
    title: string;
    lede: string;
    primaryCta: string;
    secondaryCtaPrefix: string;
    image: ResponsiveImage;
    credentials: string[];
    figures: Figure[];
  };
  services: {
    title: string;
    intro: string;
    image: ResponsiveImage;
    caption: string;
    items: Service[];
  };
  approach: {
    title: string;
    intro: string;
    steps: Step[];
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    image: ResponsiveImage;
    credentials: string[];
    figures: Figure[];
  };
  contact: {
    title: string;
    intro: string;
    hotlineLabel: string;
    details: { label: string; value: string; href?: string }[];
    form: {
      title: string;
      note: string;
      serviceOptions: string[];
      submitLabel: string;
      confidentiality: string;
      successMessage: string;
      errorMessage: string;
    };
  };
  footer: {
    columns: { title: string; links: Link[] }[];
    legalLinks: Link[];
  };
}
