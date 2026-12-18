import { useEffect, useLayoutEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useScrollToSection, type SectionId } from '@/hooks/useScrollToSection';
import { pageSeo } from "@/config/seo";

const SECTION_IDS: SectionId[] = ["home", "services", "about", "contact"];

// useLayoutEffect in the browser; plain useEffect while prerendering (avoids React's SSR warning).
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Home() {
    const { refs, scrollToSection } = useScrollToSection();

    // Support links such as "/#about" coming from other pages (e.g. the legal pages).
    // useLayoutEffect runs before the browser paints, so the hero never flashes before the jump.
    // (In production the browser usually already jumped natively thanks to the prerendered HTML.)
    useIsomorphicLayoutEffect(() => {
        const hash = window.location.hash.replace("#", "") as SectionId;
        if (SECTION_IDS.includes(hash)) {
            refs[hash].current?.scrollIntoView({ block: "start" });
        }
    }, []);

    return (
        <div className="min-h-screen">
            <SEO
                title={pageSeo.home.title}
                description={pageSeo.home.description}
                canonicalPath={pageSeo.home.path}
            />
            <Navigation scrollToSection={scrollToSection} />
            <Hero sectionRef={refs.home} scrollToSection={scrollToSection} />
            <Services sectionRef={refs.services} />
            <About sectionRef={refs.about} />
            <Contact sectionRef={refs.contact} />
            <Footer scrollToSection={scrollToSection}/>
        </div>
    );
}
