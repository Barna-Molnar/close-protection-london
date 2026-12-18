import { FileText } from "lucide-react";
import LegalPageLayout, { EmailLink, SiteLink, type LegalSection } from "@/components/LegalPageLayout";
import { pageSeo } from "@/config/seo";

const sections: LegalSection[] = [
    {
        id: "introduction",
        title: "1. Introduction",
        blocks: [
            { type: "p", text: "Welcome to AB VIP Risk Management." },
            { type: "p", text: <>These Terms of Service govern access to and use of our website, <SiteLink />, and establish the general conditions applicable to enquiries and engagement with our business.</> },
            { type: "p", text: "By accessing or using this website, you agree to comply with these Terms of Service." },
            { type: "p", text: "If you do not agree with these terms, you should discontinue using the website." },
            { type: "p", text: "For the purposes of these terms, “AB VIP”, “we”, “our” and “us” refer to AB VIP Risk Management." },
            { type: "p", text: "“You” and “your” refer to any individual, visitor, prospective client or organisation accessing our website or engaging our services." },
        ],
    },
    {
        id: "business-overview",
        title: "2. Business Overview",
        blocks: [
            { type: "p", text: "AB VIP Risk Management provides professional security and risk-management services, which may include:" },
            {
                type: "list",
                items: [
                    "Close protection and personal security.",
                    "Executive and individual security support.",
                    "Asset protection.",
                    "Secure transportation coordination.",
                    "Travel security and risk-management support.",
                    "Security consultancy and operational planning.",
                    "Other associated security services agreed with clients.",
                ],
            },
            { type: "p", text: "The availability and scope of services depend on operational requirements, location, personnel availability, applicable legislation and any specific agreement entered into with the client." },
        ],
    },
    {
        id: "website-use",
        title: "3. Website Use",
        blocks: [
            { type: "p", text: "Visitors may use this website for lawful purposes, including:" },
            {
                type: "list",
                items: [
                    "Obtaining information about our services.",
                    "Submitting legitimate business enquiries.",
                    "Requesting consultations or quotations.",
                    "Communicating with AB VIP Risk Management.",
                ],
            },
            { type: "p", text: "You agree not to:" },
            {
                type: "list",
                items: [
                    "Use this website for unlawful, fraudulent or malicious purposes.",
                    "Attempt to gain unauthorised access to the website or its systems.",
                    "Interfere with the operation, security or functionality of the website.",
                    "Introduce malicious software or harmful code.",
                    "Submit false, misleading or fraudulent information.",
                    "Copy, reproduce or commercially exploit website content without permission.",
                ],
            },
            { type: "p", text: "We reserve the right to restrict access where misuse or security concerns arise." },
        ],
    },
    {
        id: "enquiries-and-quotations",
        title: "4. Enquiries and Quotations",
        blocks: [
            { type: "p", text: "Submitting an enquiry through our website, email or other communication channels does not automatically create a contractual relationship." },
            { type: "p", text: "Any quotation or service proposal provided by AB VIP Risk Management will be subject to its stated scope, validity period, pricing, availability and any applicable conditions." },
            { type: "p", text: "A binding service agreement will arise only when the relevant terms have been agreed and accepted by the parties." },
            { type: "p", text: "We reserve the right to decline enquiries or proposed engagements where appropriate, including where operational, legal, regulatory or security considerations prevent us from accepting the assignment." },
        ],
    },
    {
        id: "service-agreements",
        title: "5. Service Agreements",
        blocks: [
            { type: "p", text: "Specific security assignments may require a separate written service agreement." },
            { type: "p", text: "Such an agreement may include:" },
            {
                type: "list",
                items: [
                    "Description and scope of services.",
                    "Assignment location and duration.",
                    "Personnel and deployment arrangements.",
                    "Agreed fees and payment schedules.",
                    "Client responsibilities.",
                    "Cancellation and rescheduling arrangements.",
                    "Confidentiality requirements.",
                    "Insurance and liability provisions.",
                    "Any assignment-specific operational conditions.",
                ],
            },
            { type: "p", text: "Where a separate written agreement has been signed, its specific provisions will govern the relevant assignment. These website terms will continue to apply to website use and other matters not expressly superseded by the service agreement." },
        ],
    },
    {
        id: "client-responsibilities",
        title: "6. Client Responsibilities",
        blocks: [
            { type: "p", text: "Clients engaging our services are responsible for:" },
            {
                type: "list",
                items: [
                    "Providing accurate and complete information relevant to the assignment.",
                    "Clearly communicating their requirements.",
                    "Disclosing relevant operational risks and material changes.",
                    "Providing lawful access to agreed premises or locations.",
                    "Obtaining any permissions, authorisations or consents within their control.",
                    "Cooperating with reasonable security and operational procedures.",
                    "Making payments in accordance with agreed contractual terms.",
                ],
            },
            { type: "p", text: "Clients must not request or encourage services that would involve unlawful conduct." },
            { type: "p", text: "We reserve the right to suspend or decline an assignment if continuing would create an unlawful or unacceptable operational risk." },
        ],
    },
    {
        id: "professional-standards",
        title: "7. Professional Standards and Legal Compliance",
        blocks: [
            { type: "p", text: "AB VIP Risk Management will provide services in accordance with applicable laws and regulations relevant to the agreed assignment." },
            { type: "p", text: "Where the Private Security Industry Act 2001 and associated Security Industry Authority (SIA) requirements apply, relevant licensing and regulatory requirements must be observed." },
            { type: "p", text: "Any personnel performing licensable activities must hold the appropriate authorisation where legally required." },
            { type: "p", text: "All personnel are expected to operate within the limits of their lawful authority and the agreed scope of their assignment." },
            { type: "p", text: "Nothing in these terms authorises any person to use unlawful force, exercise police powers or undertake activities beyond their legal authority." },
            { type: "p", text: "For international assignments, applicable local laws and regulatory requirements must also be respected." },
        ],
    },
    {
        id: "fees-and-payments",
        title: "8. Fees and Payments",
        blocks: [
            { type: "p", text: "Fees, payment terms and any additional expenses will be communicated and agreed before the commencement of an assignment." },
            { type: "p", text: "Depending on the engagement, fees may be based on:" },
            {
                type: "list",
                items: [
                    "Hourly rates.",
                    "Daily rates.",
                    "Minimum booking periods.",
                    "Assignment duration.",
                    "Travel and accommodation requirements.",
                    "Additional personnel or specialist operational requirements.",
                    "Other agreed expenses.",
                ],
            },
            { type: "p", text: "Invoices must be settled within the payment period stated in the relevant quotation or service agreement." },
            { type: "p", text: "Any additional charges must be agreed or otherwise properly authorised under the applicable agreement." },
            { type: "p", text: "Where payment is overdue, we may exercise any rights available under the applicable contract and UK law." },
        ],
    },
    {
        id: "cancellations-and-changes",
        title: "9. Cancellations and Changes",
        blocks: [
            { type: "p", text: "Cancellation, rescheduling and variation arrangements will be governed by the applicable service agreement or accepted quotation." },
            { type: "p", text: "Where no separate cancellation arrangement has been agreed, the parties will discuss reasonable arrangements having regard to the work undertaken, costs incurred and applicable legal obligations." },
            { type: "p", text: "Any cancellation charges must be transparent, proportionate and legally enforceable." },
            { type: "p", text: "For consumer bookings, applicable statutory cancellation rights will be respected, including any rights arising under the Consumer Contracts Regulations 2013." },
            { type: "p", text: "Where a service is scheduled to begin during a statutory cancellation period, any request for early commencement and any applicable legal requirements must be handled expressly and lawfully." },
        ],
    },
    {
        id: "confidentiality",
        title: "10. Confidentiality",
        blocks: [
            { type: "p", text: "AB VIP Risk Management recognises the importance of confidentiality in professional security engagements." },
            { type: "p", text: "We will take reasonable measures to protect confidential client information received during an assignment or business relationship." },
            { type: "p", text: "Clients are also expected to respect the confidentiality of our proprietary information, operational documentation, personnel information and commercially sensitive material." },
            { type: "p", text: "Confidentiality obligations do not prevent disclosures required by law, court order, regulatory authority or other applicable legal obligation." },
            { type: "p", text: "Any additional confidentiality requirements may be agreed in a separate non-disclosure agreement or service contract." },
        ],
    },
    {
        id: "intellectual-property",
        title: "11. Intellectual Property",
        blocks: [
            { type: "p", text: "Unless otherwise stated, the content of this website, including text, branding, logos, graphics, design elements and original materials, is owned by or licensed to AB VIP Risk Management." },
            { type: "p", text: "You may view and use the website for personal or legitimate business reference." },
            { type: "p", text: "You must not reproduce, distribute, modify, publish or commercially exploit website content without prior written permission, except where permitted by applicable law." },
        ],
    },
    {
        id: "website-availability",
        title: "12. Website Availability and Information",
        blocks: [
            { type: "p", text: "We aim to ensure that the website remains accessible and that published information is accurate and up to date." },
            { type: "p", text: "However, we do not guarantee uninterrupted availability or that the website will always be free from errors, technical interruptions or security vulnerabilities." },
            { type: "p", text: "Website content is provided for general informational purposes and does not constitute a binding offer, security assessment, legal advice or guarantee of service availability." },
            { type: "p", text: "Any specific service arrangements must be confirmed separately." },
        ],
    },
    {
        id: "limitation-of-liability",
        title: "13. Limitation of Liability",
        blocks: [
            { type: "p", text: "Nothing in these Terms of Service excludes or limits liability where such exclusion or limitation would be unlawful." },
            { type: "p", text: "In particular, nothing in these terms excludes or limits liability for:" },
            {
                type: "list",
                items: [
                    "Death or personal injury resulting from negligence.",
                    "Fraud or fraudulent misrepresentation.",
                    "Breach of statutory rights that cannot legally be excluded.",
                    "Any other liability that cannot be excluded or restricted under applicable law.",
                ],
            },
            { type: "p", text: "Subject to the above, and to the extent permitted by law, AB VIP Risk Management shall not be liable for indirect or consequential losses arising solely from the use of this website." },
            { type: "p", text: "For individual service engagements, any applicable liability provisions will be addressed in the relevant service agreement and must comply with applicable law." },
            { type: "p", text: "Nothing in these terms guarantees that any security service can eliminate all risks, prevent every incident or provide absolute protection against criminal activity or unforeseen events." },
        ],
    },
    {
        id: "third-party-services",
        title: "14. Third-Party Services and External Links",
        blocks: [
            { type: "p", text: "Our website may contain links to third-party websites, platforms or services." },
            { type: "p", text: "These links are provided for convenience and informational purposes." },
            { type: "p", text: "We do not control external websites and accept no responsibility for their content, availability or independent privacy practices." },
            { type: "p", text: "Accessing third-party websites is at your own discretion and subject to their respective terms." },
        ],
    },
    {
        id: "suspension-and-termination",
        title: "15. Suspension and Termination",
        blocks: [
            { type: "p", text: "We reserve the right to restrict or suspend access to our website where reasonably necessary for security, maintenance, legal compliance or prevention of misuse." },
            { type: "p", text: "Any termination or suspension of a contracted security assignment will be governed by the relevant service agreement and applicable law." },
            { type: "p", text: "Nothing in this section removes any contractual or statutory rights held by either party." },
        ],
    },
    {
        id: "changes",
        title: "16. Changes to These Terms",
        blocks: [
            { type: "p", text: "We may update these Terms of Service from time to time to reflect changes in our business, website functionality or applicable legal requirements." },
            { type: "p", text: "Updated terms will be published on this page with a revised effective date." },
            { type: "p", text: "Your continued use of the website after an update does not automatically mean that new contractual terms have been agreed for an existing service engagement." },
        ],
    },
    {
        id: "governing-law",
        title: "17. Governing Law and Jurisdiction",
        blocks: [
            { type: "p", text: "These Terms of Service are governed by the laws of England and Wales, unless applicable mandatory legal provisions require otherwise." },
            { type: "p", text: "The courts of England and Wales shall have jurisdiction over disputes arising from these terms, subject to any mandatory jurisdictional rights applicable to consumers or other parties under relevant law." },
            { type: "p", text: "Where services are delivered internationally, applicable local laws and regulatory requirements may also apply to the relevant assignment." },
        ],
    },
    {
        id: "contact",
        title: "18. Contact Information",
        blocks: [
            { type: "p", text: "For questions regarding these Terms of Service, website use, service enquiries or contractual matters, please contact:" },
            {
                type: "contact",
                lines: [
                    <strong>AB VIP Risk Management</strong>,
                    <><strong>Website:</strong> <SiteLink /></>,
                    <><strong>Email:</strong> <EmailLink /></>,
                ],
            },
        ],
    },
];

export default function TermsOfService() {
    return (
        <LegalPageLayout
            seo={pageSeo.terms}
            icon={FileText}
            title="Terms of Service"
            meta={[
                { label: "Business", value: "AB VIP Risk Management" },
                { label: "Contact", value: <EmailLink /> },
                { label: "Effective date", value: <time dateTime="2026-12-17">17 December 2026</time> },
            ]}
            sections={sections}
            closingNote="End of Terms of Service."
        />
    );
}
