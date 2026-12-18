import ResponsiveImage from "@/components/ResponsiveImage";
import { config } from "@/config";

export default function Hero() {
    const { title, lede, primaryCta, secondaryCtaPrefix, image, credentials, figures } = config.hero;
    const { phone, phoneHref } = config.contactDetails;

    return (
        <section className="hero" aria-labelledby="hero-title">
            <ResponsiveImage image={image} sizes="100vw" className="hero-img" priority />
            <div className="wrap">
                <h1 id="hero-title">{title}</h1>
                <p className="lede">{lede}</p>
                <div className="actions">
                    <a className="btn solid" href="#contact">
                        {primaryCta}
                    </a>
                    <a className="btn ghost" href={phoneHref}>
                        {secondaryCtaPrefix} {phone}
                    </a>
                </div>
                <div className="ledger">
                    {credentials.map((c) => (
                        <div key={c} className="cred">
                            <i className="tick" aria-hidden="true" />
                            {c}
                        </div>
                    ))}
                    <i className="rule" aria-hidden="true" />
                    {figures.map((f) => (
                        <div key={f.label} className="fig">
                            <strong>{f.value}</strong>
                            {f.label}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
