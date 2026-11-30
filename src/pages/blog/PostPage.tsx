import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import NotFound from "../NotFound";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Header from "../../components/layout/Header";
import { Arrow, Split } from "../../components/common/ui";
import { Cta, Logo } from "../../components/svc/ui";
import Markdown from "../../components/blog/Markdown";
import PostCard, { Cover, Meta } from "../../components/blog/PostCard";
import { useSiteMotion } from "../../hooks/useSiteMotion";
import { usePageMeta } from "../../hooks/usePageMeta";
import { POSTS } from "../../blog/posts";
import { parseBlocks, plain, type Block, type Post } from "../../blog/markdown";
import { SERVICES } from "../../data/shared/services";
import { SITE } from "../../data/home/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Reads the article aloud with the device's own voice */
function Listen({ post, blocks }: { post: Post; blocks: Block[] }) {
    const [on, setOn] = useState(false);
    const can = "speechSynthesis" in window;
    useEffect(() => () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);
    if (!can) return null;
    const toggle = () => {
        const synth = window.speechSynthesis;
        synth.cancel();
        if (on) return setOn(false);
        const parts = [post.title, post.description];
        blocks.forEach((b) => {
            if ("items" in b) parts.push(...b.items);
            else if ("text" in b && b.type !== "code") parts.push(b.text);
        });
        // one short piece at a time: browsers cut off long ones
        parts.map(plain).filter(Boolean).forEach((t, i, all) => {
            const u = new SpeechSynthesisUtterance(t);
            u.lang = "en-GB";
            if (i === all.length - 1) u.onend = () => setOn(false);
            synth.speak(u);
        });
        setOn(true);
    };
    return <button type="button" onClick={toggle} aria-pressed={on} className={`rounded-full px-5 py-3 text-sm font-semibold transition-colors ${on ? "bg-lemon" : "bg-white hover:bg-glacier"}`}>{on ? "■ Stop" : "▶ Listen"}</button>;
}

function Share({ post }: { post: Post }) {
    const [done, setDone] = useState(false);
    const url = `${SITE.url}/blog/${post.slug}`;
    const e = encodeURIComponent;
    const links = [
        { s: "linkedin", l: "LinkedIn", h: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}` },
        { s: "whatsapp", l: "WhatsApp", h: `https://wa.me/?text=${e(post.title + " " + url)}` },
        { s: "x", l: "X", h: `https://x.com/intent/post?text=${e(post.title)}&url=${e(url)}` },
    ];
    return (
        <div className="flex flex-wrap items-center gap-2">
            {links.map((x) => <a key={x.s} href={x.h} target="_blank" rel="noreferrer" aria-label={`Share on ${x.l}`} className="grid h-11 w-11 place-items-center rounded-full bg-white transition-colors hover:bg-glacier"><Logo slug={x.s} size={18} /></a>)}
            <button type="button" onClick={() => navigator.clipboard?.writeText(url).then(() => { setDone(true); window.setTimeout(() => setDone(false), 1800); }).catch(() => {})} className="rounded-full bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-glacier">{done ? "Copied" : "Copy link"}</button>
        </div>
    );
}

function ServiceNudge({ slug }: { slug: string }) {
    const s = SERVICES.find((x) => x.slug === slug);
    if (!s) return null;
    return (
        <aside className="my-12 rounded-[28px] bg-ink p-[clamp(24px,3vw,48px)] text-off">
            <p className="eyebrow text-glacier-3">See it working</p>
            <p className="mt-5 max-w-[20ch] text-[clamp(28px,2.8vw,46px)] font-medium leading-[1.04] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>{s.outcome.replace(/\.$/, "")}<span className="dot" /></p>
            <div className="mt-7 flex flex-wrap gap-3"><Cta href={`/services/${s.slug}`}>Try the demo</Cta><Cta href="#contact" tone="ghost">Book a call</Cta></div>
        </aside>
    );
}

