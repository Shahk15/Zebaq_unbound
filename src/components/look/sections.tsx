import { useRef, useState, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Arrow } from "../common/ui";
import { Logo, NameField } from "../svc/ui";
import { WORK_ITEMS } from "../../data/work";
import { CASE_INFO } from "../../data/case-studies";
import { PLATFORM_NAMES } from "../../data/services/platforms";
import type { ServiceLook } from "../../data/services/look";
import type { ServicePageContent } from "../../data/services/page-types";
import { Big, Hot, Pill, Tag } from "./kit";
import { DISPLAY, G } from "./style";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PAD = "py-[clamp(80px,9vw,150px)]";
const motion = (fn: () => void) => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", fn);
    return () => mm.revert();
};

/* ── Statement: the words light up as you read, client logos pop in ── */
const LOGOS = ["royalblessings", "utopia", "queensdesign", "chicoschoice", "insomnia", "abest", "nirvanix", "cogleus", "kashatraining", "velocitality", "palmresidential", "bubbletail"];

export function Statement({ data }: { data: ServiceLook["statement"] }) {
    const root = useRef<HTMLElement>(null);
    useGSAP(() => motion(() => {
        gsap.fromTo(".st-word", { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.3, scrollTrigger: { trigger: ".st-text", start: "top 82%", end: "bottom 50%", scrub: true } });
        gsap.from(".st-logo", { y: 30, opacity: 0, rotate: (i: number) => (i % 2 ? 6 : -6), duration: 0.9, ease: "back.out(1.6)", stagger: 0.04, scrollTrigger: { trigger: ".st-logos", start: "top 88%", once: true } });
    }), { scope: root });
    return (
        <section ref={root} className={`bg-off text-navy ${PAD}`}>
            <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
                <div><Tag>{data.tag}</Tag><h2 className="mt-7 text-[clamp(44px,6.2vw,114px)]" style={DISPLAY} data-reveal>{data.pre} <Hot>{data.hot}</Hot><span className="text-lemon-deep">.</span></h2></div>
                <div>
                    <p className="st-text text-[clamp(20px,1.7vw,28px)] font-medium leading-[1.4] tracking-[-0.02em]">{data.text.split(" ").map((w, i) => <span key={i} className="st-word">{w} </span>)}</p>
                    <p className="mt-10 text-sm font-semibold">Businesses we have worked with</p>
                    <div className="st-logos mt-4 grid grid-cols-4 gap-2">{LOGOS.map((l) => <span key={l} className="st-logo grid aspect-[3/2] place-items-center rounded-xl bg-white p-3 ring-1 ring-navy/5"><img src={`/images/clientslogo/${l}.png`} alt="" loading="lazy" className="max-h-full w-auto object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" /></span>)}</div>
                </div>
            </div>
        </section>
    );
}

