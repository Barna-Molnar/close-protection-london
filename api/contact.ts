// Vercel Function: POST /api/contact
// Vercel turns every file in the root /api folder into a function. Settings: see FORM-SETUP.md.
import { handleContact, type ContactEnv } from "../server/contact.js";

export default {
    fetch(request: Request) {
        return handleContact(request, process.env as ContactEnv);
    },
};
