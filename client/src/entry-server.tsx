// Build-time entry used only by scripts/prerender.mjs to render each route to static HTML.
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { pageSeo, SITE_URL } from "./config/seo";

export { pageSeo, SITE_URL };

export function render(path: string): string {
    return renderToString(
        <Router ssrPath={path}>
            <App />
        </Router>
    );
}
