// Single source of truth for per-page SEO metadata.
// Used by the <SEO> component at runtime and by scripts/prerender.mjs at build time,
// so the static HTML Google crawls always matches what the app renders.
// Keep the home entry in step with the defaults in client/index.html.

export const SITE_URL = "https://www.abvip.co.uk";

export type PageSeo = {
    path: string;
    title: string;
    description: string;
};

export const pageSeo = {
    home: {
        path: "/",
        title: "AB VIP Risk Management | Close Protection & Bodyguards in London",
        description:
            "Discreet close protection and bodyguard services in London. SIA licensed officers for private clients, executives and families, available 24/7, UK and abroad.",
    },
    privacy: {
        path: "/privacy-policy",
        title: "Privacy Policy & Cookie Policy | AB VIP Risk Management",
        description:
            "How AB VIP Risk Management collects, uses, stores and protects personal information and uses cookies, in line with UK GDPR, the Data Protection Act 2018 and PECR.",
    },
    terms: {
        path: "/terms-of-service",
        title: "Terms of Service | AB VIP Risk Management",
        description:
            "Terms of Service for AB VIP Risk Management: website use, enquiries and quotations, service agreements, fees, cancellations, confidentiality and liability.",
    },
} satisfies Record<string, PageSeo>;
