import { Arrow } from "../common/ui";
import { niceDate, type Post } from "../../blog/markdown";

export function Cover({ post, className = "" }: { post: Post; className?: string }) {
    return post.cover ? (
        <img src={post.cover} alt={post.coverAlt} loading="lazy" draggable={false} className={`h-full w-full object-cover ${className}`} />
    ) : (
        <span className={`grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#f5ea3b,#8fb0c9_60%,#0a1f44)] ${className}`} aria-hidden="true">
            <span className="text-[clamp(40px,6vw,90px)] font-medium tracking-[-0.06em] text-white/90" style={{ fontFamily: "var(--font-display)" }}>{post.title.charAt(0)}</span>
        </span>
    );
}

export function Meta({ post, className = "" }: { post: Post; className?: string }) {
    return <span className={`block text-sm ${className}`}>{niceDate(post.date)} · {post.minutes} min read</span>;
}

/** A post in the grid. wide: two columns, picture beside the words. */
export default function PostCard({ post, wide }: { post: Post; wide?: boolean }) {
    return (
        <a href={`/blog/${post.slug}`} data-transition-title="Blog" data-cursor="Read" className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(10,31,68,.45)] ${wide ? "lg:flex-row" : ""}`}>
            <span className={`relative block overflow-hidden ${wide ? "aspect-[16/11] lg:aspect-auto lg:min-h-[420px] lg:w-[56%]" : "aspect-[16/10.5]"}`}>
                <Cover post={post} className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-navy">{post.category}</span>
                {post.draft && <span className="absolute right-4 top-4 rounded-full bg-red-600 px-4 py-2 text-[13px] font-semibold text-white">Draft</span>}
            </span>
            <span className={`flex flex-1 flex-col justify-between gap-8 ${wide ? "p-[clamp(24px,3vw,52px)]" : "p-[clamp(22px,2vw,34px)]"}`}>
                <span className="block">
                    <span className={`block font-medium leading-[1.06] tracking-[-0.04em] text-navy ${wide ? "text-[clamp(30px,3.2vw,58px)]" : "text-[clamp(24px,1.9vw,33px)]"}`} style={{ fontFamily: "var(--font-display)" }}>{post.title}</span>
                    <span className="mt-4 block text-[16.5px] leading-relaxed text-navy-2">{post.description}</span>
                </span>
                <span className="flex items-center justify-between gap-4">
                    <Meta post={post} className="text-navy-2" />
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-off transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon group-hover:text-navy"><Arrow size={16} /></span>
                </span>
            </span>
        </a>
    );
}
