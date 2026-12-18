import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;

// Pages are prerendered to static HTML at build time (see scripts/prerender.mjs) so search
// engines can index them. Hydrate that markup when present; otherwise render from scratch (dev).
if (container.hasChildNodes()) {
    hydrateRoot(container, <App />);
} else {
    createRoot(container).render(<App />);
}
