import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Logo } from "../svc/ui";
import { useBiz } from "../svc/store";
import type { ServiceLook } from "../../data/services/look";
import type { ServicePageContent } from "../../data/services/page-types";
import { Doors, Hot } from "./kit";
import { MockScreen } from "./mocks";
import { DISPLAY, G } from "./style";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** A floating prop around the hero screen */
function F({ x, y, w, d = 1, r = 0, b = 0, children, cls = "" }: { x: string; y: string; w: string; d?: number; r?: number; b?: number; children: ReactNode; cls?: string }) {
    return <div data-depth={d} className={`wh-float absolute z-[3] ${cls}`} style={{ left: x, top: y, width: w }}><div className="wh-pop svc-bob" style={{ animationDelay: `${b}s` }}><div style={{ transform: `rotate(${r}deg)` }}>{children}</div></div></div>;
}

const CARD = "rounded-2xl bg-white p-4 shadow-xl";
const CARD_SPOTS: [string, string, number, number][] = [["-20%", "2%", -6, -1], ["98%", "8%", 5, -2], ["-22%", "44%", 4, -1.6]];
const PROP_SPOTS: [string, string, string, number][] = [["88%", "-10%", "clamp(70px,7vw,120px)", -12], ["-5%", "-10%", "clamp(64px,6vw,110px)", 10], ["40%", "84%", "clamp(64px,6vw,110px)", -8], ["78%", "86%", "clamp(56px,5vw,96px)", 12]];

/** The web page keeps its own cards: code, brand colours, a paid order */
function WebCards() {
    return [
        <div key="code" className="rounded-2xl bg-ink p-4 font-mono text-[11px] leading-relaxed text-glacier-2 shadow-xl"><p><span className="text-lemon">&lt;Hero</span></p><p className="pl-3">title=<span className="text-[#9fe2a4]">"Made for you"</span></p><p className="pl-3">cta=<span className="text-[#9fe2a4]">"Shop now"</span></p><p><span className="text-lemon">/&gt;</span></p></div>,
        <div key="brand" className={CARD}><p className="text-[11px] font-semibold text-navy-2">Brand colours</p><div className="mt-2 flex gap-1.5">{["#0a1f44", "#f5ea3b", "#cfe1ee", "#f7f6f1"].map((c) => <span key={c} className="h-8 flex-1 rounded-md ring-1 ring-navy/10" style={{ background: c }} />)}</div><p className="mt-3 text-[22px] leading-none" style={DISPLAY}>Aa</p></div>,
        <div key="paid" className={CARD}><p className="flex items-center gap-2 text-[12px] font-semibold"><Logo slug="stripe" size={16} />Order received</p><p className="mt-2 text-[24px] leading-none" style={DISPLAY}>Paid</p><p className="mt-1 text-[11px] text-navy-2">Confirmation sent to customer</p></div>,
    ];
}

