import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Arrow } from "../../components/common/ui";
import { LEADERS } from "../../data/shared/team";
import { TESTIMONIALS } from "../../data/shared/testimonials";

gsap.registerPlugin(useGSAP, ScrollTrigger);

import { DISPLAY, G } from "./style";

// Shared pieces for the new-style service page samples

/** Small rounded label above every section, like a sticker */
export function Tag({ children, dark }: { children: ReactNode; dark?: boolean }) {
    return <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] ${dark ? "bg-white/10 text-glacier-2 ring-1 ring-white/15" : "bg-white text-navy ring-1 ring-navy/10"}`}><span className="h-1.5 w-1.5 rounded-full bg-lemon-deep" />{children}</span>;
}

/** The highlighted word: a lemon marker stroke on light, lemon text on dark */
export function Hot({ children, dark }: { children: ReactNode; dark?: boolean }) {
    return (
        <span className="relative inline-block whitespace-nowrap">
            {!dark && <span className="absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.42em] -skew-x-6 rounded-[0.08em] bg-lemon" aria-hidden="true" />}
            <span className={`relative ${dark ? "text-lemon" : ""}`}>{children}</span>
        </span>
    );
}

/** Headline with one word lit */
export function Big({ pre, hot, post, className = "", dark }: { pre: string; hot: string; post?: string; className?: string; dark?: boolean }) {
    return (
        <h2 className={`text-[clamp(42px,6.2vw,112px)] ${className}`} style={DISPLAY}>
            {pre} <Hot dark={dark}>{hot}</Hot>
            {post && <> {post}</>}
            <span className="text-lemon-deep">.</span>
        </h2>
    );
}

export function Pill({ href = "#contact", children, tone = "navy" }: { href?: string; children: ReactNode; tone?: "navy" | "lemon" | "white" }) {
    const c = { navy: "bg-navy text-off hover:bg-ink", lemon: "bg-lemon text-navy hover:bg-off", white: "bg-white text-navy hover:bg-lemon" }[tone];
    const ic = { navy: "bg-lemon text-navy", lemon: "bg-navy text-lemon", white: "bg-navy text-off" }[tone];
    return <a href={href} className={`group inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-colors duration-300 ${c}`}>{children}<span className={`grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${ic}`}><Arrow size={16} /></span></a>;
}

/** "A brief, or a seat at the table": the two doors from the hero */
export function Doors({ className = "" }: { className?: string }) {
    return (
        <div className={`flex flex-col gap-3 ${className}`}>
            <div className="hx-card rounded-[22px] bg-lemon p-[clamp(18px,1.8vw,28px)] text-navy shadow-[0_30px_50px_-30px_rgba(10,31,68,.6)]">
                <p className="text-[clamp(17px,1.35vw,22px)] font-medium leading-snug">Got a brief? Tell us what you're building. We'll take it from there.</p>
                <a href="#contact" className="group mt-5 flex items-center justify-between rounded-full bg-navy py-2 pl-6 pr-2 text-[15px] font-semibold text-off transition-colors hover:bg-ink">Start a project<span className="grid h-10 w-10 place-items-center rounded-full bg-lemon text-navy transition-transform duration-500 group-hover:rotate-45"><Arrow size={16} /></span></a>
            </div>
            <a href="/careers" className="hx-card group flex items-center justify-between gap-4 rounded-[22px] bg-ink p-[clamp(18px,1.8vw,26px)] text-off shadow-[0_30px_50px_-30px_rgba(10,31,68,.6)]">
                <span className="text-[clamp(16px,1.2vw,20px)] font-medium leading-snug">Built different? The door is always open.</span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-off text-navy transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon"><Arrow size={16} /></span>
            </a>
        </div>
    );
}

/** Both founders, by name */
export function Founder({ topic }: { topic: string }) {
    const [a, b] = LEADERS;
    const first = (n: string) => n.split(" ")[0];
    return (
        <section className="bg-off pb-[clamp(60px,7vw,110px)]">
            <div className="wrap">
                <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] bg-lemon p-5 pr-6 text-navy lg:flex-row lg:items-center lg:rounded-full" data-reveal>
                    <div className="flex items-center gap-4">
                        <span className="flex shrink-0 -space-x-4">{[a, b].map((m) => <img key={m.name} src={m.photo} alt={m.name} className="h-16 w-16 rounded-full object-cover ring-4 ring-white" />)}</span>
                        <p className="text-[clamp(17px,1.4vw,22px)] leading-snug">Hey 👋 we are <b>{a.name}</b> and <b>{b.name}</b>, founders of ZEBAQ.<br /><span className="text-navy/70">Let's talk about {topic}. You will hear back from one of us.</span></p>
                    </div>
                    <div className="flex flex-wrap gap-2"><Pill>Talk to {first(a.name)}</Pill><Pill tone="white">Talk to {first(b.name)}</Pill></div>
                </div>
            </div>
        </section>
    );
}

/** One real client quote */
export function Quote({ index = 0 }: { index?: number }) {
    const t = TESTIMONIALS[index];
    const who = t.company && t.company !== "Add company" ? t.company : t.name;
    return (
        <section className="bg-off pb-[clamp(80px,9vw,150px)] text-navy">
            <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
                <div><Tag>Client stories</Tag><Big pre="Don't take our" hot="word" post="for it" className="mt-6 max-w-[10ch]" /></div>
                <figure className="relative rounded-[28px] bg-white p-[clamp(26px,3.4vw,56px)] ring-1 ring-navy/5" data-reveal>
                    <img src={G("thumbs-up")} alt="" aria-hidden="true" className="absolute -right-4 -top-8 w-[clamp(70px,7vw,110px)] rotate-12" />
                    <blockquote className="text-[clamp(22px,2.2vw,36px)] font-medium leading-[1.25] tracking-[-0.03em]" style={{ fontFamily: "var(--font-display)" }}>“{t.quote}”</blockquote>
                    <figcaption className="mt-8 flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-navy font-semibold text-off">{who.charAt(0)}</span><span><b className="block">{who}</b><span className="text-sm text-navy-2">{t.service}</span></span></figcaption>
                </figure>
            </div>
        </section>
    );
}

/** The closing panel grows to meet you as it arrives */
export function Closing({ pre, hot, post = "", sub, primary = "Start a project" }: { pre: string; hot: string; post?: string; sub: string; primary?: string }) {
    const root = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.fromTo(".cl-panel", { scale: 0.82, rotate: -2 }, { scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } });
                gsap.fromTo(".cl-rocket", { x: -200, y: 200, rotate: -20 }, { x: 0, y: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } });
            });
            return () => mm.revert();
        },
        { scope: root }
    );
    return (
        <section ref={root} className="overflow-hidden bg-off pb-[clamp(80px,9vw,150px)]">
            <div className="wrap">
                <div className="cl-panel relative overflow-hidden bg-ink px-6 py-[clamp(70px,9vw,140px)] text-center text-off [clip-path:polygon(0_0,100%_0,100%_calc(100%-64px),calc(100%-64px)_100%,0_100%)]" style={{ borderRadius: 36 }}>
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,234,59,.2),transparent_65%)]" />
                    <img src={G("rocket")} alt="" aria-hidden="true" className="cl-rocket absolute right-[8%] top-[14%] w-[clamp(70px,9vw,150px)]" />
                    <img src={G("red-heart")} alt="" aria-hidden="true" className="svc-bob absolute bottom-[16%] left-[7%] w-[clamp(56px,6vw,100px)] -rotate-12" style={{ animationDelay: "-2s" }} />
                    <Tag dark>Ready?</Tag>
                    <h2 className="relative mx-auto mt-6 max-w-[15ch] text-[clamp(44px,6.6vw,120px)]" style={DISPLAY}>{pre} <span className="text-lemon">{hot}</span>{post}</h2>
                    <p className="relative mx-auto mt-6 max-w-md text-lg text-glacier-2">{sub}</p>
                    <div className="relative mt-9 flex flex-wrap justify-center gap-3"><Pill tone="lemon">{primary}</Pill><Pill href="/careers" tone="white">Join the team</Pill></div>
                </div>
            </div>
        </section>
    );
}