/* ── What you get: cards with spinning 3D objects, a photo and the whole-stack door ── */
export function Included({ data, icons }: { data: ServicePageContent["benefits"]; icons: string[] }) {
    const root = useRef<HTMLElement>(null);
    useGSAP(() => motion(() => {
        gsap.utils.toArray<HTMLElement>(".inc-obj").forEach((o) => gsap.fromTo(o, { rotate: -50, scale: 0.4, x: 40, y: -40 }, { rotate: 6, scale: 1, x: 0, y: 0, ease: "back.out(1.6)", duration: 1.2, scrollTrigger: { trigger: o, start: "top 92%", once: true } }));
        gsap.from(".inc-grid > *", { y: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06, clearProps: "transform,opacity", scrollTrigger: { trigger: ".inc-grid", start: "top 85%", once: true } });
    }), { scope: root });
    const [first, ...rest] = data.title.split(" ");
    const hot = rest.pop() ?? "";
    return (
        <section ref={root} className={`bg-[#f2f1ec] text-navy ${PAD}`}>
            <div className="wrap">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div><Tag>What it does for you</Tag><Big pre={[first, ...rest].join(" ")} hot={hot} className="mt-6 max-w-[14ch]" /></div>
                    <Pill href="#plan">{data.cta}</Pill>
                </div>
                <div className="inc-grid mt-[clamp(36px,4vw,64px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {data.items.map((s, i) => (
                        <a key={s.t} href="#book" className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] bg-white p-7 ring-1 ring-navy/5 transition-shadow duration-500 hover:shadow-[0_40px_60px_-40px_rgba(10,31,68,.55)]">
                            <img src={G(icons[i] ?? "sparkles")} alt="" loading="lazy" className="inc-obj absolute -right-3 -top-3 w-[104px] rotate-6 transition-transform duration-700 ease-[cubic-bezier(.2,.9,.2,1.2)] group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:rotate-[-6deg] group-hover:scale-110" />
                            <span className="text-[clamp(30px,2.4vw,40px)] text-lemon-deep" style={DISPLAY}>{String(i + 1).padStart(2, "0")}</span>
                            <span>
                                <span className="block max-w-[20ch] text-[clamp(21px,1.6vw,26px)] font-semibold tracking-[-0.03em]">{s.t}</span>
                                <span className="mt-2 block max-w-[34ch] pr-10 text-[15px] leading-relaxed text-navy-2">{s.d}</span>
                            </span>
                            <span className="absolute bottom-6 right-6 grid h-10 w-10 place-items-center rounded-full ring-1 ring-navy/15 transition-all duration-500 group-hover:rotate-45 group-hover:bg-navy group-hover:text-off group-hover:ring-0"><Arrow size={15} /></span>
                        </a>
                    ))}
                    <div className="relative min-h-[250px] overflow-hidden rounded-[26px]"><img src={`/images/services/${data.photo}.webp`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div>
                    <a href="#book" className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] bg-navy p-7 text-off">
                        <img src={G("rocket")} alt="" loading="lazy" className="absolute -right-2 -top-2 w-[120px] transition-transform duration-700 group-hover:-translate-y-4 group-hover:translate-x-4" />
                        <span className="text-[clamp(30px,2.4vw,40px)] text-lemon" style={DISPLAY}>+</span>
                        <span><span className="block text-[clamp(21px,1.6vw,26px)] font-semibold tracking-[-0.03em]">Not sure where to start?</span><span className="mt-2 block text-[15px] leading-relaxed text-glacier-2">Tell us the goal. We will put the plan together.</span></span>
                        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-navy">Book a free call <Arrow size={14} /></span>
                    </a>
                </div>
            </div>
        </section>
    );
}

/* ── The difference: the usual way, crossed out; ours, ticked ─────────── */
export function Difference({ data }: { data: ServiceLook["diff"] }) {
    const root = useRef<HTMLElement>(null);
    useGSAP(() => motion(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".df-cards", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
        tl.from(".df-ours", { xPercent: 40, rotate: 6, opacity: 0, duration: 1 }, 0)
            .to(".df-usual", { scale: 0.94, rotate: -2, opacity: 0.6, duration: 1 }, 0.2)
            .fromTo(".df-strike", { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.15 }, 0.3)
            .from(".df-check", { scale: 0, rotate: -90, duration: 0.3, stagger: 0.15 }, 0.5);
    }), { scope: root });
    return (
        <section ref={root} data-dark className={`relative overflow-hidden bg-ink text-off ${PAD}`}>
            <div className="wrap text-center"><Tag dark>The ZEBAQ difference</Tag><h2 className="mx-auto mt-6 max-w-[16ch] text-[clamp(40px,5.6vw,100px)]" style={DISPLAY}>{data.pre} <span className="text-lemon">{data.hot}</span><span className="text-lemon">.</span></h2></div>
            <div className="df-cards wrap mt-[clamp(40px,5vw,80px)] grid gap-5 md:grid-cols-2">
                <div className="df-usual rounded-[28px] p-[clamp(24px,3vw,48px)] ring-1 ring-white/15">
                    <h3 className="text-[clamp(26px,2.4vw,40px)]">The usual way</h3>
                    <ul className="mt-7 space-y-4">{data.usual.map((t) => <li key={t} className="flex items-center gap-4 text-[17px] text-glacier-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10">✕</span><span className="relative">{t}<span className="df-strike absolute inset-x-0 top-1/2 h-[2px] origin-left bg-red-400/80" /></span></li>)}</ul>
                </div>
                <div className="df-ours relative overflow-hidden bg-lemon p-[clamp(24px,3vw,48px)] text-navy [clip-path:polygon(0_0,100%_0,100%_calc(100%-48px),calc(100%-48px)_100%,0_100%)]" style={{ borderRadius: 28 }}>
                    <img src={G("check-mark-button")} alt="" aria-hidden="true" className="absolute -right-4 -top-4 w-[clamp(80px,8vw,130px)] rotate-12" />
                    <h3 className="text-[clamp(26px,2.4vw,40px)]">The ZEBAQ way</h3>
                    <ul className="mt-7 space-y-4">{data.ours.map((t) => <li key={t} className="flex items-center gap-4 text-[17px] font-medium"><span className="df-check grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-lemon">✓</span>{t}</li>)}</ul>
                    <a href="#book" className="mt-9 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-off transition-colors hover:bg-ink">I want it this way <Arrow size={14} /></a>
                </div>
            </div>
        </section>
    );
}