/** Every service's opening: big words, a screen that builds itself, the things that happen around it */
export default function ServiceHero({ look, hero }: { look: ServiceLook; hero: ServicePageContent["hero"] }) {
    const root = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const biz = useBiz();
    const h = look.hero;
    const [pre, post] = h.big.split(h.hot);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (ctx) => {
                const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
                if (!motion) return;
                gsap.set(".wh-line", { yPercent: 105 });
                gsap.set(".wh-screen", { y: 160, rotateX: 26, opacity: 0, transformPerspective: 1600, transformOrigin: "50% 100%" });
                gsap.set(".wh-pop", { scale: 0, rotate: -30, opacity: 0 });
                gsap.set([".hx-card", ".wh-fade"], { y: 30, opacity: 0 });
                gsap.set(".wh-skel", { opacity: 1 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".wh-line", { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 })
                    .to(".wh-screen", { y: 0, rotateX: 0, opacity: 1, duration: 1.5, ease: "expo.out" }, "-=0.9")
                    .to(".wh-skel", { opacity: 0, duration: 0.6, ease: "power2.out", stagger: 0.12 }, "-=0.5")
                    .to(".wh-pop", { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(1.8)", stagger: 0.05 }, "-=1.4")
                    .to([".hx-card", ".wh-fade"], { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "-=0.9");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);
                if (wide) {
                    // as you scroll on, the props drift apart; nothing pins, nothing zooms
                    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 } })
                        .to(".wh-title", { yPercent: -25 }, 0)
                        .to(".wh-float", { y: (i: number) => (i % 2 ? -140 : 140), x: (i: number) => (i % 3 === 0 ? -120 : 120), rotate: (i: number) => (i % 2 ? 20 : -20) }, 0);
                }
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    // props lean towards the pointer
    useEffect(() => {
        const st = stage.current;
        if (!st || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const items = [...st.querySelectorAll<HTMLElement>(".wh-pop")].map((el) => {
            const d = Number(el.closest<HTMLElement>("[data-depth]")?.dataset.depth ?? 1);
            return { d, x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }) };
        });
        const move = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
            items.forEach((i) => { i.x(nx * 50 * i.d); i.y(ny * 36 * i.d); });
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, []);

    const cards = h.mock === "site"
        ? WebCards()
        : hero.floats.map((f) => (
              <div key={f.title} className={CARD}>
                  <span className="flex items-center gap-3"><Logo slug={f.logo} size={26} /><span className="min-w-0"><b className="block text-[13.5px] leading-tight">{f.title.replace("{biz}", biz)}</b><span className="mt-0.5 block text-[12px] leading-snug text-navy-2">{f.sub.replace("{biz}", biz)}</span></span></span>
              </div>
          ));

    return (
        <section ref={root} data-hero className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[linear-gradient(180deg,#f4f3ef,#e8e7e2)] text-navy max-md:h-auto max-md:min-h-0 max-md:pb-6">
            <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(10,31,68,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(10,31,68,.06)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
            <h1 className="wh-title relative z-[1] px-4 pt-[clamp(100px,13svh,140px)] text-center" style={DISPLAY}>
                <span className="block overflow-hidden"><span className="wh-line block text-[clamp(22px,3.8vw,64px)] font-semibold tracking-[-0.03em]">{h.small}</span></span>
                <span className="block overflow-hidden pb-[0.05em]"><span className="wh-line block whitespace-nowrap" style={{ fontSize: `clamp(34px, min(12.6vw, 19svh, ${(112 / h.big.length).toFixed(2)}vw), 240px)` }}>{pre}<Hot>{h.hot}</Hot>{post.replace(/\.$/, "")}<span className="text-lemon-deep">.</span></span></span>
            </h1>

            <div ref={stage} className="relative z-[2] mx-auto mt-[clamp(14px,2.4svh,30px)] w-[min(980px,56vw,calc((100svh-380px)*1.55))] max-md:mt-6 max-md:w-[92vw]">
                <div className="wh-screen relative overflow-hidden rounded-[22px] bg-white shadow-[0_80px_120px_-60px_rgba(10,31,68,.8)]">
                    <div className="flex items-center gap-2 border-b border-navy/10 px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" /><span className="mx-auto flex items-center gap-2 rounded-full bg-navy/5 px-6 py-1 text-[12px] text-navy/60">🔒 {h.url}</span></div>
                    <div className="relative aspect-video"><MockScreen kind={h.mock} /></div>
                </div>
                {cards.map((c, i) => <F key={i} x={CARD_SPOTS[i][0]} y={CARD_SPOTS[i][1]} w="clamp(150px,14vw,230px)" d={1.2} r={CARD_SPOTS[i][2]} b={CARD_SPOTS[i][3]} cls="max-md:hidden">{c}</F>)}
                {h.props.map((p, i) => <F key={p} x={PROP_SPOTS[i][0]} y={PROP_SPOTS[i][1]} w={PROP_SPOTS[i][2]} d={1.3 + i * 0.1} r={PROP_SPOTS[i][3]} b={-0.7 * i}><img src={G(p)} alt="" className="w-full drop-shadow-[0_22px_20px_rgba(10,31,68,.3)]" /></F>)}
            </div>

            <div className="absolute bottom-[clamp(20px,4svh,44px)] left-[clamp(16px,3.2vw,64px)] z-[6] max-w-[min(320px,19vw)] max-md:static max-md:mx-4 max-md:mt-10 max-md:max-w-none">
                <p className="wh-fade text-[clamp(15px,1.1vw,18px)] leading-relaxed text-navy-2">{hero.text}</p>
            </div>
            <Doors className="absolute bottom-[clamp(20px,4svh,44px)] right-[clamp(16px,3.2vw,64px)] z-[6] w-[min(380px,26vw)] max-md:static max-md:m-4 max-md:mt-6 max-md:w-auto" />
        </section>
    );
}
