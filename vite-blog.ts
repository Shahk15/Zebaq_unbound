import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { IncomingMessage } from "node:http";
import type { Plugin } from "vite";
import { SITE } from "./src/data/home/site.ts";
import { STATIC_PAGES } from "./vite-pages.ts";
import { niceDate, parseBlocks, parsePost, plain, serializePost, slugify, type Post } from "./src/blog/markdown.ts";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const MAX = 9 * 1024 * 1024;

const readJson = (req: IncomingMessage) =>
    new Promise<Record<string, unknown>>((ok, no) => {
        let size = 0;
        const parts: Buffer[] = [];
        req.on("data", (c: Buffer) => {
            size += c.length;
            if (size > MAX) { no(new Error("That file is too large.")); req.destroy(); return; }
            parts.push(c);
        });
        req.on("end", () => { try { ok(JSON.parse(Buffer.concat(parts).toString("utf8"))); } catch { no(new Error("Could not read the post.")); } });
        req.on("error", no);
    });

/**
 * Two jobs for the blog:
 * 1. While developing on this computer, lets /blog-writer save posts and pictures into the project.
 *    It does not exist in the published site.
 * 2. When building, writes a ready-made HTML file for each post so search engines and AI
 *    assistants that do not run JavaScript can read it.
 */
