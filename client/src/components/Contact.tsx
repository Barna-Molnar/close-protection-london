import ContactForm from "@/components/ContactForm";
import { config } from "@/config";

export default function Contact() {
    const { title, intro, hotlineLabel, details } = config.contact;
    const { phone, phoneHref } = config.contactDetails;

    return (
        <section className="sec contact" id="contact" aria-labelledby="contact-title">
            <div className="wrap grid">
                <div>
                    <h2 className="h2" id="contact-title">{title}</h2>
                    <p className="intro" style={{ marginTop: 28 }}>{intro}</p>
                    <div className="hotline">
                        <span>{hotlineLabel}</span>
                        <a href={phoneHref}>{phone}</a>
                    </div>
                    <div className="details">
                        {details.map((d) => (
                            <div key={d.label}>
                                <span>{d.label}</span>
                                {d.href ? <a href={d.href}>{d.value}</a> : d.value}
                            </div>
                        ))}
                    </div>
                </div>
                <ContactForm />
            </div>
        </section>
    );
}
