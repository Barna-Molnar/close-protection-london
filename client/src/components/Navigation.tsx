import Logo from "@/components/Logo";
import { config } from "@/config";

type NavigationProps = {
    /** "overlay": transparent over the homepage hero. "solid": racing-green bar for pages without a hero. */
    variant?: "overlay" | "solid";
};

export default function Navigation({ variant = "overlay" }: NavigationProps) {
    const { items, lineLabel, mobileCallLabel } = config.navigation;
    const { phone, phoneHref } = config.contactDetails;
    const onHome = variant === "overlay";
    const prefix = onHome ? "" : "/";

    return (
        <header className={`top${onHome ? "" : " solid"}`}>
            <div className="wrap">
                <Logo href={onHome ? "#top" : "/"} />
                <nav className="nav-main" aria-label="Main">
                    {items.map((item) => (
                        <a key={item.id} href={`${prefix}#${item.id}`}>
                            {item.label}
                        </a>
                    ))}
                </nav>
                <div className="line">
                    <span>{lineLabel}</span>
                    {/* Desktop shows the number, mobile a "Call" button; the other part stays
                        visually hidden so the accessible name is always "Call +44 …". */}
                    <a href={phoneHref}>
                        <span className="call">{mobileCallLabel} </span>
                        <span className="num">{phone}</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
