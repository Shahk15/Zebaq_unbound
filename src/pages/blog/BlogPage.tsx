import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Header from "../../components/layout/Header";
import { Arrow, Split } from "../../components/common/ui";
import { Cta } from "../../components/svc/ui";
import PostCard, { Cover } from "../../components/blog/PostCard";
import { useSiteMotion } from "../../hooks/useSiteMotion";
import { usePageMeta } from "../../hooks/usePageMeta";
import { POSTS, USED_CATEGORIES } from "../../blog/posts";
import { plain, type Post } from "../../blog/markdown";

gsap.registerPlugin(useGSAP);

/** The deck: newest stories fanned like cards. Next sends the front card to the back. */
function Deck({ posts }: { posts: Post[] }) {
    const [front, setFront] = useState(0);
    const n = posts.length;
    if (!n) return null;
    return (
        <div className="bl-deck">
            <div className="relative mx-auto aspect-[4/4.5] w-[min(100%,460px)]">
                {posts.map((p, i) => {
                    const d = (i - front + n) % n; // 0 = front
                    const on = d === 0;
                    return (
                        <a
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            data-transition-title="Blog"
                            data-cursor="Read"
                            tabIndex={on ? 0 : -1}
                            aria-hidden={!on}
                            className={`absolute inset-x-[7%] inset-y-[4%] overflow-hidden rounded-[32px] bg-navy text-off shadow-[0_50px_90px_-40px_rgba(10,31,68,.6)] transition-all duration-700 ease-[cubic-bezier(.2,.9,.2,1)] ${on ? "" : "pointer-events-none"}`}
                            style={{ transform: `translate(${d * 5.5}%, ${d * -3}%) rotate(${d * 4.5 - 3}deg) scale(${1 - d * 0.04})`, opacity: d > 3 ? 0 : 1, zIndex: n - d }}
                        >
                            <Cover post={p} className="absolute inset-0" />
                            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,49,.05)_30%,rgba(7,22,49,.9))]" />
                            <span className="absolute inset-x-0 bottom-0 block p-[clamp(20px,2.2vw,34px)]">
                                <span className="inline-block rounded-full bg-lemon px-4 py-1.5 text-[13px] font-semibold text-navy">{p.category}</span>
                                <span className="mt-4 block text-[clamp(25px,2.3vw,38px)] font-medium leading-[1.04] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>{p.title}</span>
                                <span className="mt-3 block text-sm text-glacier-2">{p.minutes} min read</span>
                            </span>
                        </a>
                    );
                })}
            </div>
            {n > 1 && (
                <div className="mt-4 flex items-center justify-center gap-4">
                    <button type="button" aria-label="Previous story" onClick={() => setFront((f) => (f - 1 + n) % n)} className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg transition-colors hover:bg-lemon">←</button>
                    <span className="min-w-[64px] text-center text-sm tabular-nums text-navy-2" aria-live="polite">{front + 1} / {n}</span>
                    <button type="button" aria-label="Next story" onClick={() => setFront((f) => (f + 1) % n)} className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg transition-colors hover:bg-lemon">→</button>
                </div>
            )}
        </div>
    );
}

