import { config } from "@/config";

export default function Approach() {
    const { title, intro, steps } = config.approach;

    return (
        <section className="sec approach" id="approach" aria-labelledby="approach-title">
            <div className="wrap">
                <div className="head">
                    <h2 className="h2" id="approach-title">{title}</h2>
                    <p className="intro">{intro}</p>
                </div>
                <ol className="steps">
                    {steps.map((step, i) => (
                        <li className="step" key={step.title}>
                            <div className="n" aria-hidden="true">{i + 1}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
