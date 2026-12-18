import ResponsiveImage from "@/components/ResponsiveImage";
import { config } from "@/config";

export default function About() {
    const { title, lead, paragraphs, image, credentials, figures } = config.about;

    return (
        <section className="about" id="about" aria-labelledby="about-title">
            <div className="img">
                <ResponsiveImage image={image} sizes="(max-width: 760px) 100vw, 1280px" />
            </div>
            <div className="txt">
                <h2 className="h2" id="about-title">{title}</h2>
                <p className="first">{lead}</p>
                {paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                ))}
                <ul className="creds" aria-label="Credentials">
                    {credentials.map((c) => (
                        <li key={c}>{c}</li>
                    ))}
                </ul>
                <div className="figures">
                    {figures.map((f) => (
                        <div key={f.label}>
                            <strong>{f.value}</strong>
                            <span>{f.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
