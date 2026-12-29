import { useState, type ChangeEvent, type FormEvent } from "react";
import { config } from "@/config";

// Where enquiries go: the /api/contact function (Vercel: api/contact.ts, Cloudflare: worker/index.ts
// or functions/api/contact.ts; see FORM-SETUP.md). To post somewhere else, set VITE_FORM_ENDPOINT at
// build time. Set it to "mailto" to skip the function and open a pre-filled email instead.
const configured = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const ENDPOINT: string | undefined = configured === "mailto" ? undefined : configured || "/api/contact";

type Values = { name: string; contact: string; service: string; when: string; message: string; company: string };
type Errors = Partial<Record<"name" | "contact", string>>;
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const looksLikePhone = (v: string) => /^[+()\d\s.-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;

function validate(v: Values): Errors {
    const errors: Errors = {};
    if (!v.name.trim()) errors.name = "Please enter your name.";
    const c = v.contact.trim();
    if (!c) errors.contact = "Please give us a phone number or email address.";
    else if (!EMAIL_RE.test(c) && !looksLikePhone(c))
        errors.contact = "That doesn't look like a phone number or email address.";
    return errors;
}

function mailtoHref(v: Values) {
    const { email } = config.contactDetails;
    const body = [
        `Name: ${v.name}`,
        `Phone or email: ${v.contact}`,
        `Service: ${v.service}`,
        v.when && `When: ${v.when}`,
        v.message && `\n${v.message}`,
    ]
        .filter(Boolean)
        .join("\n");
    return `mailto:${email}?subject=${encodeURIComponent("Call back request")}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
    const { form } = config.contact;
    const { phone, phoneHref, email } = config.contactDetails;

    const [values, setValues] = useState<Values>({
        name: "",
        contact: "",
        service: form.serviceOptions[0],
        when: "",
        message: "",
        company: "", // honeypot
    });
    const [errors, setErrors] = useState<Errors>({});
    const [submitted, setSubmitted] = useState(false);
    const [status, setStatus] = useState<Status>("idle");

    const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const next = { ...values, [e.target.name]: e.target.value };
        setValues(next);
        // After the first submit attempt, re-validate as the user corrects fields.
        if (submitted) setErrors(validate(next));
    };

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        const found = validate(values);
        setErrors(found);
        if (found.name || found.contact) {
            const first = found.name ? "cb-name" : "cb-contact";
            document.getElementById(first)?.focus();
            return;
        }

        // Bots fill every field; quietly pretend it worked.
        if (values.company) {
            setStatus("sent");
            return;
        }

        if (!ENDPOINT) {
            window.location.href = mailtoHref(values);
            setStatus("mailto");
            return;
        }

        setStatus("sending");
        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    name: values.name.trim(),
                    contact: values.contact.trim(),
                    service: values.service,
                    when: values.when.trim(),
                    message: values.message.trim(),
                    company: values.company, // honeypot, also checked on the server
                }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    if (status === "sent" || status === "mailto") {
        return (
            <div className="form">
                <h3 id="form-title">{form.title}</h3>
                <div className="status status-done" role="status">
                    {status === "sent" ? (
                        <p>{form.successMessage}</p>
                    ) : (
                        <>
                            <p>Your email app should now open with your request filled in. Please press send.</p>
                            <p>
                                If nothing opened, email <a href={`mailto:${email}`}>{email}</a> or call{" "}
                                <a href={phoneHref}>{phone}</a>.
                            </p>
                        </>
                    )}
                </div>
            </div>
        );
    }

    const fieldProps = (id: "name" | "contact") => ({
        "aria-invalid": errors[id] ? true : undefined,
        "aria-describedby": errors[id] ? `cb-${id}-err` : undefined,
    });

    return (
        <form className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
            <h3 id="form-title">{form.title}</h3>
            <p className="note">{form.note}</p>
            <div className="fields">
                <div>
                    <label htmlFor="cb-name">Your name</label>
                    <input
                        id="cb-name"
                        name="name"
                        autoComplete="name"
                        placeholder="Full name"
                        required
                        value={values.name}
                        onChange={onChange}
                        {...fieldProps("name")}
                    />
                    {errors.name && <span className="err" id="cb-name-err">{errors.name}</span>}
                </div>
                <div>
                    <label htmlFor="cb-contact">Phone or email</label>
                    <input
                        id="cb-contact"
                        name="contact"
                        autoComplete="on"
                        placeholder="How should we reach you?"
                        required
                        value={values.contact}
                        onChange={onChange}
                        {...fieldProps("contact")}
                    />
                    {errors.contact && <span className="err" id="cb-contact-err">{errors.contact}</span>}
                </div>
                <div>
                    <label htmlFor="cb-service">What do you need?</label>
                    <select id="cb-service" name="service" value={values.service} onChange={onChange}>
                        {form.serviceOptions.map((o) => (
                            <option key={o}>{o}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="cb-when">When</label>
                    <input id="cb-when" name="when" placeholder="Dates, or ongoing" value={values.when} onChange={onChange} />
                </div>
                <div className="full">
                    <label htmlFor="cb-message">Anything else we should know</label>
                    <textarea
                        id="cb-message"
                        name="message"
                        placeholder="Locations, number of people, any specific concerns"
                        value={values.message}
                        onChange={onChange}
                    />
                </div>
                <div className="hp" aria-hidden="true">
                    <label htmlFor="cb-company">Company (leave blank)</label>
                    <input id="cb-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
                </div>
            </div>
            {status === "error" && (
                <p className="status" role="alert">
                    {form.errorMessage} <a href={phoneHref}>{phone}</a> or email <a href={`mailto:${email}`}>{email}</a>.
                </p>
            )}
            <button className="btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : form.submitLabel}
            </button>
            <p className="small">{form.confidentiality}</p>
        </form>
    );
}
