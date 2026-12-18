import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function NotFound() {
    return (
        <>
            <SEO
                title="Page not found | AB VIP Risk Management"
                description="The page you are looking for cannot be found."
                canonicalPath="/404"
                robots="noindex, follow"
            />
            <Navigation variant="solid" />
            <main id="main" className="nf">
                <div className="wrap">
                    <h1>Page not found</h1>
                    <p className="intro">The page you are looking for does not exist or has been moved.</p>
                    <a className="btn" href="/">Return to the homepage</a>
                </div>
            </main>
            <Footer />
        </>
    );
}
