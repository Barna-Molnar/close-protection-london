import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { pageSeo } from "@/config/seo";

export default function Home() {
    // Links such as "/#about" from other pages: the browser jumps natively on the prerendered
    // HTML, but in dev (client-only render) the section doesn't exist yet, so jump once mounted.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, []);

    return (
        <div id="top">
            <SEO title={pageSeo.home.title} description={pageSeo.home.description} canonicalPath={pageSeo.home.path} />
            <a className="skip-link" href="#main">Skip to content</a>
            <Navigation />
            <main id="main">
                <Hero />
                <Services />
                <Approach />
                <About />
                <Contact />
            </main>
            <Footer onHome />
        </div>
    );
}
