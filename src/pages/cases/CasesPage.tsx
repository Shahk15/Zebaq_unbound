import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Header from "../../components/layout/Header";
import { Arrow, Split } from "../../components/common/ui";
import { Cta } from "../../components/svc/ui";
import { useSiteMotion } from "../../hooks/useSiteMotion";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CASE_INFO, CASE_TYPES, type CaseType } from "../../data/case-studies";
import { WORK_ITEMS, type WorkItem } from "../../data/work";
import { SITE } from "../../data/home/site";

gsap.registerPlugin(useGSAP);

const PAGE = 8;
const LIVE_PROJECT_URLS: Record<string, string> = {
    "utopia-lounge-atlanta": "https://utopialoungeatl.com/",
    "a-best-insurance": "https://a-bestinsurance.com/",
    "royal-blessings": "https://royalblessings.co.in/",
};

/** A case file: a coloured folder with a tab. The live site slides out on hover. */
function Folder({ w }: { w: WorkItem }) {
    const info = CASE_INFO[w.slug];
    const projectUrl = LIVE_PROJECT_URLS[w.slug];
    const video = useRef<HTMLVideoElement>(null);
    const play = (on: boolean) => {
        const v = video.current;
        if (!v) return;
        if (on) {
            if (!v.src && w.video) v.src = w.video;
            v.play().catch(() => {});
        } else v.pause();
    };
    return (
        <a href={projectUrl ?? `/case-studies/${w.slug}`} target={projectUrl ? "_blank" : undefined} rel={projectUrl ? "noreferrer" : undefined} data-transition-title={w.title} data-cursor="Open" onPointerEnter={(e) => e.pointerType === "mouse" && play(true)} onPointerLeave={() => play(false)} className="group block">
            <span className="ml-8 inline-block rounded-t-[18px] px-6 pb-2 pt-3 text-[13px] font-semibold text-navy" style={{ backgroundColor: w.surface }}>{info?.type ?? w.category}</span>
            <span className="relative block overflow-hidden rounded-[30px] p-[clamp(20px,2.2vw,36px)]" style={{ backgroundColor: w.surface }}>
                <span className="relative block overflow-hidden rounded-[18px] bg-white shadow-[0_36px_60px_-34px_rgba(10,31,68,.75)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2">
                    <span className="flex items-center gap-1.5 px-4 py-2.5"><i className="h-2 w-2 rounded-full bg-navy/15" /><i className="h-2 w-2 rounded-full bg-navy/15" /><i className="h-2 w-2 rounded-full bg-navy/15" /></span>
                    <span className="relative block aspect-[2.09] overflow-hidden">
                        <img src={w.image} alt={`${w.title} website`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                        {w.video && <video ref={video} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
                    </span>
                </span>
                <span className="mt-8 flex items-end justify-between gap-6 text-navy">
                    <span>
                        <span className="block text-sm font-medium text-navy/70">{w.title}</span>
                        <span className="mt-2 block max-w-[18ch] text-[clamp(27px,2.5vw,46px)] font-medium leading-[1.02] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }}>{info?.headline ?? w.title}</span>
                    </span>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy text-off transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon group-hover:text-navy"><Arrow /></span>
                </span>
            </span>
        </a>
    );
}

export default function CasesPage() {
    const root = useRef<HTMLDivElement>(null);
    const grid = useRef<HTMLDivElement>(null);
    const [type, setType] = useState<CaseType | "All">("All");
    const [shown, setShown] = useState(PAGE);
    useSiteMotion(root);
    usePageMeta("Case Studies | ZEBAQ", "See how ZEBAQ helps restaurants, stores, clinics and service businesses get found, chosen and booked online.");

    const list = WORK_ITEMS.filter((w) => type === "All" || CASE_INFO[w.slug]?.type === type);
    const visible = list.slice(0, shown);
    const count = (t: CaseType | "All") => (t === "All" ? WORK_ITEMS.length : WORK_ITEMS.filter((w) => CASE_INFO[w.slug]?.type === t).length);
    const choose = (t: CaseType | "All") => {
        setType(t);
        setShown(PAGE);
    };

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set([".cs-in"], { y: 26, opacity: 0 });
                gsap.set(".cs-title .sw > span", { yPercent: 110 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".cs-title .sw > span", { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.05 }).to(".cs-in", { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.06 }, "-=1");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    useGSAP(
        () => {
            if (!grid.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            gsap.fromTo([...grid.current.children].slice(Math.max(0, shown - PAGE)), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07, clearProps: "transform" });
        },
        { dependencies: [type, shown], scope: grid }
    );

    return (
        <div ref={root} className="deep-split min-h-screen bg-off text-navy">
            <Header />
            <main>
                <section data-hero className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_85%_0%,#ffffff_0%,#f7f6f1_45%,#e4eef5_100%)]">
                    <div className="wrap pb-[clamp(50px,6vw,90px)] pt-[clamp(130px,18svh,200px)]">
                        <p className="eyebrow cs-in text-navy-2">Case studies</p>
                        <h1 className="t-heading cs-title mt-7">
                            <Split text="Find a business" /><br /><Split text="like yours" dot />
                        </h1>
                        <p className="t-body cs-in mt-7 max-w-[520px] text-navy-2">Open a file to see what its customers needed, and what we built for them.</p>
                        <div className="mt-[clamp(32px,4vw,60px)] grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Choose a type of business">
                            {(["All", ...CASE_TYPES] as const).map((t) => {
                                const on = type === t;
                                return (
                                    <button key={t} type="button" aria-pressed={on} onClick={() => choose(t)} className={`cs-in flex items-end justify-between gap-4 rounded-[22px] px-6 py-5 text-left transition-colors duration-300 ${on ? "bg-navy text-off" : "bg-white hover:bg-lemon"}`}>
                                        <span className="text-[clamp(18px,1.4vw,24px)] font-medium leading-tight tracking-[-0.03em]" style={{ fontFamily: "var(--font-display)" }}>{t === "All" ? "Show me everything" : t}</span>
                                        <span className={`text-sm tabular-nums ${on ? "text-lemon" : "opacity-60"}`}>{String(count(t)).padStart(2, "0")}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="bg-off pb-[clamp(80px,9vw,150px)] pt-[clamp(40px,5vw,80px)]">
                    <div className="wrap">
                        <div ref={grid} className="grid gap-x-6 gap-y-10 lg:grid-cols-2" aria-live="polite">
                            {visible.map((w) => <Folder key={w.slug} w={w} />)}
                        </div>
                        {shown < list.length && (
                            <div className="mt-14 text-center">
                                <button type="button" onClick={() => setShown((n) => n + PAGE)} className="pill pill-navy">Show more <span className="opacity-60">({list.length - shown} left)</span><span className="pill-ic">+</span></button>
                            </div>
                        )}
                    </div>
                </section>

                <section data-dark className="relative overflow-hidden bg-ink py-[clamp(90px,11vw,170px)] text-center text-off">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,234,59,.17),transparent_65%)]" />
                    <div className="wrap relative">
                        <p className="eyebrow text-glacier-3" data-reveal>The next file</p>
                        <h2 className="t-heading mx-auto mt-7 max-w-[14ch]"><Split text="Yours could be on this page" dot /></h2>
                        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal><Cta href={SITE.bookingUrl}>Book a strategy call</Cta><Cta href="/services" tone="ghost">Explore services</Cta></div>
                    </div>
                </section>
            </main>
        </div>
    );
}
