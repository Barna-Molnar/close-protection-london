// Cloudflare Worker (Workers + static assets): serves dist/ and handles POST /api/contact.
// Configured by wrangler.jsonc. Settings: see FORM-SETUP.md.
import { handleContact, type ContactEnv } from "../server/contact.js";

interface Env extends ContactEnv {
    ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url);
        if (url.pathname === "/api/contact") return handleContact(request, env);
        // Anything else is a static file (or the 404 page).
        return env.ASSETS.fetch(request);
    },
};