/* ── Try it: the interactive demo, with the visitor's name in it ──────── */
export function TryIt({ copy, Demo }: { copy: ServicePageContent["demoCopy"]; Demo: ComponentType }) {
    const words = copy.title.split(" ");
    const hot = words.pop() ?? "";
    return (
        <section id="demo" className={`bg-glacier text-navy ${PAD}`}>
            <div className="wrap">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div><Tag>{copy.eyebrow}</Tag><Big pre={words.join(" ")} hot={hot} className="mt-6" /><p className="mt-5 max-w-md text-navy-2">{copy.text}</p></div>
                    <NameField />
                </div>
                <div className="mt-10" data-reveal><Demo /></div>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <Pill href="#book">{copy.cta}</Pill>
                    <a href="#plan" className="text-[15px] font-semibold underline decoration-lemon-deep decoration-2 underline-offset-4">Build my plan first</a>
                    <span className="text-[13px] text-navy-2">An illustration of how it works. Real results depend on your market, offer and budget.</span>
                </div>
            </div>
        </section>
    );
}

/* ── Before and after: each card flips from "today" to "with us" as it arrives ── */
export function Scenes({ data }: { data: ServicePageContent["scenes"] }) {
    const root = useRef<HTMLElement>(null);
    const [after, setAfter] = useState<boolean[]>(data.items.map(() => false));
    const flip = (i: number, v: boolean) => setAfter((a) => a.map((x, k) => (k === i ? v : x)));
    useGSAP(() => {
        gsap.utils.toArray<HTMLElement>(".sc-card").forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 55%", once: true, onEnter: () => gsap.delayedCall(0.25 * i, () => flip(i, true)) }));
    }, { scope: root });
    const words = data.title.split(" ");
    const hot = words.pop() ?? "";
    return (
        <section ref={root} className={`bg-off text-navy ${PAD}`}>
            <div className="wrap">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div><Tag>In your world</Tag><Big pre={words.join(" ")} hot={hot} className="mt-6 max-w-[16ch]" /></div>
                    <p className="max-w-sm text-navy-2">Tap a card to flip between today and life with ZEBAQ.</p>
                </div>
                <div className="mt-[clamp(36px,4vw,64px)] grid gap-4 md:grid-cols-3">
                    {data.items.map((s, i) => (
                        <div key={s.who} className="sc-card relative min-h-[480px] overflow-hidden rounded-[28px] text-off">
                            <img src={`/images/services/${s.photo}.webp`} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${after[i] ? "scale-100 saturate-100" : "scale-110 saturate-0"}`} />
                            <span className={`absolute inset-0 transition-colors duration-1000 ${after[i] ? "bg-[linear-gradient(180deg,rgba(7,22,49,.05),rgba(7,22,49,.9))]" : "bg-[linear-gradient(180deg,rgba(7,22,49,.45),rgba(7,22,49,.95))]"}`} />
                            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                                <span className="rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-navy">{s.who}</span>
                                <button type="button" onClick={() => flip(i, !after[i])} aria-pressed={after[i]} className="flex items-center gap-2 rounded-full bg-ink/70 p-1 text-[12px] font-semibold backdrop-blur">
                                    <span className={`rounded-full px-3 py-1 transition-colors ${after[i] ? "" : "bg-white text-navy"}`}>Today</span>
                                    <span className={`rounded-full px-3 py-1 transition-colors ${after[i] ? "bg-lemon text-navy" : ""}`}>With us</span>
                                </button>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-6">
                                <div className="grid">
                                    <p className={`[grid-area:1/1] text-[clamp(20px,1.6vw,26px)] font-medium leading-snug tracking-[-0.02em] transition-all duration-700 ${after[i] ? "translate-y-4 opacity-0" : "opacity-100"}`}>{s.before}</p>
                                    <p className={`[grid-area:1/1] text-[clamp(20px,1.6vw,26px)] font-medium leading-snug tracking-[-0.02em] transition-all duration-700 ${after[i] ? "opacity-100" : "-translate-y-4 opacity-0"}`}><span className="text-lemon">✓ </span>{s.after}</p>
                                </div>
                                <a href="#book" className="mt-6 inline-flex items-center gap-2 rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-navy">That's my business <Arrow size={14} /></a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ── How we work: steps light up along a drawn line ─────────────────── */
export function Steps({ data }: { data: ServiceLook["steps"] }) {
    const root = useRef<HTMLElement>(null);
    useGSAP(() => motion(() => {
        const steps = gsap.utils.toArray<HTMLElement>(".bd-step");
        gsap.set(steps, { opacity: 0.18, y: 30 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".bd-grid", start: "top 78%", end: "bottom 50%", scrub: 0.6 } });
        tl.fromTo(".bd-line", { scaleX: 0 }, { scaleX: 1, duration: steps.length, ease: "none" }, 0);
        steps.forEach((s, i) => tl.to(s, { opacity: 1, y: 0, duration: 1 }, i));
    }), { scope: root });
    return (
        <section ref={root} className={`bg-off text-navy ${PAD}`}>
            <div className="wrap text-center"><Tag>How we work</Tag><h2 className="mx-auto mt-6 max-w-[18ch] text-[clamp(40px,5.6vw,100px)]" style={DISPLAY}>{data.pre} <Hot>{data.hot}</Hot><span className="text-lemon-deep">.</span></h2></div>
            <div className="bd-grid wrap relative mt-[clamp(40px,5vw,80px)]">
                <span className="bd-line absolute left-[4%] right-[4%] top-[46px] hidden h-[3px] origin-left rounded bg-lemon-deep md:block" />
                <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                    {data.items.map((s, k) => (
                        <li key={s.t} className="bd-step">
                            <span className="grid h-[92px] w-[92px] place-items-center rounded-[26px] bg-white shadow-[0_24px_40px_-24px_rgba(10,31,68,.5)] ring-1 ring-navy/5"><img src={G(s.i)} alt="" className="w-16" /></span>
                            <p className="mt-6 text-[clamp(40px,3.6vw,60px)]" style={DISPLAY}>{String(k + 1).padStart(2, "0")}</p>
                            <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.03em]">{s.t}</h3>
                            <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-navy-2">{s.d}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/* ── Real work: dark cards, video on hover ──────────────────────────── */
export function Work({ data }: { data: ServicePageContent["proof"] }) {
    const list = data.slugs.map((s) => WORK_ITEMS.find((w) => w.slug === s)).filter((w) => !!w);
    const words = data.title.split(" ");
    const hot = words.pop() ?? "";
    return (
        <section className={`bg-[#f2f1ec] text-navy ${PAD}`}>
            <div className="wrap flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div><Tag>Real projects</Tag><Big pre={words.join(" ")} hot={hot} className="mt-6 max-w-[14ch]" /></div>
                <Pill href="/case-studies">See every case study</Pill>
            </div>
            <div className="wrap mt-10 grid gap-5 lg:grid-cols-3" data-reveal>
                {list.map((w) => {
                    const c = CASE_INFO[w.slug];
                    return (
                        <a key={w.slug} href={w.href} data-cursor="Open" data-transition-title={w.title} className="group flex flex-col gap-5 rounded-[26px] bg-ink p-4 text-off">
                            <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px]">
                                <img src={w.image} alt={`${w.title} website`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                                {w.video && <video src={w.video} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100" onMouseEnter={(e) => void e.currentTarget.play().catch(() => {})} />}
                            </span>
                            <span className="block px-2 pb-2">
                                <span className="inline-block rounded-full bg-lemon px-3 py-1 text-[12px] font-semibold text-navy">{c?.type ?? w.category}</span>
                                <span className="mt-4 block text-[clamp(24px,2vw,32px)] leading-[1]" style={DISPLAY}>{w.title}</span>
                                {c && <span className="mt-3 block text-[15px] leading-relaxed text-glacier-2">{c.headline}</span>}
                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lemon">Open the case <Arrow size={14} /></span>
                            </span>
                        </a>
                    );
                })}
            </div>
        </section>
    );
}

/* ── The tools: logos orbit the headline, gathering as you scroll ────── */
const SPOTS = [[6, 12], [20, 4], [36, 10], [62, 6], [80, 12], [93, 6], [3, 46], [94, 44], [10, 80], [24, 92], [44, 86], [60, 94], [76, 84], [91, 80], [14, 28], [86, 26]];

export function Cloud({ data, logos }: { data: ServiceLook["cloud"]; logos: string[] }) {
    const root = useRef<HTMLElement>(null);
    const list = logos.slice(0, SPOTS.length);
    useGSAP(() => motion(() => {
        gsap.utils.toArray<HTMLElement>(".tk-logo").forEach((el, i) => {
            const [x, y] = SPOTS[i];
            gsap.fromTo(el, { x: (50 - x) * 9, y: (50 - y) * 6, scale: 0.3, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "center 55%", scrub: 0.8 } });
        });
    }), { scope: root });
    return (
        <section ref={root} className="relative overflow-hidden bg-off py-[clamp(140px,16vw,260px)] text-navy">
            {list.map((s, i) => (
                <span key={s} className={`tk-logo absolute ${SPOTS[i][1] > 20 && SPOTS[i][1] < 75 ? "max-md:hidden" : ""}`} style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }} title={PLATFORM_NAMES[s]?.name}>
                    <span className="svc-bob grid h-[clamp(48px,4.6vw,76px)] w-[clamp(48px,4.6vw,76px)] place-items-center rounded-[24%] bg-white shadow-[0_20px_34px_-16px_rgba(10,31,68,.45)] ring-1 ring-navy/5" style={{ animationDelay: `${i * -0.6}s` }}><Logo slug={s} size={34} className="h-[52%] w-[52%]" /></span>
                </span>
            ))}
            <div className="wrap relative text-center">
                <Tag>Platforms we work with</Tag>
                <h2 className="mx-auto mt-6 max-w-[16ch] text-[clamp(38px,5vw,90px)]" style={DISPLAY}>{data.pre} <Hot>{data.hot}</Hot><span className="text-lemon-deep">.</span></h2>
                <p className="mx-auto mt-6 max-w-xl text-[clamp(16px,1.2vw,19px)] leading-relaxed text-navy-2">{data.text}</p>
                <a href="#book" className="mt-6 inline-block text-sm font-semibold underline decoration-lemon-deep decoration-2 underline-offset-4">Use something else? Ask us</a>
            </div>
        </section>
    );
}

/* ── Questions ──────────────────────────────────────────────────────── */
export function Faq({ items }: { items: ServicePageContent["faq"] }) {
    const [open, setOpen] = useState(0);
    return (
        <section className={`bg-off text-navy ${PAD}`}>
            <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
                <div>
                    <Tag>Good to know</Tag>
                    <Big pre="Questions," hot="answered" className="mt-6 max-w-[10ch]" />
                    <p className="mt-6 max-w-sm text-lg text-navy-2">Something else on your mind? Ask it on the call.</p>
                    <div className="mt-7"><Pill href="#book">Ask us directly</Pill></div>
                </div>
                <ul className="space-y-3">
                    {items.map((f, i) => (
                        <li key={f.q} className={`overflow-hidden rounded-[22px] transition-colors duration-500 ${open === i ? "bg-navy text-off" : "bg-white"}`}>
                            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[clamp(18px,1.4vw,23px)] font-semibold tracking-[-0.02em]">
                                {f.q}
                                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xl font-light transition-all duration-500 ${open === i ? "rotate-45 bg-lemon text-navy" : "bg-glacier"}`}>+</span>
                            </button>
                            <div className={`grid transition-[grid-template-rows] duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                <div className="overflow-hidden"><p className="max-w-2xl px-6 pb-6 text-[17px] leading-relaxed text-glacier-2">{f.a}</p></div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
