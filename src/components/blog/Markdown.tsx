import { Fragment, type ReactNode } from "react";
import { safeUrl, type Block } from "../../blog/markdown";

// **bold**, *italic*, `code` and [links](url). Everything is built as elements, never as raw HTML.
const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

export function Inline({ text }: { text: string }): ReactNode {
    return text.split(TOKEN).map((t, i) => {
        if (t.startsWith("**") && t.length > 4) return <strong key={i} className="font-semibold text-navy"><Inline text={t.slice(2, -2)} /></strong>;
        if (t.startsWith("`") && t.length > 2) return <code key={i} className="rounded-md bg-glacier px-1.5 py-0.5 text-[0.88em]">{t.slice(1, -1)}</code>;
        const link = t.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
            const href = safeUrl(link[2]);
            const out = /^https?:/i.test(href);
            return <a key={i} href={href} {...(out ? { target: "_blank", rel: "noreferrer" } : {})} className="font-semibold text-navy underline decoration-lemon-deep decoration-2 underline-offset-4 transition-colors hover:bg-lemon-soft">{link[1]}</a>;
        }
        if (t.startsWith("*") && t.endsWith("*") && t.length > 2) return <em key={i}>{t.slice(1, -1)}</em>;
        return <Fragment key={i}>{t}</Fragment>;
    });
}

export default function Markdown({ blocks }: { blocks: Block[] }) {
    return (
        <div className="blog-body space-y-7 text-[clamp(18px,1.25vw,20.5px)] leading-[1.72] text-navy-2">
            {blocks.map((b, i) => {
                if (b.type === "h2") return <h2 key={i} id={b.id} className="scroll-mt-28 pt-8 text-[clamp(30px,2.9vw,46px)] font-medium leading-[1.06] text-navy"><Inline text={b.text} /></h2>;
                if (b.type === "h3") return <h3 key={i} id={b.id} className="scroll-mt-28 pt-4 text-[clamp(23px,1.9vw,30px)] font-medium leading-[1.15] text-navy"><Inline text={b.text} /></h3>;
                if (b.type === "quote") return <blockquote key={i} className="rounded-[24px] bg-glacier p-[clamp(24px,2.6vw,40px)] text-[clamp(23px,2vw,32px)] font-medium leading-[1.25] tracking-[-0.03em] text-navy" style={{ fontFamily: "var(--font-display)" }}><Inline text={b.text} /></blockquote>;
                if (b.type === "ul") return <ul key={i} className="space-y-3">{b.items.map((t, k) => <li key={k} className="flex gap-4"><span className="mt-[0.62em] h-2 w-2 shrink-0 rounded-full bg-lemon-deep" /><span><Inline text={t} /></span></li>)}</ul>;
                if (b.type === "ol") return <ol key={i} className="space-y-4">{b.items.map((t, k) => <li key={k} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lemon text-sm font-bold text-navy">{k + 1}</span><span><Inline text={t} /></span></li>)}</ol>;
                if (b.type === "img") return <figure key={i}><img src={safeUrl(b.src)} alt={b.alt} loading="lazy" className="w-full rounded-[24px]" />{b.alt && <figcaption className="mt-3 text-sm text-navy-2">{b.alt}</figcaption>}</figure>;
                if (b.type === "code") return <pre key={i} className="overflow-x-auto rounded-[20px] bg-ink p-6 text-[15px] leading-relaxed text-off"><code>{b.text}</code></pre>;
                if (b.type === "hr") return <hr key={i} className="border-navy/10" />;
                return <p key={i}><Inline text={b.text} /></p>;
            })}
        </div>
    );
}
