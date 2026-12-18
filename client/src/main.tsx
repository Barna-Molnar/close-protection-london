import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;

// Pages are prerendered to static HTML at build time (see scripts/prerender.mjs) so search
// engines can index them. Hydrate that markup only when it was rendered for this URL: hosts
// serve the homepage HTML for unknown paths, and hydrating the 404 page over it would fail.
const path = window.location.pathname.replace(/(\/index)?\.html$/, "").replace(/\/+$/, "") || "/";
// e.g. /privacy-policy.html → /privacy-policy, so the router (and canonical URL) match.
if (path !== window.location.pathname) {
    window.history.replaceState(null, "", path + window.location.search + window.location.hash);
}
if (container.hasChildNodes() && container.dataset.prerendered === path) {
    hydrateRoot(container, <App />);
} else {
    container.replaceChildren();
    createRoot(container).render(<App />);
}
