import { useRef } from "react";
import { useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Header from "../../components/layout/Header";
import { Arrow, Split } from "../../components/common/ui";
import { Cta } from "../../components/svc/ui";
import NotFound from "../NotFound";
import { useSiteMotion } from "../../hooks/useSiteMotion";
import { usePageMeta } from "../../hooks/usePageMeta";
import { CASE_INFO } from "../../data/case-studies";
import { WORK_ITEMS, type WorkItem } from "../../data/work";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Case({ w }: { w: WorkItem }) {
    const root = useRef<HTMLDivElement>(null);
    const info = CASE_INFO[w.slug];
    const i = WORK_ITEMS.indexOf(w);
    const next = WORK_ITEMS[(i + 1) % WORK_ITEMS.length];
    const similar = WORK_ITEMS.filter((x) => x !== w && x !== next && CASE_INFO[x.slug]?.type === info?.type).slice(0, 2);
    const headline = info?.headline ?? w.title;
    const facts = [["Client", w.title], ["Sector", info?.sector ?? w.sector ?? w.category], ["Work", w.tags.join(", ")], ["Year", w.year]];

    useSiteMotion(root);
    usePageMeta(`${w.title} case study | ZEBAQ`, `${headline}. ${info?.need ?? ""}`.trim());

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set(".cd-in", { y: 26, opacity: 0 });
                gsap.set(".cd-title .sw > span", { yPercent: 110 });
                gsap.set(".cd-screen", { y: 120, opacity: 0, rotateX: 18, transformPerspective: 1600, transformOrigin: "50% 0%" });
                const tl = gsap.timeline({ paused: true });
                tl.to(".cd-title .sw > span", { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.04 })
                    .to(".cd-in", { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.07 }, "-=1")
                    .to(".cd-screen", { y: 0, opacity: 1, rotateX: 0, duration: 1.5, ease: "expo.out" }, "-=1");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);

                gsap.utils.toArray<HTMLElement>(".cd-row").forEach((row) => {
                    gsap.from(row, { x: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 88%", once: true } });
                });
                // the page travels past inside the frame
                gsap.fromTo(".cd-pan", { objectPosition: "0% 0%" }, { objectPosition: "100% 100%", ease: "none", scrollTrigger: { trigger: ".cd-pans", start: "top bottom", end: "bottom top", scrub: true } });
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
                <section data-hero className="relative overflow-hidden pb-[clamp(60px,8vw,130px)]" style={{ background: `linear-gradient(180deg, ${w.surface} 0%, ${w.surface} 62%, #f7f6f1 62%)` }}>
                    <div className="wrap pt-[clamp(120px,16svh,170px)]">
                        <p className="cd-in flex flex-wrap items-center gap-3 text-sm font-medium"><a href="/case-studies" className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-lemon">← All case studies</a>{info && <span className="rounded-full bg-navy px-5 py-2.5 text-off">{info.type}</span>}</p>
                        <p className="cd-in mt-9 text-[clamp(17px,1.4vw,22px)] font-medium">{w.title}</p>
                        <h1 className="cd-title mt-3 max-w-[15ch] text-[clamp(44px,6.6vw,126px)] font-light leading-[0.97] tracking-[-0.055em]" style={{ fontFamily: "var(--font-display)" }}><Split text={headline} /></h1>
                        <div className="cd-screen mx-auto mt-[clamp(36px,4.5vw,72px)] max-w-[1480px] overflow-hidden rounded-[26px] bg-white shadow-[0_80px_140px_-70px_rgba(10,31,68,.8)]">
                            <div className="flex items-center gap-2 px-5 py-3.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" /><span className="mx-auto rounded-full bg-navy/5 px-8 py-1 text-[12px] text-navy/60">{w.title}</span></div>
                            <div className={`relative ${w.video ? "aspect-video" : "aspect-[2.09]"}`}>
                                <img src={w.image} alt={`${w.title} website`} className="absolute inset-0 h-full w-full object-cover object-top" />
                                {w.video && <video src={w.video} poster={w.image} autoPlay muted loop playsInline controls={false} className="absolute inset-0 h-full w-full object-cover object-top motion-reduce:hidden" />}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-off pb-[clamp(80px,9vw,140px)]">
                    <div className="wrap">
                        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-navy/10 py-9 lg:grid-cols-4">
                            {facts.map(([k, v]) => <div key={k}><dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-2">{k}</dt><dd className="mt-2 text-[clamp(17px,1.3vw,21px)] font-medium leading-snug">{v}</dd></div>)}
                        </dl>
                        {info && (
                            <>
                                <div className="mt-[clamp(60px,8vw,120px)] grid gap-10 lg:grid-cols-[1fr_1.5fr]">
                                    <p className="eyebrow self-start text-navy-2" data-reveal>What customers needed</p>
                                    <p className="text-[clamp(30px,3.8vw,68px)] font-medium leading-[1.06] tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }} data-reveal>{info.need}</p>
                                </div>
                                <div className="mt-[clamp(60px,8vw,120px)] grid gap-10 lg:grid-cols-[1fr_1.5fr]">
                                    <div className="lg:sticky lg:top-28 lg:self-start">
                                        <p className="eyebrow text-navy-2" data-reveal>What we built</p>
                                        <div className="mt-8" data-reveal><Cta href="#contact" tone="navy">I need this too</Cta></div>
                                    </div>
                                    <ol className="border-b border-navy/10">
                                        {info.built.map((b, k) => <li key={b} className="cd-row flex items-baseline gap-[clamp(18px,3vw,50px)] border-t border-navy/10 py-[clamp(22px,2.4vw,38px)]"><span className="text-sm tabular-nums text-navy-2">0{k + 1}</span><span className="text-[clamp(23px,2.2vw,38px)] font-medium leading-[1.12] tracking-[-0.035em]" style={{ fontFamily: "var(--font-display)" }}>{b}</span></li>)}
                                    </ol>
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* close-ups, travelling with the scroll */}
                <section className="cd-pans py-[clamp(50px,6vw,100px)]" style={{ backgroundColor: w.surface }} aria-label="Closer look">
                    <div className="wrap grid gap-5 md:grid-cols-[1.6fr_1fr]">
                        <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-50px_rgba(10,31,68,.7)]"><img src={w.image} alt="" loading="lazy" className="cd-pan h-[clamp(260px,34vw,600px)] w-full object-cover" /></div>
                        <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[42px] border-[10px] border-ink bg-white shadow-[0_40px_80px_-50px_rgba(10,31,68,.7)]"><img src={w.image} alt="" loading="lazy" className="cd-pan h-[clamp(260px,34vw,580px)] w-full object-cover" /></div>
                    </div>
                </section>

                {info?.results && info.results.length > 0 && (
                    <section data-dark className="bg-ink py-[clamp(80px,9vw,140px)] text-off">
                        <div className="wrap"><p className="eyebrow text-glacier-3">Results</p><dl className="mt-10 grid gap-10 md:grid-cols-3">{info.results.map((r) => <div key={r.label}><dt className="sr-only">{r.label}</dt><dd className="text-[clamp(64px,8vw,140px)] font-light leading-none tracking-[-0.06em]" style={{ fontFamily: "var(--font-display)" }}>{r.value}</dd><p className="mt-4 max-w-[24ch] text-lg text-glacier-2">{r.label}</p></div>)}</dl></div>
                    </section>
                )}

                <section className="bg-lemon py-[clamp(44px,5vw,80px)]">
                    <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                        <p className="max-w-[20ch] text-[clamp(32px,3.8vw,66px)] font-medium leading-[1] tracking-[-0.05em]" style={{ fontFamily: "var(--font-display)" }}>Want something like this for your business?</p>
                        <div className="flex flex-wrap gap-3"><Cta href="#contact" tone="navy">Book a free call</Cta><Cta href="/services/web-development" tone="ghost">See how we build</Cta></div>
                    </div>
                </section>

                {similar.length > 0 && (
                    <section className="bg-off py-[clamp(70px,8vw,130px)]">
                        <div className="wrap">
                            <h2 className="t-m">More like this<span className="dot" /></h2>
                            <div className="mt-10 grid gap-5 md:grid-cols-2">
                                {similar.map((s) => (
                                    <a key={s.slug} href={`/case-studies/${s.slug}`} data-transition-title={s.title} data-cursor="Open" className="group block rounded-[28px] p-5" style={{ backgroundColor: s.surface }}>
                                        <span className="block overflow-hidden rounded-[18px]"><img src={s.image} alt={`${s.title} website`} loading="lazy" className="aspect-[2.09] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" /></span>
                                        <span className="mt-5 flex items-center justify-between gap-4 px-2 pb-1"><span className="text-[clamp(22px,2vw,34px)] font-medium tracking-[-0.04em]" style={{ fontFamily: "var(--font-display)" }}>{s.title}</span><span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-off transition-transform duration-500 group-hover:rotate-45"><Arrow size={16} /></span></span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <a href={`/case-studies/${next.slug}`} data-transition-title={next.title} data-cursor="Next" className="group relative block overflow-hidden" style={{ backgroundColor: next.surface }}>
                    <span className="wrap flex items-center justify-between gap-8 py-[clamp(60px,8vw,130px)]">
                        <span><span className="eyebrow">Next case</span><span className="mt-6 block text-[clamp(44px,7.6vw,146px)] font-light leading-[0.96] tracking-[-0.055em] transition-transform duration-700 group-hover:translate-x-4" style={{ fontFamily: "var(--font-display)" }}>{next.title}</span></span>
                        <span className="grid h-[clamp(64px,8vw,130px)] w-[clamp(64px,8vw,130px)] shrink-0 place-items-center rounded-full bg-navy text-off transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon group-hover:text-navy"><Arrow size={34} /></span>
                    </span>
                </a>
            </main>
        </div>
    );
}

export default function CasePage() {
    const { slug } = useParams();
    const w = WORK_ITEMS.find((x) => x.slug === slug);
    return w ? <Case key={w.slug} w={w} /> : <NotFound />;
}
