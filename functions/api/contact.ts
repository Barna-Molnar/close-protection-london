// Cloudflare Pages Function: POST /api/contact
// Only used if the site is deployed as a Cloudflare *Pages* project (not Workers). See FORM-SETUP.md.
import { handleContact, type ContactEnv } from "../../server/contact.js";

export const onRequest = (context: { request: Request; env: ContactEnv }) =>
    handleContact(context.request, context.env);
