import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Arrow } from "../../components/common/ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Anything that floats in the scene. depth: how strongly it follows the pointer and flies off on scroll. */
function Float({ x, y, w, r = 0, depth = 1, bob = 0, children, className = "" }: { x: string; y: string; w: string; r?: number; depth?: number; bob?: number; children: ReactNode; className?: string }) {
    return (
        <div data-depth={depth} className={`hx-float absolute z-[4] ${className}`} style={{ left: x, top: y, width: w }}>
            <div className="hx-pop svc-bob" style={{ animationDelay: `${bob}s` }}>
                <div style={{ transform: `rotate(${r}deg)` }}>{children}</div>
            </div>
        </div>
    );
}

/** A glossy app tile: white face, a thick lower edge and a soft cast shadow, so it reads as a solid object */
function Tile({ slug }: { slug: string }) {
    return (
        <div className="relative grid aspect-square w-full place-items-center rounded-[26%] bg-[linear-gradient(160deg,#ffffff_0%,#f1f2f5_55%,#e3e6ec_100%)] shadow-[0_7px_0_#c3c9d4,0_26px_34px_-14px_rgba(10,31,68,.55)]">
            <span className="pointer-events-none absolute inset-x-[10%] top-[6%] h-[34%] rounded-[40%] bg-white/80 blur-[3px]" />
            {/* loaded straight away: half the ring is hidden at any moment, and lazy images would never load there */}
            <img src={`/images/platforms/${slug}.svg`} alt="" draggable={false} className="relative w-[50%]" />
        </div>
    );
}

const CHANNELS = ["instagram", "tiktok", "snapchat", "youtube", "facebook", "linkedin", "pinterest", "x", "threads", "whatsapp", "reddit"];

/**
 * Every channel we run, circling her on a tilted ring: tiles at the back pass behind her and shrink,
 * tiles at the front pass in front and grow. Two layers (behind / in front) so the ring truly wraps her.
 */
function Orbit() {
    const back = useRef<HTMLDivElement>(null);
    const front = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const b = back.current, f = front.current;
        if (!b || !f) return;
        const pairs = CHANNELS.map((_, i) => [b.children[i] as HTMLElement, f.children[i] as HTMLElement] as const);
        let turn = 0;
        const place = () => {
            const w = b.clientWidth, h = b.clientHeight, narrow = w < 768;
            const cx = w * 0.5, cy = h * (narrow ? 0.66 : 0.62), rx = w * (narrow ? 0.4 : 0.31), ry = h * (narrow ? 0.07 : 0.085);
            pairs.forEach(([pb, pf], i) => {
                const a = turn + (i / pairs.length) * Math.PI * 2;
                const s = Math.sin(a), d = (s + 1) / 2;
                const t = `translate(${cx + rx * Math.cos(a)}px, ${cy + ry * s}px) translate(-50%, -50%) scale(${(0.6 + 0.5 * d).toFixed(3)})`;
                for (const el of [pb, pf]) { el.style.transform = t; el.style.opacity = (0.5 + 0.5 * d).toFixed(2); }
                pb.style.visibility = s <= 0 ? "visible" : "hidden";
                pf.style.visibility = s > 0 ? "visible" : "hidden";
            });
        };
        place();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.addEventListener("resize", place);
            return () => window.removeEventListener("resize", place);
        }
        const tick = (_t: number, dt: number) => { turn += dt * 0.00014; place(); };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
    }, []);
    const ring = (ref: React.RefObject<HTMLDivElement | null>, z: string) => (
        <div ref={ref} aria-hidden="true" className={`hx-orbit pointer-events-none absolute inset-0 ${z}`}>
            {CHANNELS.map((s) => <div key={s} className="absolute left-0 top-0 w-[clamp(44px,4.1vw,74px)] will-change-transform"><Tile slug={s} /></div>)}
        </div>
    );
    return <>{ring(back, "z-[1]")}{ring(front, "z-[5]")}</>;
}