export default function BlogPage() {
    const root = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLDivElement>(null);
    const [cat, setCat] = useState("All");
    const [q, setQ] = useState("");
    useSiteMotion(root);
    usePageMeta("Blog | ZEBAQ", "Practical ideas on AI search, social media, websites, automation and growth from the ZEBAQ team.");

    const found = useMemo(() => {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        return POSTS.filter((p) => (cat === "All" || p.category === cat) && words.every((w) => `${p.title} ${p.description} ${p.category} ${plain(p.body)}`.toLowerCase().includes(w)));
    }, [cat, q]);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set([".bl-eyebrow", ".bl-sub", ".bl-search", ".bl-deck"], { y: 26, opacity: 0 });
                gsap.set(".bl-title .sw > span", { yPercent: 110 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".bl-eyebrow", { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" })
                    .to(".bl-title .sw > span", { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.05 }, "-=0.5")
                    .to([".bl-sub", ".bl-search"], { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08 }, "-=0.9")
                    .to(".bl-deck", { y: 0, opacity: 1, duration: 1.2, ease: "expo.out" }, "-=1");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    // cards settle in whenever the filter changes
    useGSAP(
        () => {
            if (!list.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            gsap.fromTo(list.current.children, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.06, clearProps: "transform" });
        },
        { dependencies: [cat], scope: list }
    );

    const chips = ["All", ...USED_CATEGORIES];
    return (
        <div ref={root} className="deep-split min-h-screen bg-off text-navy">
            <Header />
            <main>
                <section data-hero className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_85%_0%,#ffffff_0%,#f7f6f1_45%,#e4eef5_100%)]">
                    <div className="wrap grid items-center gap-12 pb-[clamp(50px,6vw,90px)] pt-[clamp(120px,15svh,160px)] lg:min-h-[min(100svh,980px)] lg:grid-cols-[1.1fr_1fr] lg:gap-[4vw]">
                        <div>
                            <p className="eyebrow bl-eyebrow text-navy-2">The ZEBAQ blog</p>
                            <h1 className="bl-title mt-7 text-[clamp(46px,min(6.4vw,11.5svh),120px)] font-light leading-[0.97] tracking-[-0.05em]" style={{ fontFamily: "var(--font-display)" }}>
                                <Split text="Get found." /><br /><Split text="Get chosen." /><br /><Split text="Get busy" dot />
                            </h1>
                            <p className="bl-sub mt-7 max-w-[500px] text-[clamp(16px,1.2vw,20px)] leading-[1.65] text-navy-2">Short, practical reads on AI search, social, websites and automation. Try one idea this week.</p>
                            <label className="bl-search mt-9 flex max-w-[520px] items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 shadow-[inset_0_0_0_1px_rgba(10,31,68,.12)] focus-within:shadow-[inset_0_0_0_2px_#0a1f44]">
                                <span className="sr-only">Search the blog</span>
                                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What are you working on?" className="min-w-0 flex-1 bg-transparent py-2.5 text-[17px] outline-none placeholder:text-navy/45" />
                                <a href="#stories" className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-off transition-colors hover:bg-ink">Search</a>
                            </label>
                        </div>
                        <Deck posts={POSTS.slice(0, 5)} />
                    </div>
                </section>

                <section id="stories" className="bg-off py-[clamp(60px,7vw,110px)]">
                    <div className="wrap">
                        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                            <h2 className="t-m">{q ? `${found.length} ${found.length === 1 ? "story" : "stories"} found` : "All stories"}<span className="dot" /></h2>
                            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
                                {chips.map((c) => (
                                    <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${cat === c ? "bg-navy text-off" : "bg-white hover:bg-glacier"}`}>{c}</button>
                                ))}
                            </div>
                        </div>
                        {found.length ? (
                            <div ref={list} className="mt-[clamp(28px,3.4vw,56px)] grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {found.map((p, i) => <div key={p.slug} className={i === 0 && found.length > 2 ? "md:col-span-2 lg:col-span-3" : ""}><PostCard post={p} wide={i === 0 && found.length > 2} /></div>)}
                                {/* fills the last row instead of leaving a hole */}
                                {found.length > 2 && (found.length - 1) % 3 !== 0 && (
                                    <div className={(found.length - 1) % 3 === 1 ? "lg:col-span-2" : ""}>
                                        <a href="#contact" className="group flex h-full min-h-[280px] flex-col justify-between gap-10 rounded-[28px] bg-lemon p-[clamp(24px,2.4vw,40px)]">
                                            <span className="text-sm font-semibold">Got a question?</span>
                                            <span className="flex items-end justify-between gap-5"><span className="block max-w-[14ch] text-[clamp(28px,2.4vw,44px)] font-medium leading-[1.03] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }}>Ask us. We will answer it on a call.</span><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-lemon transition-transform duration-500 group-hover:rotate-45"><Arrow size={18} /></span></span>
                                        </a>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="mt-12 rounded-[28px] bg-glacier p-[clamp(28px,4vw,64px)]">
                                <p className="text-[clamp(26px,2.6vw,42px)] font-medium leading-[1.08] tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>Nothing on that yet. Ask us and we will write it.</p>
                                <div className="mt-7 flex flex-wrap gap-3"><Cta href="#contact" tone="navy">Ask a strategist</Cta><button type="button" onClick={() => { setQ(""); setCat("All"); }} className="rounded-full px-6 py-3 text-sm font-semibold shadow-[inset_0_0_0_1.5px_currentColor]">Show all stories</button></div>
                            </div>
                        )}
                    </div>
                </section>

                <section data-dark className="relative overflow-hidden bg-ink py-[clamp(90px,11vw,170px)] text-center text-off">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,234,59,.17),transparent_65%)]" />
                    <div className="wrap relative">
                        <p className="eyebrow text-glacier-3" data-reveal>From reading to doing</p>
                        <h2 className="t-l mx-auto mt-7 max-w-[15ch]"><Split text="Want this done for your business" /><span className="dot" /></h2>
                        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal><Cta href="#contact">Book a strategy call</Cta><Cta href="/services" tone="ghost">Explore services</Cta></div>
                    </div>
                </section>
            </main>
        </div>
    );
}
