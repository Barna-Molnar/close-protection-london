import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import type { PageSeo } from "@/config/seo";

// ---- Content model --------------------------------------------------------

export type LegalBlock =
    | { type: "p"; text: ReactNode }
    | { type: "list"; items: ReactNode[] }
    | { type: "subheading"; text: string }
    | { type: "terms"; items: { term: string; text: string }[] }
    | { type: "contact"; lines: ReactNode[] };

export type LegalSection = {
    id: string;
    title: string;
    blocks: LegalBlock[];
};

export type LegalMetaItem = { label: string; value: ReactNode };

// ---- Rendering ------------------------------------------------------------

function Block({ block }: { block: LegalBlock }) {
    switch (block.type) {
        case "p":
            return <p>{block.text}</p>;
        case "subheading":
            return <h3>{block.text}</h3>;
        case "list":
            return (
                <ul>
                    {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        case "terms":
            return (
                <dl>
                    {block.items.map((item) => (
                        <div key={item.term}>
                            <dt>{item.term}</dt>
                            <dd>{item.text}</dd>
                        </div>
                    ))}
                </dl>
            );
        case "contact":
            return (
                <address>
                    {block.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                    ))}
                </address>
            );
    }
}

type LegalPageLayoutProps = {
    seo: PageSeo;
    title: string;
    meta: LegalMetaItem[];
    sections: LegalSection[];
    closingNote?: string;
};

export default function LegalPageLayout({ seo, title, meta, sections, closingNote }: LegalPageLayoutProps) {
    return (
        <>
            <SEO title={seo.title} description={seo.description} canonicalPath={seo.path} />
            <a className="skip-link" href="#main">Skip to content</a>
            <Navigation variant="solid" />

            <main id="main">
                <div className="doc-head">
                    <div className="wrap">
                        <h1>{title}</h1>
                        <dl className="doc-meta">
                            {meta.map((item) => (
                                <div key={item.label}>
                                    <dt>{item.label}</dt>
                                    <dd>{item.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className="doc-body">
                    <div className="wrap doc-layout">
                        <nav aria-label="Contents" className="doc-toc">
                            <h2>Contents</h2>
                            <ol>
                                {sections.map((section) => (
                                    <li key={section.id}>
                                        <a href={`#${section.id}`}>{section.title}</a>
                                    </li>
                                ))}
                            </ol>
                        </nav>

                        <div className="doc-sections">
                            {sections.map((section) => (
                                <section key={section.id} id={section.id} className="doc-section">
                                    <h2>{section.title}</h2>
                                    {section.blocks.map((block, i) => (
                                        <Block key={i} block={block} />
                                    ))}
                                </section>
                            ))}
                            {closingNote && <p className="doc-close">{closingNote}</p>}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

// Links inside legal text: a darkened brass (4.7:1 on stone, WCAG AA) and underlined,
// so they don't rely on colour alone.
export const legalLinkClass = "doc-link";

// Small helpers for links inside legal text
export const EmailLink = () => (
    <a href="mailto:info@abvip.co.uk" className={legalLinkClass}>
        info@abvip.co.uk
    </a>
);

export const SiteLink = () => (
    <a href="https://www.abvip.co.uk" className={legalLinkClass}>
        www.abvip.co.uk
    </a>
);