export function blog(): Plugin {
    let root = process.cwd();
    let out = "dist";
    const posts = (): Post[] => {
        const dir = join(root, "src/content/blog");
        if (!existsSync(dir)) return [];
        return readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => parsePost(f.slice(0, -3), readFileSync(join(dir, f), "utf8")));
    };

    return {
        name: "zebaq-blog",
        configResolved(c) {
            root = c.root;
            out = c.build.outDir;
        },
        configureServer(server) {
            server.middlewares.use("/__blog", async (req, res) => {
                const send = (code: number, data: object) => {
                    res.statusCode = code;
                    res.setHeader("Content-Type", "application/json");
                    res.end(JSON.stringify(data));
                };
                // only this computer, only from the site's own page
                const host = req.headers.host ?? "";
                const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
                const same = req.headers.origin === `http://${host}`;
                if (!local || !same || req.method !== "POST" || !/^application\/json/.test(req.headers["content-type"] ?? "")) return send(403, { error: "Not allowed" });
                try {
                    const b = await readJson(req);
                    const str = (k: string, n = 400) => String(b[k] ?? "").slice(0, n);
                    if (req.url === "/image") {
                        const m = String(b.data ?? "").match(/^data:image\/(webp|png|jpeg);base64,([A-Za-z0-9+/=]+)$/);
                        if (!m) return send(400, { error: "Please choose a JPG, PNG or WebP picture." });
                        const name = `${slugify(str("name", 60)) || "picture"}-${Date.now().toString(36)}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
                        mkdirSync(join(root, "public/images/blog"), { recursive: true });
                        writeFileSync(join(root, "public/images/blog", name), Buffer.from(m[2], "base64"));
                        return send(200, { src: `/images/blog/${name}` });
                    }
                    if (req.url === "/save") {
                        const slug = slugify(str("slug", 90));
                        if (slug.length < 3) return send(400, { error: "Please give the post a title." });
                        const file = join(root, "src/content/blog", `${slug}.md`);
                        if (existsSync(file) && b.editing !== slug) return send(409, { error: "A post with this address already exists. Change the title or the address." });
                        const body = String(b.body ?? "");
                        if (body.trim().length < 20) return send(400, { error: "The post is still empty." });
                        mkdirSync(join(root, "src/content/blog"), { recursive: true });
                        writeFileSync(file, serializePost({
                            title: str("title", 160), description: str("description", 300), date: str("date", 10), category: str("category", 40), author: str("author", 80),
                            cover: str("cover"), coverAlt: str("coverAlt", 200), service: str("service", 60),
                            takeaways: Array.isArray(b.takeaways) ? b.takeaways.map((t) => String(t).slice(0, 200)).slice(0, 6) : [],
                            featured: b.featured === true, draft: b.draft === true, body,
                        }));
                        return send(200, { slug });
                    }
                    send(404, { error: "Unknown request" });
                } catch (e) {
                    send(400, { error: e instanceof Error ? e.message : "Could not save" });
                }
            });
        },
        closeBundle() {
            const dist = join(root, out);
            const index = join(dist, "index.html");
            if (!existsSync(index)) return;
            const html = readFileSync(index, "utf8");
            const page = (path: string, title: string, description: string, image: string, content: string, ld?: object) => {
                const url = `${SITE.url}${path}`;
                const set = (h: string, re: RegExp, v: string) => h.replace(re, (_m, a: string, z: string) => a + esc(v) + z);
                let h = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`);
                h = set(h, /(<meta name="description" content=")[^"]*(")/, description);
                h = set(h, /(<meta property="og:title" content=")[^"]*(")/, title);
                h = set(h, /(<meta property="og:description" content=")[^"]*(")/, description);
                h = set(h, /(<meta property="og:url" content=")[^"]*(")/, url);
                if (image) h = set(h, /(<meta property="og:image" content=")[^"]*(")/, SITE.url + image);
                h = h.includes('rel="canonical"') ? set(h, /(<link rel="canonical" href=")[^"]*(")/, url) : h.replace("</head>", () => `<link rel="canonical" href="${url}">\n</head>`);
                if (ld) h = h.replace("</head>", () => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n</head>`);
                // React replaces this as soon as it starts
                h = h.replace('<div id="root"></div>', () => `<div id="root"><div data-pre>${content}</div></div>`);
                // text for machines: invisible for the instant before the real page appears
                h = h.replace("</head>", () => "<style>[data-pre]{opacity:0}</style><noscript><style>[data-pre]{opacity:1}</style></noscript>\n</head>");
                mkdirSync(join(dist, path), { recursive: true });
                writeFileSync(join(dist, path, "index.html"), h);
            };
            for (const s of STATIC_PAGES) page(s.path, s.title, s.description, s.image ?? "", `<main><h1>${esc(s.title.split(" | ")[0])}</h1><p>${esc(s.description)}</p>${s.body ? `<ul>${s.body.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}</main>`);
            // unknown addresses get the site itself, which shows the 404 page
            writeFileSync(join(dist, "404.html"), html.replace("</head>", () => '<meta name="robots" content="noindex" />\n</head>'));
            const live = posts().filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
            for (const p of live) {
                const body = parseBlocks(p.body).map((b) => {
                    if (b.type === "h2" || b.type === "h3") return `<${b.type}>${esc(plain(b.text))}</${b.type}>`;
                    if (b.type === "ul" || b.type === "ol") return `<${b.type}>${b.items.map((t) => `<li>${esc(plain(t))}</li>`).join("")}</${b.type}>`;
                    if (b.type === "quote") return `<blockquote>${esc(plain(b.text))}</blockquote>`;
                    return b.type === "p" ? `<p>${esc(plain(b.text))}</p>` : "";
                }).join("\n");
                page(`/blog/${p.slug}`, `${p.title} | ZEBAQ`, p.description, p.cover,
                    `<article><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><p>${esc(p.author)}, ${niceDate(p.date)}</p>${p.takeaways.length ? `<ul>${p.takeaways.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${body}</article>`,
                    { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, author: { "@type": "Organization", name: p.author }, publisher: { "@id": `${SITE.url}/#org` }, mainEntityOfPage: `${SITE.url}/blog/${p.slug}`, ...(p.cover ? { image: SITE.url + p.cover } : {}) });
            }
            page("/blog", "Blog | ZEBAQ", "Practical ideas on AI search, social media, websites, automation and growth from the ZEBAQ team.", "",
                `<main><h1>The ZEBAQ blog</h1><ul>${live.map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a>: ${esc(p.description)}</li>`).join("")}</ul></main>`);
        },
    };
}