const Heart = ({ c = "#e23b4a" }: { c?: string }) => <svg viewBox="0 0 24 24" className="h-full" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" fill={c} /></svg>;
const Bubble = ({ c = "#0a1f44" }: { c?: string }) => <svg viewBox="0 0 24 24" className="h-full" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.5Z" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" /></svg>;
const Send = () => <svg viewBox="0 0 24 24" className="h-full" aria-hidden="true"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z" fill="none" stroke="#0a1f44" strokeWidth="2" strokeLinejoin="round" /></svg>;
const Save = () => <svg viewBox="0 0 24 24" className="h-full" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21Z" fill="none" stroke="#0a1f44" strokeWidth="2" strokeLinejoin="round" /></svg>;
const Check = () => <svg viewBox="0 0 24 24" className="h-full" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="#0a1f44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** The post's action row, shown in front of her legs so she steps out of the frame */
function PostBar() {
    return (
        <div className="flex h-full items-center gap-[6%] px-[6%]">
            <span className="h-[46%]"><Heart /></span>
            <span className="h-[46%]"><Bubble /></span>
            <span className="h-[46%]"><Send /></span>
            <span className="ml-auto h-[46%]"><Save /></span>
        </div>
    );
}

/**
 * The page's promise, acted out: a like, then a question, then a booking.
 * Notifications land one after another, then clear and start again.
 */
const STORY = [
    { icon: <Heart c="#fff" />, bg: "bg-[#e23b4a]", who: "mira.eats", line: "liked your reel" },
    { icon: <Bubble c="#fff" />, bg: "bg-navy", who: "arjun_k", line: "“Open this Sunday?”" },
    { icon: <Check />, bg: "bg-lemon", who: "New booking", line: "Sat, 8 pm · table for 4" },
];
function Story() {
    const [step, setStep] = useState(STORY.length);
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let n = 0;
        const t = window.setInterval(() => { n = (n + 1) % (STORY.length + 2); setStep(Math.min(n, STORY.length)); }, 1500);
        const first = window.setTimeout(() => setStep(0), 2200);
        return () => { window.clearInterval(t); window.clearTimeout(first); };
    }, []);
    return (
        <div className="flex flex-col gap-2" aria-hidden="true">
            {STORY.map((s, i) => (
                <div key={s.who} className={`flex items-center gap-2.5 rounded-2xl bg-white/95 p-2 pr-3.5 shadow-[0_18px_30px_-16px_rgba(10,31,68,.5)] ring-1 ring-navy/5 backdrop-blur transition-all duration-500 ease-[cubic-bezier(.2,.9,.25,1)] ${i < step ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"}`}>
                    <span className={`grid h-[clamp(26px,2.2vw,36px)] w-[clamp(26px,2.2vw,36px)] shrink-0 place-items-center rounded-full ${s.bg}`}><span className="block h-[52%] w-[52%] [&>svg]:h-full [&>svg]:w-full">{s.icon}</span></span>
                    <span className="min-w-0 text-[clamp(11px,0.85vw,14px)] leading-tight">
                        <b className="block font-semibold text-navy">{s.who}</b>
                        <span className="block truncate text-navy/65 max-md:whitespace-normal">{s.line}</span>
                    </span>
                    <span className="ml-auto self-start text-[10px] text-navy/40 max-md:hidden">now</span>
                </div>
            ))}
        </div>
    );
}

// the post, and the box her photo sits in: same width, so the jacket's cut edges line up with the post's edges
const FRAME = "absolute left-1/2 top-[47%] bottom-[5%] w-[clamp(280px,26vw,500px)] -translate-x-1/2 max-md:top-[36%] max-md:bottom-[7%] max-md:w-[76%]";
const BAR = "h-[clamp(36px,3.6vw,58px)]";
const PERSON_BOX = "absolute left-1/2 w-[clamp(280px,26vw,500px)] -translate-x-1/2 bottom-[calc(5%+clamp(36px,3.6vw,58px)+clamp(7px,0.62vw,12px))] max-md:w-[76%] max-md:bottom-[calc(7%+36px+2.6vw)]";

