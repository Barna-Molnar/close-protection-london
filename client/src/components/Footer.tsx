import Logo from "@/components/Logo";
import { config } from "@/config";

export default function Footer({ onHome = false }: { onHome?: boolean }) {
    const { columns, legalLinks } = config.footer;
    const { phone, phoneHref, email, location } = config.contactDetails;
    // On the homepage, keep section links in-page ("#about") so they scroll without a reload.
    const href = (h: string) => (onHome && h.startsWith("/#") ? h.slice(1) : h);
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="wrap">
                <div className="row">
                    <Logo href={onHome ? "#top" : "/"} />
                    <div className="cols">
                        {columns.map((col) => (
                            <div key={col.title}>
                                <h2>{col.title}</h2>
                                {col.links.map((l) => (
                                    <a key={l.label} href={href(l.href)}>
                                        {l.label}
                                    </a>
                                ))}
                            </div>
                        ))}
                        <div>
                            <h2>Contact</h2>
                            <a href={phoneHref}>{phone}</a>
                            <a href={`mailto:${email}`}>{email}</a>
                            <span>{location}</span>
                        </div>
                    </div>
                </div>
                <div className="legal">
                    <span>
                        © {year} {config.meta.businessName}
                    </span>
                    <nav aria-label="Legal">
                        {legalLinks.map((l) => (
                            <a key={l.href} href={l.href}>
                                {l.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
