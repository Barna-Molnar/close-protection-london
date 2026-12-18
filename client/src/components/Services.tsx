import ResponsiveImage from "@/components/ResponsiveImage";
import { config } from "@/config";

export default function Services() {
    const { title, intro, image, caption, items } = config.services;

    return (
        <section className="sec services" id="services" aria-labelledby="services-title">
            <div className="wrap">
                <div className="head">
                    <h2 className="h2" id="services-title">{title}</h2>
                    <p className="intro">{intro}</p>
                </div>
                <div className="svc">
                    <figure>
                        <ResponsiveImage image={image} sizes="(max-width: 760px) 100vw, 1200px" />
                        <figcaption>{caption}</figcaption>
                    </figure>
                    <ol>
                        {items.map((s) => (
                            <li key={s.title}>
                                <h3>{s.title}</h3>
                                <p>{s.description}</p>
                                <p className="for">{s.audience}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
