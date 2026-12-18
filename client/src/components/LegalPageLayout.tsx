import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import type { PageSeo } from "@/config/seo";
import type { LucideIcon } from "lucide-react";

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
            return <p className="leading-relaxed">{block.text}</p>;
        case "subheading":
            return <h3 className="text-lg font-semibold pt-2">{block.text}</h3>;
        case "list":
            return (
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground marker:text-primary">
                    {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            );
        case "terms":
            return (
                <dl className="space-y-3">
                    {block.items.map((item) => (
                        <div key={item.term}>
                            <dt className="font-semibold">{item.term}</dt>
                            <dd className="text-muted-foreground leading-relaxed">{item.text}</dd>
                        </div>
                    ))}
                </dl>
            );
        case "contact":
            return (
                <address className="not-italic bg-muted/30 p-4 rounded-lg space-y-1">
                    {block.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                    ))}
                </address>
            );
    }
}

// Smooth-scroll to a section from the table of contents, keeping the #hash in the URL
// so sections stay linkable. Honours the user's "reduce motion" OS setting.
function scrollToSectionSmoothly(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
}

type LegalPageLayoutProps = {
    seo: PageSeo;
    icon: LucideIcon;
    title: string;
    meta: LegalMetaItem[];
    sections: LegalSection[];
    closingNote?: string;
};

export default function LegalPageLayout({ seo, icon: Icon, title, meta, sections, closingNote }: LegalPageLayoutProps) {
    return (
        <div className="min-h-screen bg-background">
            <SEO title={seo.title} description={seo.description} canonicalPath={seo.path} />
            <Navigation />

            <main>
                {/* Page header (pt-16 clears the fixed navigation bar) */}
                <header className="pt-16 bg-muted/30 border-b border-border">
                    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                        <div className="flex items-center gap-3 mb-6">
                            <Icon className="h-8 w-8 md:h-10 md:w-10 text-primary shrink-0" aria-hidden="true" />
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                            {meta.map((item) => (
                                <div key={item.label} className="flex gap-2">
                                    <dt className="font-semibold">{item.label}:</dt>
                                    <dd className="text-muted-foreground">{item.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </header>

                <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
                    {/* Table of contents */}
                    <nav aria-label="Contents" className="mb-10">
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-semibold tracking-tight">Contents</h2>
                            </CardHeader>
                            <CardContent>
                                <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                                    {sections.map((section) => (
                                        <li key={section.id}>
                                            <a
                                                href={`#${section.id}`}
                                                onClick={(e) => scrollToSectionSmoothly(e, section.id)}
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                {section.title}
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </CardContent>
                        </Card>
                    </nav>

                    <div className="space-y-8">
                        {sections.map((section) => (
                            <section key={section.id} id={section.id} className="scroll-mt-24">
                                <Card>
                                    <CardHeader>
                                        <h2 className="text-2xl font-semibold leading-tight tracking-tight">
                                            {section.title}
                                        </h2>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {section.blocks.map((block, i) => (
                                            <Block key={i} block={block} />
                                        ))}
                                    </CardContent>
                                </Card>
                            </section>
                        ))}
                    </div>

                    {closingNote && (
                        <p className="mt-10 text-center text-sm text-muted-foreground">{closingNote}</p>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

// Links inside legal text. In light mode the brand gold is too pale to read on the cream
// cards (1.8:1), so use a darker gold there (4.7:1, WCAG AA) and underline links so they
// don't rely on colour alone. Dark mode keeps the brand gold, which already contrasts well.
export const legalLinkClass =
    "text-[hsl(45_75%_30%)] dark:text-primary underline underline-offset-2 decoration-1 hover:decoration-2";

// Small helpers for links inside legal text
export const EmailLink = () => (
    <a href="mailto:info@abvip.co.uk" className={legalLinkClass}>
        info@abvip.co.uk
    </a>
);

export const SiteLink = () => (
    <a href="https://www.abvip.co.uk" className={legalLinkClass}>
        https://abvip.co.uk
    </a>
);