export default function SampleHero() {
    const root = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (ctx) => {
                const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
                if (!motion) return;
                // build-up: the headline rises, the post opens, she steps up through it, the channels pop in
                gsap.set(".hx-line", { yPercent: 110, opacity: 0 });
                gsap.set(".hx-frame", { scale: 0.86, opacity: 0 });
                gsap.set(".hx-person", { y: 120, opacity: 0 });
                gsap.set(".hx-pop", { scale: 0, rotate: -24, opacity: 0 });
                gsap.set(".hx-orbit", { scale: 0.7, opacity: 0 });
                gsap.set(".hx-card", { y: 40, opacity: 0 });
                gsap.set(".hx-copy > *", { y: 24, opacity: 0 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".hx-line", { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12 })
                    .to(".hx-frame", { scale: 1, opacity: 1, duration: 1, ease: "expo.out" }, "-=0.7")
                    .to(".hx-person", { y: 0, opacity: 1, duration: 1.3, ease: "expo.out" }, "-=0.8")
                    .to(".hx-orbit", { scale: 1, opacity: 1, duration: 1.4, ease: "expo.out" }, "-=1")
                    .to(".hx-pop", { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(1.8)", stagger: 0.06 }, "-=0.9")
                    .to(".hx-card", { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "-=0.8")
                    .to(".hx-copy > *", { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.06 }, "-=0.8");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);

                // scroll: the channels scatter, the headline drifts back, she leans in. Pinned on wide screens.
                const away = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: wide
                        ? { trigger: root.current, start: "top top", end: "+=90%", pin: true, scrub: 0.8, anticipatePin: 1 }
                        : { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
                });
                // explicit start values: scrolling back up always restores the finished intro
                away.fromTo(".hx-head", { y: 0, scale: 1, opacity: 1 }, { immediateRender: false, y: -90, scale: 0.92, opacity: 0.12 }, 0)
                    .to(".hx-float", { x: (_: number, el: HTMLElement) => (parseFloat(el.style.left) - 50) * 14 * Number(el.dataset.depth), y: (_: number, el: HTMLElement) => (parseFloat(el.style.top) - 50) * 8 * Number(el.dataset.depth) - 80, rotate: (i: number) => (i % 2 ? 30 : -30), opacity: 0 }, 0)
                    .fromTo(".hx-person", { scale: 1, opacity: 1 }, { immediateRender: false, scale: 1.06, transformOrigin: "50% 100%" }, 0)
                    .fromTo(".hx-frame", { scale: 1, opacity: 1 }, { immediateRender: false, scale: 1.06 }, 0)
                    .fromTo(".hx-orbit", { scale: 1, opacity: 1 }, { immediateRender: false, scale: 1.3, opacity: 0 }, 0);
                // on phones the band is the block under the scene, so it stays put
                if (wide) away.fromTo(".hx-band-in", { y: 0, opacity: 1 }, { immediateRender: false, y: 60, opacity: 0 }, 0);
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    // the floating pieces lean towards the pointer, nearer ones more
    useEffect(() => {
        const st = stage.current;
        if (!st || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const items = [...st.querySelectorAll<HTMLElement>(".hx-pop")].map((el) => {
            const d = Number(el.closest<HTMLElement>("[data-depth]")?.dataset.depth ?? 1);
            return { d, x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }) };
        });
        const move = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
            items.forEach((i) => { i.x(nx * 40 * i.d); i.y(ny * 28 * i.d); });
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, []);

    return (
        <section ref={root} data-hero className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[#f4f3ef] text-navy max-md:h-auto max-md:min-h-0">
            {/* a faint dot grid gives the light half some texture without adding objects */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.5] [background-image:radial-gradient(rgba(10,31,68,.13)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
            {/* the dark band she stands in */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[33%] bg-navy max-md:hidden" />

            {/* headline: she stands in front of it, like a magazine cover */}
            <div className="hx-head relative z-[1] pt-[clamp(96px,13svh,128px)] text-center max-md:pt-28">
                <h1 className="m-0 uppercase" style={{ fontFamily: "var(--font-display)", lineHeight: 0.86 }}>
                    <span className="block overflow-hidden pb-[0.06em]"><span className="hx-line block text-[clamp(26px,4.3vw,78px)] font-medium tracking-[-0.03em]">We turn scrolls into</span></span>
                    <span className="block overflow-hidden"><span className="hx-line block text-[clamp(60px,11.6vw,214px)] font-black tracking-[-0.055em]">Customers<span className="text-lemon-deep">.</span></span></span>
                </h1>
            </div>

            {/* the scene */}
            <div ref={stage} className="absolute inset-0 z-[2] max-md:relative max-md:inset-auto max-md:mt-[-4vw] max-md:h-[128vw] max-md:max-h-[700px]">
                {/* on phones the band sits under her feet inside the scene */}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[24%] bg-navy max-md:block" />

                {/* every channel, circling her (the back half of the ring passes behind the post) */}
                <Orbit />

                {/* the post she steps out of: a lemon frame behind her... */}
                <div className={`hx-frame ${FRAME} z-[2] flex flex-col rounded-[20px] bg-white p-[2.4%] shadow-[0_40px_60px_-30px_rgba(10,31,68,.55)]`}>
                    <div className="flex h-[clamp(34px,3.4vw,54px)] items-center gap-2 px-[4%]">
                        <img src="/favicon.svg" alt="" className="h-[60%] w-auto rounded-full ring-2 ring-lemon" />
                        <span className="text-[clamp(11px,0.9vw,15px)] font-semibold">zebaq</span>
                        <span className="rounded-full bg-navy px-2 py-0.5 text-[clamp(9px,0.7vw,11px)] font-semibold text-off">Follow</span>
                        <span className="ml-auto text-[clamp(11px,0.9vw,15px)] font-bold tracking-widest text-navy/50">···</span>
                    </div>
                    <div className="relative flex-1 overflow-hidden rounded-[12px] bg-lemon">
                        <span className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,rgba(255,255,255,.55),transparent_70%)]" />
                        <span className="absolute -bottom-[30%] left-1/2 aspect-square w-[130%] -translate-x-1/2 rounded-full border-[clamp(10px,1vw,18px)] border-white/35" />
                    </div>
                    <div className={BAR} />
                </div>

                {/* ...her: the photo fills the post's width, and her head rises out of the top */}
                <div className={`${PERSON_BOX} z-[3]`}>
                    <img src="/images/sample/creator.webp" alt="A creator in sunglasses and a pink puffer jacket" className="hx-person mx-auto block w-[95.2%] rounded-b-[12px]" />
                </div>

                {/* ...and the post's action row in front of her, so she steps out of the post */}
                <div aria-hidden="true" className={`hx-frame ${FRAME} pointer-events-none z-[4] flex flex-col justify-end`}>
                    <div className="rounded-b-[20px] bg-white px-[2.4%] pb-[2.4%] pt-[1%]"><div className={BAR}><PostBar /></div></div>
                </div>

                {/* what happens after the scroll: a like, a question, a booking */}
                <Float x="65%" y="35%" w="clamp(220px,17vw,300px)" depth={0.8} bob={-1.2} className="z-[6] max-md:hidden"><Story /></Float>
            </div>

            {/* inside the band: what we do on the left, the one clear action on the right */}
            <div className="hx-band-in absolute inset-x-0 bottom-0 z-[5] flex h-[33%] items-end justify-between gap-6 px-[clamp(16px,3.2vw,64px)] pb-[clamp(20px,4svh,44px)] text-off max-md:static max-md:h-auto max-md:flex-col max-md:items-stretch max-md:bg-navy max-md:pt-8">
                <div className="hx-copy max-w-[min(340px,22vw)] max-md:max-w-none">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-off ring-1 ring-white/15"><span className="h-1.5 w-1.5 rounded-full bg-lemon" />Social media marketing</span>
                    <p className="t-body mt-4 text-glacier-3">Strategy, reels, publishing and replies, run by one team across the channels your customers already use.</p>
                </div>
                <div className="flex w-[min(380px,27vw)] flex-col items-stretch gap-3 max-md:w-auto">
                    <div className="hx-card rounded-[22px] bg-lemon p-[clamp(18px,1.7vw,26px)] text-navy shadow-[0_30px_50px_-24px_rgba(0,0,0,.6)]">
                        <p className="text-[clamp(16px,1.25vw,20px)] font-medium leading-snug">Got a brief? Tell us what you're building. We'll take it from there.</p>
                        <a href="#contact" className="group mt-4 flex items-center justify-between rounded-full bg-navy py-2 pl-6 pr-2 text-[15px] font-semibold text-off transition-colors hover:bg-ink">Start a project<span className="grid h-10 w-10 place-items-center rounded-full bg-lemon text-navy transition-transform duration-500 group-hover:rotate-45"><Arrow size={16} /></span></a>
                    </div>
                    <a href="/careers" className="hx-card group flex items-center justify-between gap-3 px-2 text-[14px] font-medium text-glacier-3 transition-colors hover:text-off">
                        Built different? The door is always open.
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 ring-white/25 transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon group-hover:text-navy"><Arrow size={13} /></span>
                    </a>
                </div>
            </div>
        </section>
    );
}
