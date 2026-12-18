import { Shield } from "lucide-react";
import LegalPageLayout, { EmailLink, SiteLink, legalLinkClass, type LegalSection } from "@/components/LegalPageLayout";
import { pageSeo } from "@/config/seo";

const sections: LegalSection[] = [
    {
        id: "introduction",
        title: "1. Introduction",
        blocks: [
            { type: "p", text: "AB VIP Risk Management (“AB VIP”, “we”, “our” or “us”) respects your privacy and is committed to protecting your personal information." },
            { type: "p", text: "This Privacy Policy explains how we collect, use, store, disclose and protect personal information when you visit our website, contact us, request information, or engage our professional security and risk-management services." },
            { type: "p", text: "We process personal information in accordance with applicable UK data protection legislation, including the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018 and the Privacy and Electronic Communications Regulations 2003 (PECR), as amended." },
        ],
    },
    {
        id: "data-controller",
        title: "2. Data Controller",
        blocks: [
            { type: "p", text: "The organisation responsible for determining how and why your personal information is processed is:" },
            {
                type: "contact",
                lines: [
                    <><strong>Business name:</strong> AB VIP Risk Management</>,
                    <><strong>Email:</strong> <EmailLink /></>,
                    <><strong>Website:</strong> <SiteLink /></>,
                ],
            },
            { type: "p", text: "For privacy-related enquiries, please contact us using the email address above." },
        ],
    },
    {
        id: "information-we-collect",
        title: "3. Personal Information We Collect",
        blocks: [
            { type: "p", text: "Depending on your interaction with us, we may collect the following categories of personal information:" },
            { type: "subheading", text: "A. Identification and contact information" },
            {
                type: "list",
                items: [
                    "Full name.",
                    "Email address.",
                    "Telephone number.",
                    "Business or organisation name.",
                    "Correspondence and contact details.",
                ],
            },
            { type: "subheading", text: "B. Enquiry and service information" },
            {
                type: "list",
                items: [
                    "Details of security services requested.",
                    "Service requirements and operational preferences.",
                    "Travel and transportation arrangements where relevant.",
                    "Locations, schedules and logistical information necessary to provide an agreed service.",
                    "Information provided during consultations and communications.",
                ],
            },
            { type: "subheading", text: "C. Website and technical information" },
            {
                type: "list",
                items: [
                    "IP address.",
                    "Browser type and device information.",
                    "Website usage and interaction data.",
                    "Cookies and similar tracking technologies, where applicable.",
                ],
            },
            { type: "subheading", text: "D. Additional information" },
            { type: "p", text: "Where necessary and lawful for a particular engagement, we may process additional information relevant to security planning, risk assessments, personnel suitability or operational delivery." },
            { type: "p", text: "This may include sensitive personal information or information relating to criminal convictions and offences. Such information will only be processed where an appropriate legal basis and any additional conditions required by data protection law are satisfied." },
            { type: "p", text: "We do not request sensitive information through general website enquiries unless it is genuinely necessary." },
        ],
    },
    {
        id: "how-we-use-information",
        title: "4. How We Use Your Information",
        blocks: [
            { type: "p", text: "We may use personal information for the following purposes:" },
            {
                type: "list",
                items: [
                    "Responding to enquiries and requests for information.",
                    "Preparing quotations and service proposals.",
                    "Assessing and arranging security services.",
                    "Communicating with clients and authorised representatives.",
                    "Planning and coordinating agreed assignments.",
                    "Managing client relationships and contractual obligations.",
                    "Meeting legal, regulatory and insurance requirements.",
                    "Protecting our business, personnel, clients and legitimate interests.",
                    "Maintaining website security and preventing misuse.",
                    "Managing complaints and resolving disputes.",
                ],
            },
            { type: "p", text: "We will only process personal information for purposes that are lawful, relevant and necessary." },
        ],
    },
    {
        id: "lawful-basis",
        title: "5. Lawful Basis for Processing",
        blocks: [
            { type: "p", text: "Depending on the circumstances, we rely on one or more of the following lawful bases under Article 6 of the UK GDPR:" },
            {
                type: "terms",
                items: [
                    { term: "Contractual necessity", text: "Where processing is necessary to respond to a request made before entering into a contract or to perform an existing contract." },
                    { term: "Legitimate interests", text: "Where processing is necessary for our legitimate business interests, provided these interests do not override your fundamental rights and freedoms." },
                    { term: "Legal obligation", text: "Where processing is required to comply with applicable legislation or regulatory requirements." },
                    { term: "Consent", text: "Where you have freely given consent for a specific purpose, such as receiving certain marketing communications or accepting non-essential cookies." },
                ],
            },
            { type: "p", text: "Where special category personal data or criminal offence data is involved, we will identify and satisfy the additional legal conditions applicable to that processing." },
        ],
    },
    {
        id: "sharing-information",
        title: "6. Sharing Personal Information",
        blocks: [
            { type: "p", text: "We do not sell, rent or trade personal information." },
            { type: "p", text: "We may share relevant information where necessary with:" },
            {
                type: "list",
                items: [
                    "Authorised employees and personnel involved in delivering services.",
                    "Approved security and operational subcontractors.",
                    "Professional advisers, including legal and insurance advisers.",
                    "IT, website hosting and communication service providers.",
                    "Payment providers, where applicable.",
                    "Public authorities, regulators or law enforcement agencies where legally required or permitted.",
                ],
            },
            { type: "p", text: "Information is shared only where necessary, proportionate and subject to appropriate confidentiality and security arrangements." },
        ],
    },
    {
        id: "international-transfers",
        title: "7. International Data Transfers",
        blocks: [
            { type: "p", text: "As AB VIP Risk Management may provide services internationally, certain operational activities may involve processing or transferring personal information outside the United Kingdom." },
            { type: "p", text: "Where personal information is transferred internationally, we will ensure that the transfer complies with applicable UK data protection requirements." },
            { type: "p", text: "Depending on the destination and circumstances, this may include:" },
            {
                type: "list",
                items: [
                    "Transfers to countries recognised by the UK as providing adequate data protection.",
                    "Appropriate safeguards, such as the UK International Data Transfer Agreement or UK Addendum to the EU Standard Contractual Clauses.",
                    "Any applicable statutory exceptions.",
                ],
            },
            { type: "p", text: "We will take reasonable steps to ensure that personal information remains appropriately protected." },
        ],
    },
    {
        id: "data-retention",
        title: "8. Data Retention",
        blocks: [
            { type: "p", text: "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected." },
            { type: "p", text: "Retention periods may depend on:" },
            {
                type: "list",
                items: [
                    "The nature of the enquiry or service.",
                    "The duration of a contractual relationship.",
                    "Legal and regulatory obligations.",
                    "Insurance and accounting requirements.",
                    "The need to establish, exercise or defend legal claims.",
                ],
            },
            { type: "p", text: "When information is no longer required, it will be securely deleted, anonymised or otherwise disposed of in accordance with applicable requirements." },
        ],
    },
    {
        id: "data-security",
        title: "9. Data Security",
        blocks: [
            { type: "p", text: "We take appropriate technical and organisational measures to protect personal information against:" },
            {
                type: "list",
                items: [
                    "Unauthorised access.",
                    "Accidental loss or destruction.",
                    "Unlawful disclosure.",
                    "Alteration or misuse.",
                ],
            },
            { type: "p", text: "Access to personal information is restricted to individuals who require it for legitimate business purposes." },
            { type: "p", text: "However, no method of electronic transmission or storage can be guaranteed to be completely secure." },
        ],
    },
    {
        id: "your-rights",
        title: "10. Your Data Protection Rights",
        blocks: [
            { type: "p", text: "Under applicable UK data protection legislation, you may have the right to:" },
            {
                type: "list",
                items: [
                    "Request access to personal information we hold about you.",
                    "Request correction of inaccurate or incomplete information.",
                    "Request erasure of personal information in certain circumstances.",
                    "Request restriction of processing.",
                    "Object to processing based on legitimate interests.",
                    "Request data portability where applicable.",
                    "Withdraw consent where processing is based on consent.",
                    "Lodge a complaint with the Information Commissioner’s Office (ICO).",
                ],
            },
            { type: "p", text: "These rights are subject to applicable legal conditions and exemptions." },
            { type: "p", text: "To exercise your rights, contact:" },
            { type: "contact", lines: [<><strong>Email:</strong> <EmailLink /></>] },
            { type: "p", text: "We may need to verify your identity before responding to a request." },
            {
                type: "p",
                text: (
                    <>
                        You also have the right to complain to the UK Information Commissioner’s Office:{" "}
                        <a
                            href="https://ico.org.uk/make-a-complaint/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${legalLinkClass} break-all`}
                        >
                            https://ico.org.uk/make-a-complaint/
                        </a>
                    </>
                ),
            },
        ],
    },
    {
        id: "cookies",
        title: "11. Cookies and Similar Technologies",
        blocks: [
            { type: "p", text: "Our website may use cookies and similar technologies to ensure its proper operation, improve functionality, understand website usage and support security." },
            { type: "p", text: "Cookies may include:" },
            {
                type: "terms",
                items: [
                    { term: "Strictly necessary cookies", text: "Required for essential website functions and security." },
                    { term: "Functional cookies", text: "Used to remember preferences and improve website functionality." },
                    { term: "Analytics cookies", text: "Used to understand how visitors interact with the website." },
                    { term: "Marketing cookies", text: "Used to support advertising or marketing activities, where applicable." },
                ],
            },
            { type: "p", text: "Non-essential cookies will only be placed or accessed where the legally required consent has been obtained." },
            { type: "p", text: "You can control cookies through your browser settings. Disabling certain cookies may affect website functionality." },
        ],
    },
    {
        id: "third-party-websites",
        title: "12. Third-Party Websites",
        blocks: [
            { type: "p", text: "Our website may contain links to external websites or third-party services." },
            { type: "p", text: "We are not responsible for the privacy practices, content or security of external websites. Visitors should review the privacy policies of those websites independently." },
        ],
    },
    {
        id: "childrens-privacy",
        title: "13. Children’s Privacy",
        blocks: [
            { type: "p", text: "Our website and professional services are primarily intended for businesses and adults seeking security and risk-management services." },
            { type: "p", text: "We do not knowingly collect personal information from children through our general website enquiry processes unless there is a lawful and necessary reason to do so." },
        ],
    },
    {
        id: "changes",
        title: "14. Changes to This Policy",
        blocks: [
            { type: "p", text: "We reserve the right to update this Privacy Policy when necessary to reflect changes in our business operations, website functionality or applicable legislation." },
            { type: "p", text: "Any updated version will be published on this page with a revised effective date." },
        ],
    },
    {
        id: "contact",
        title: "15. Contact Information",
        blocks: [
            { type: "p", text: "For questions, concerns or requests relating to this Privacy Policy or the handling of personal information, please contact:" },
            {
                type: "contact",
                lines: [
                    <strong>AB VIP Risk Management</strong>,
                    <><strong>Website:</strong> <SiteLink /></>,
                    <><strong>Email:</strong> <EmailLink /></>,
                ],
            },
            { type: "p", text: "All privacy-related enquiries will be handled in accordance with applicable data protection requirements." },
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <LegalPageLayout
            seo={pageSeo.privacy}
            icon={Shield}
            title="Privacy Policy & Cookie Policy"
            meta={[
                { label: "Business", value: "AB VIP Risk Management" },
                { label: "Contact", value: <EmailLink /> },
                { label: "Effective date", value: <time dateTime="2026-12-17">17 December 2026</time> },
                { label: "Last updated", value: <time dateTime="2026-12-17">17 December 2026</time> },
            ]}
            sections={sections}
        />
    );
}
