import type { SiteConfig } from "./types";

const PHONE = "+44 7787 431 870";
const PHONE_HREF = "tel:+447787431870";
const EMAIL = "info@abvip.co.uk";
const LOCATION = "London, United Kingdom";

const serviceNames = [
    "Close protection",
    "Secure transportation",
    "Travel security",
    "Residential security",
    "Event security",
    "Asset protection",
];

export const config: SiteConfig = {
    meta: {
        businessName: "AB VIP Risk Management",
        shortName: "AB VIP",
        descriptor: "Risk Management",
        location: LOCATION,
        website: "www.abvip.co.uk",
    },

    contactDetails: {
        phone: PHONE,
        phoneHref: PHONE_HREF,
        email: EMAIL,
        location: LOCATION,
    },

    navigation: {
        items: [
            { id: "services", label: "Services" },
            { id: "approach", label: "How we work" },
            { id: "about", label: "About" },
            { id: "contact", label: "Contact" },
        ],
        lineLabel: "24-hour line",
        mobileCallLabel: "Call",
    },

    hero: {
        title: "Close protection, kept quiet.",
        lede: "London-based close protection and risk management for private clients, executives and their families. At home, at work and abroad.",
        primaryCta: "Arrange a confidential consultation",
        secondaryCtaPrefix: "Call",
        image: {
            base: "/img/jet",
            widths: [640, 960, 1200],
            width: 1200,
            height: 800,
            alt: "Private jet on an airfield apron with a car waiting beside it",
        },
        credentials: ["SIA licensed", "First aid certified", "Advanced driving", "Risk assessment", "Counter-surveillance"],
        figures: [
            { value: "15+", label: "years in protection" },
            { value: "500+", label: "clients protected" },
        ],
    },

    services: {
        title: "Protection arranged around your life",
        intro: "Every assignment starts from how you actually live and work. We plan around your diary, your family and your travel, so security fits in rather than taking over.",
        image: {
            base: "/img/lobby",
            widths: [480, 800, 1200],
            width: 1200,
            height: 900,
            alt: "Quiet hotel lobby with a candlelit console beneath a crystal chandelier",
        },
        caption: "Hotels, residences, airfields: the same team, briefed for each.",
        items: [
            {
                title: "Close protection",
                description: "Personal protection planned around your schedule and lifestyle, from a single officer to a full detail.",
                audience: "For executives, public figures, families",
            },
            {
                title: "Secure transportation",
                description: "Vetted, security-trained protective drivers who move you or your assets with the least possible exposure.",
                audience: "For daily movements, airport and airfield transfers",
            },
            {
                title: "Travel security",
                description: "Advance planning, route and venue checks and on-the-ground protection when travel raises your level of risk, in the UK or abroad.",
                audience: "For business trips, international travel",
            },
            {
                title: "Residential security",
                description: "Surveillance, access control and on-site protection, so the people at home can carry on as normal.",
                audience: "For private residences, family homes",
            },
            {
                title: "Event security",
                description: "Security planning and management for corporate events, private functions and family occasions.",
                audience: "For corporate hosts, private events",
            },
            {
                title: "Asset protection",
                description: "Protection for property, valuables and business interests, with surveillance and clear protocols.",
                audience: "For high-value property and collections",
            },
        ],
    },

    approach: {
        title: "How we work",
        intro: "Every assignment follows the same four stages, whether it lasts an evening or runs all year.",
        steps: [
            { title: "Confidential consultation", description: "A private conversation about who needs protecting, where, and what concerns you." },
            { title: "Threat and risk assessment", description: "We assess the people, places and routines involved, then agree a written plan with you." },
            { title: "Deployment", description: "A vetted, briefed team in place, sized to the risk rather than to impress." },
            { title: "Review", description: "We review after every assignment and adjust the plan as your circumstances change." },
        ],
    },

    about: {
        title: "Fifteen years of protecting people who prefer not to be noticed",
        lead: "AB VIP Risk Management is a London close protection firm working for private clients and organisations in the UK and internationally.",
        paragraphs: [
            "Every member of the team is trained, vetted and licensed. We combine traditional protection principles with modern threat assessment and technology, and we keep our clients' names to ourselves.",
        ],
        image: {
            base: "/img/tower",
            widths: [640, 960, 1280],
            width: 1280,
            height: 853,
            alt: "Looking up the glass facade of a City of London office tower",
        },
        credentials: [
            "SIA licensed",
            "First aid certified",
            "Advanced driving",
            "Risk assessment",
            "Counter-surveillance",
            "Medical-trained officers",
        ],
        figures: [
            { value: "15+", label: "years in protection" },
            { value: "500+", label: "clients protected" },
            { value: "24/7", label: "emergency response" },
        ],
    },

    contact: {
        title: "Talk to us in confidence",
        intro: "Tell us a little about what you need. We'll call you back to discuss it privately, with no obligation.",
        hotlineLabel: "24-hour line, including urgent requests",
        details: [
            { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            { label: "Office hours", value: "Monday to Friday, 9:00 to 18:00. We reply to emails within 2 hours." },
            { label: "Based in", value: LOCATION },
        ],
        form: {
            title: "Request a call back",
            note: "Only your name and a way to reach you are required.",
            serviceOptions: [...serviceNames, "Not sure yet"],
            submitLabel: "Request a call back",
            confidentiality: "Enquiries are read only by our senior team and handled in confidence.",
            successMessage: "Thanks, we'll call you back shortly.",
            errorMessage: "Sorry, your request could not be sent. Please call us on",
        },
    },

    footer: {
        columns: [
            {
                title: "Services",
                links: serviceNames.slice(0, 4).map((label) => ({ label, href: "/#services" })),
            },
            {
                title: "Company",
                links: [
                    { label: "How we work", href: "/#approach" },
                    { label: "About", href: "/#about" },
                    { label: "Contact", href: "/#contact" },
                ],
            },
        ],
        legalLinks: [
            { label: "Privacy policy", href: "/privacy-policy" },
            { label: "Terms of service", href: "/terms-of-service" },
        ],
    },
};
