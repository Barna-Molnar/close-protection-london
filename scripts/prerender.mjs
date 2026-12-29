// Post-build step: renders every public route to its own static HTML file in dist/
// (e.g. dist/privacy-policy/index.html) with page-specific <title>, description,
// canonical and Open Graph tags, so search engines get real content without running JS.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, pageSeo, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const escapeAttr = (value) =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function replaceOrFail(html, pattern, replacement, label) {
    if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in dist/index.html`);
    return html.replace(pattern, replacement);
}

for (const page of Object.values(pageSeo)) {
    const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;
    const title = escapeAttr(page.title);
    const description = escapeAttr(page.description);

    let html = template;
    html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "<title>");
    html = replaceOrFail(html, /<meta name="title"[^>]*>/, `<meta name="title" content="${title}" />`, "meta title");
    html = replaceOrFail(html, /<meta name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`, "meta description");
    html = replaceOrFail(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, "canonical");
    html = replaceOrFail(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`, "og:url");
    html = replaceOrFail(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`, "og:title");
    html = replaceOrFail(html, /<meta property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${description}" />`, "og:description");
    html = replaceOrFail(html, /<meta name="twitter:url"[^>]*>/, `<meta name="twitter:url" content="${url}" />`, "twitter:url");
    html = replaceOrFail(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`, "twitter:title");
    html = replaceOrFail(html, /<meta name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${description}" />`, "twitter:description");
    // Only the homepage has the hero photo; don't make other pages download it.
    if (page.path !== "/") {
        html = replaceOrFail(html, /\s*<link rel="preload" as="image"[^>]*data-hero-preload[\s\S]*?\/>/, "", "hero preload");
    }
    html = replaceOrFail(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered="${page.path}">${render(page.path)}</div>`, "root div");

    const outFile = page.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, page.path.replace(/^\//, ""), "index.html");
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    console.log(`prerendered ${page.path} -> ${path.relative(root, outFile)}`);

    // Also write e.g. dist/privacy-policy.html: static hosts differ in whether they map
    // "/privacy-policy" to "privacy-policy/index.html" or "privacy-policy.html".
    if (page.path !== "/") {
        const flatFile = path.join(distDir, `${page.path.replace(/^\//, "")}.html`);
        fs.writeFileSync(flatFile, html);
        console.log(`prerendered ${page.path} -> ${path.relative(root, flatFile)}`);
    }
}

// 404 page: Vercel and Cloudflare serve dist/404.html with a real 404 status for unknown URLs
// (without it, Cloudflare treats the site as a single-page app and returns the homepage with 200).
{
    const title = "Page not found | AB VIP Risk Management";
    let html = template;
    html = replaceOrFail(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "<title>");
    html = replaceOrFail(html, /<meta name="title"[^>]*>/, `<meta name="title" content="${title}" />`, "meta title");
    html = replaceOrFail(html, /<meta name="robots"[^>]*>/, `<meta name="robots" content="noindex, follow" />`, "robots");
    html = html.replace(/\s*<meta name="googlebot"[^>]*>/, "");
    html = replaceOrFail(html, /\s*<link rel="canonical"[^>]*>/, "", "canonical");
    html = replaceOrFail(html, /\s*<link rel="preload" as="image"[^>]*data-hero-preload[\s\S]*?\/>/, "", "hero preload");
    html = replaceOrFail(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered="404">${render("/404")}</div>`, "root div");
    fs.writeFileSync(path.join(distDir, "404.html"), html);
    console.log("prerendered 404 -> dist/404.html");
}

// Stamp the sitemap with the build date so lastmod reflects the latest deploy.
const sitemapFile = path.join(distDir, "sitemap.xml");
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
    sitemapFile,
    fs.readFileSync(sitemapFile, "utf-8").replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`)
);
console.log(`sitemap lastmod -> ${today}`);

fs.rmSync(ssrDir, { recursive: true, force: true });