function Article({ post }: { post: Post }) {
    const root = useRef<HTMLDivElement>(null);
    const blocks = useMemo(() => parseBlocks(post.body), [post.body]);
    const toc = useMemo(() => blocks.filter((b) => b.type === "h2"), [blocks]);
    const [active, setActive] = useState("");
    // the service card goes before the section nearest the middle
    const cut = useMemo(() => {
        const h = blocks.map((b, i) => (b.type === "h2" ? i : -1)).filter((i) => i > 1);
        return h.length ? h.reduce((a, b) => (Math.abs(b - blocks.length / 2) < Math.abs(a - blocks.length / 2) ? b : a)) : blocks.length;
    }, [blocks]);
    const related = useMemo(() => [...POSTS.filter((p) => p.slug !== post.slug && p.category === post.category), ...POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3), [post]);

    useSiteMotion(root);
    usePageMeta(`${post.title} | ZEBAQ`, post.description, {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { "@type": "Organization", name: post.author },
        publisher: { "@id": `${SITE.url}/#org` },
        mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
        ...(post.cover ? { image: SITE.url + post.cover } : {}),
    });

    useEffect(() => {
        const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && setActive(x.target.id)), { rootMargin: "-18% 0px -70% 0px" });
        toc.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
        return () => io.disconnect();
    }, [toc]);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set(".ps-in", { y: 26, opacity: 0 });
                gsap.set(".ps-title .sw > span", { yPercent: 110 });
                gsap.set(".ps-cover", { clipPath: "inset(10% 8% 10% 8% round 48px)", opacity: 0 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".ps-title .sw > span", { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.035 })
                    .to(".ps-in", { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08 }, "-=0.95")
                    .to(".ps-cover", { clipPath: "inset(0% 0% 0% 0% round 36px)", opacity: 1, duration: 1.5, ease: "expo.out" }, "-=0.95");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);
                gsap.fromTo(".ps-cover img", { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ps-cover", start: "top bottom", end: "bottom top", scrub: true } });
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    return (
        <div ref={root} className="deep-split min-h-screen bg-off text-navy">
            <Header />
            <main>
                <article>
                    <header data-hero className="bg-[radial-gradient(120%_90%_at_85%_0%,#ffffff_0%,#f7f6f1_50%,#e4eef5_100%)]">
                        <div className="wrap pb-[clamp(36px,4vw,64px)] pt-[clamp(120px,16svh,170px)]">
                            <p className="ps-in flex flex-wrap items-center gap-3 text-sm font-medium">
                                <a href="/blog" className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-lemon">← All stories</a>
                                <span className="rounded-full bg-lemon px-5 py-2.5">{post.category}</span>
                                {post.draft && <span className="rounded-full bg-red-600 px-5 py-2.5 text-white">Draft: only you can see this</span>}
                            </p>
                            <h1 className="ps-title mt-8 max-w-[19ch] text-[clamp(40px,5.6vw,108px)] font-light leading-[0.99] tracking-[-0.05em]" style={{ fontFamily: "var(--font-display)" }}><Split text={post.title.replace(/[.]$/, "")} dot={!/[?!]$/.test(post.title)} /></h1>
                            <div className="mt-8 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
                                <p className="ps-in max-w-[600px] text-[clamp(18px,1.45vw,24px)] leading-[1.55] text-navy-2">{post.description}</p>
                                <div className="ps-in flex flex-wrap items-center gap-3"><Listen post={post} blocks={blocks} /><Share post={post} /></div>
                            </div>
                            <p className="ps-in mt-6 text-sm text-navy-2"><span className="font-semibold text-navy">{post.author}</span><Meta post={post} className="mt-1" /></p>
                        </div>
                        <div className="wrap"><div className="ps-cover relative aspect-[16/9] max-h-[78svh] w-full overflow-hidden rounded-[36px] max-md:aspect-[4/3]"><Cover post={post} className="absolute inset-0" /></div></div>
                        <div className="h-[clamp(40px,5vw,80px)]" />
                    </header>

                    <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 pb-[clamp(70px,8vw,130px)] pt-[clamp(40px,5vw,80px)] lg:grid-cols-[minmax(0,300px)_minmax(0,760px)] lg:justify-between lg:gap-[5vw] xl:pr-[10vw]">
                        <aside className="hidden lg:block">
                            {toc.length > 1 && (
                                <nav aria-label="In this article" className="sticky top-28">
                                    <p className="eyebrow text-navy-2">In this article</p>
                                    <ul className="mt-6 border-l border-navy/10">
                                        {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className={`-ml-px block border-l-2 py-2.5 pl-5 text-[15px] leading-snug transition-colors ${active === t.id ? "border-lemon-deep font-semibold text-navy" : "border-transparent text-navy-2 hover:text-navy"}`}>{plain(t.text)}</a></li>)}
                                    </ul>
                                    <a href="#contact" className="pill pill-navy mt-8">Talk it through<span className="pill-ic"><Arrow size={16} /></span></a>
                                </nav>
                            )}
                        </aside>
                        <div>
                            {post.takeaways.length > 0 && (
                                <section aria-label="Key takeaways" className="mb-12 rounded-[28px] bg-lemon p-[clamp(24px,3vw,44px)]">
                                    <p className="eyebrow before:!bg-navy before:!shadow-none">In short</p>
                                    <ul className="mt-5 space-y-3 text-[clamp(18px,1.4vw,22px)] font-medium leading-snug">{post.takeaways.map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true">✓</span>{t}</li>)}</ul>
                                </section>
                            )}
                            <Markdown blocks={blocks.slice(0, cut)} />
                            <ServiceNudge slug={post.service} />
                            <Markdown blocks={blocks.slice(cut)} />
                            <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-navy/10 pt-8"><p className="text-lg font-medium">Useful? Pass it on.</p><Share post={post} /></div>
                        </div>
                    </div>
                </article>

                <section className="bg-lemon py-[clamp(40px,4.5vw,72px)]">
                    <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                        <p className="max-w-[22ch] text-[clamp(30px,3.4vw,58px)] font-medium leading-[1.02] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }}>Rather have us do it for you?</p>
                        <Cta href="#contact" tone="navy">Book a free call</Cta>
                    </div>
                </section>

                {related.length > 0 && (
                    <section className="bg-off py-[clamp(70px,8vw,130px)]">
                        <div className="wrap">
                            <div className="flex flex-wrap items-end justify-between gap-5"><h2 className="t-m">Keep reading<span className="dot" /></h2><Cta href="/blog" tone="navy">All stories</Cta></div>
                            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

export default function PostPage() {
    const { slug } = useParams();
    const post = POSTS.find((p) => p.slug === slug);
    // keyed so a new article starts fresh
    return post ? <Article key={post.slug} post={post} /> : <NotFound />;
}
