// Reads and writes blog posts. Plain functions with no browser or Node code, so the site,
// the writing screen and the build all share exactly the same rules.

export type PostMeta = {
    slug: string;
    title: string;
    description: string;
    date: string; // YYYY-MM-DD
    category: string;
    author: string;
    cover: string;
    coverAlt: string;
    service: string; // slug of the service this post leads to, or ""
    takeaways: string[];
    featured: boolean;
    draft: boolean;
};

export type Post = PostMeta & { body: string; minutes: number };

export type Block =
    | { type: "h2"; text: string; id: string }
    | { type: "h3"; text: string; id: string }
    | { type: "p"; text: string }
    | { type: "quote"; text: string }
    | { type: "ul"; items: string[] }
    | { type: "ol"; items: string[] }
    | { type: "img"; src: string; alt: string }
    | { type: "code"; text: string }
    | { type: "hr" };

export const CATEGORIES = ["AI Search", "Social Media", "Websites", "Automation", "Growth", "Creative"];

export const slugify = (s: string) =>
    s.toLowerCase().normalize("NFKD").replace(/\p{M}+/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

/** Text without the **bold** / [link](url) marks */
export const plain = (s: string) =>
    s.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__|\*|`)/g, "").trim();

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

export function parsePost(slug: string, raw: string): Post {
    const text = (raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw).replace(/\r\n/g, "\n");
    const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const head: Record<string, string> = {};
    for (const line of (m?.[1] ?? "").split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) head[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
    const body = (m?.[2] ?? text).trim();
    const words = plain(body).split(/\s+/).filter(Boolean).length;
    return {
        slug,
        title: head.title || slug,
        description: head.description ?? "",
        date: /^\d{4}-\d{2}-\d{2}$/.test(head.date ?? "") ? head.date : "2026-01-01",
        category: head.category || "Growth",
        author: head.author || "ZEBAQ Team",
        cover: head.cover ?? "",
        coverAlt: head.coverAlt ?? "",
        service: head.service ?? "",
        takeaways: (head.takeaways ?? "").split("|").map((t) => t.trim()).filter(Boolean),
        featured: head.featured === "true",
        draft: head.draft === "true",
        body,
        minutes: Math.max(1, Math.round(words / 210)),
    };
}

export function serializePost(p: Omit<PostMeta, "slug"> & { body: string }): string {
    const rows: [string, string][] = [
        ["title", p.title], ["description", p.description], ["date", p.date], ["category", p.category], ["author", p.author],
        ["cover", p.cover], ["coverAlt", p.coverAlt], ["service", p.service], ["takeaways", p.takeaways.map((t) => t.replace(/\|/g, "/")).join(" | ")],
        ["featured", String(p.featured)], ["draft", String(p.draft)],
    ];
    return `---\n${rows.map(([k, v]) => `${k}: ${oneLine(v)}`).join("\n")}\n---\n\n${p.body.replace(/\r\n/g, "\n").trim()}\n`;
}

export function parseBlocks(body: string): Block[] {
    const out: Block[] = [];
    const lines = body.replace(/\r\n/g, "\n").split("\n");
    const ids = new Map<string, number>();
    const id = (t: string) => {
        const base = slugify(plain(t)) || "section";
        const n = (ids.get(base) ?? 0) + 1;
        ids.set(base, n);
        return n === 1 ? base : `${base}-${n}`;
    };
    for (let i = 0; i < lines.length; ) {
        const l = lines[i];
        if (!l.trim()) { i++; continue; }
        if (l.startsWith("```")) {
            const buf: string[] = [];
            for (i++; i < lines.length && !lines[i].startsWith("```"); i++) buf.push(lines[i]);
            i++;
            out.push({ type: "code", text: buf.join("\n") });
            continue;
        }
        const h = l.match(/^(#{1,4})\s+(.+)$/);
        if (h) { out.push({ type: h[1].length <= 2 ? "h2" : "h3", text: h[2].trim(), id: id(h[2]) }); i++; continue; }
        if (/^(-{3,}|\*{3,})\s*$/.test(l)) { out.push({ type: "hr" }); i++; continue; }
        const img = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/);
        if (img) { out.push({ type: "img", alt: img[1], src: img[2] }); i++; continue; }
        if (/^\s*[-*]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l)) {
            const ordered = /^\s*\d+[.)]\s+/.test(l);
            const re = ordered ? /^\s*\d+[.)]\s+/ : /^\s*[-*]\s+/;
            const items: string[] = [];
            for (; i < lines.length && lines[i].trim(); i++) {
                if (re.test(lines[i])) items.push(lines[i].replace(re, "").trim());
                else if (items.length) items[items.length - 1] += " " + lines[i].trim();
            }
            out.push({ type: ordered ? "ol" : "ul", items });
            continue;
        }
        if (l.startsWith(">")) {
            const buf: string[] = [];
            for (; i < lines.length && lines[i].startsWith(">"); i++) buf.push(lines[i].replace(/^>\s?/, ""));
            out.push({ type: "quote", text: buf.join(" ").trim() });
            continue;
        }
        const buf: string[] = [];
        for (; i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|```|!\[|\s*[-*]\s+|\s*\d+[.)]\s+)/.test(lines[i]); i++) buf.push(lines[i].trim());
        if (!buf.length) { buf.push(l.trim()); i++; } // a line that only looks like something else
        out.push({ type: "p", text: buf.join(" ") });
    }
    return out;
}

/** Only ordinary web, mail, phone and in-site addresses are allowed in posts */
export const safeUrl = (u: string) => (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(u.trim()) ? u.trim() : "#");

export const niceDate = (d: string) =>
    new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
