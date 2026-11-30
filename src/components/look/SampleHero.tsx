import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Arrow } from "../../components/common/ui";
import { Logo } from "../../components/svc/ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const G = (n: string) => `/images/sample/${n}.webp`;
const P = (n: string) => `/images/services/${n}.webp`;
const DISPLAY: CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.9, textTransform: "uppercase" };

// Solid 3D letters: a navy face pushed out with a stack of darker layers, and a soft floor shadow
const EXTRUDE = Array.from({ length: 16 }, (_, i) => `${(i * 0.0035).toFixed(4)}em ${(i * 0.005).toFixed(4)}em 0 ${i < 15 ? "#061433" : "#020814"}`).join(",") + ",0.05em 0.12em 0.12em rgba(10,31,68,.28)";
const LETTERS = [
    { c: "Z", r: -4, y: 4 }, { c: "E", r: 3, y: -2 }, { c: "B", r: -2, y: 1 }, { c: "A", r: 4, y: -3 }, { c: "Q", r: -3, y: 2 },
];

/** Anything that floats in the scene. depth: how strongly it follows the pointer and flies off on scroll. */
function Float({ x, y, w, r = 0, depth = 1, z = 3, bob = 0, children, className = "" }: { x: string; y: string; w: string; r?: number; depth?: number; z?: number; bob?: number; children: ReactNode; className?: string }) {
    return (
        <div data-depth={depth} className={`hx-float absolute ${className}`} style={{ left: x, top: y, width: w, zIndex: z }}>
            <div className="hx-pop svc-bob" style={{ animationDelay: `${bob}s` }}>
                <div style={{ transform: `rotate(${r}deg)` }}>{children}</div>
            </div>
        </div>
    );
}

type ReelFrame = { rx: number; rz: number; p: string; shade: number; gloss: number };

/** Each frame hangs from the one before it, so the tilts add up into a curl */
function ReelSeg({ frames, k }: { frames: ReelFrame[]; k: number }) {
    if (k >= frames.length) return null;
    const f = frames[k];
    return (
        <div className="reel-seg absolute left-0 top-full w-full [transform-style:preserve-3d] [transform-origin:50%_0]" style={{ ["--rx" as string]: `${f.rx}deg`, ["--rz" as string]: `${f.rz}deg`, transform: `rotateX(${f.rx}deg) rotateZ(${f.rz}deg)`, animationDelay: `${k * -0.35}s` }}>
            <FilmCell photo={f.p} shade={f.shade} gloss={f.gloss} n={k} />
            <ReelSeg frames={frames} k={k + 1} />
        </div>
    );
}

/**
 * A real-looking 35mm film ribbon: a chain of frames, each one hinged to the one above and tilted a
 * little further, so the strip curls through 3D space. Each fold catches light or falls into shade.
 * curl: [tilt towards/away, twist] per frame, in degrees.
 */
function Reel3D({ photos, curl, className = "" }: { photos: string[]; curl: [number, number][]; className?: string }) {
    const frames = curl.map(([rx, rz], i) => {
        const acc = curl.slice(0, i + 1).reduce((t, c) => t + c[0], 0);
        // how much this frame faces the light: facing us = bright, edge-on = dark
        const face = Math.cos((acc * Math.PI) / 180);
        return { rx, rz, p: photos[i % photos.length], shade: Math.max(0, 0.62 - face * 0.62), gloss: Math.max(0, face - 0.55) * 0.9 };
    });
    return (
        <div className={`relative [perspective:900px] ${className}`}>
            <div className="relative w-full [transform-style:preserve-3d] [transform:rotateY(-18deg)_rotateX(8deg)]">
                <FilmCell photo={frames[0].p} shade={frames[0].shade} gloss={frames[0].gloss} n={0} />
                <ReelSeg frames={frames} k={1} />
            </div>
        </div>
    );
}

/** One frame of film: glossy black base, sprocket holes down both edges, a picture in the middle */
function FilmCell({ photo, shade, gloss, n }: { photo: string; shade: number; gloss: number; n: number }) {
    const holes = Array.from({ length: 4 });
    const tint = photo === "lemon" ? "bg-lemon" : photo === "blue" ? "bg-[#2f5bd3]" : "";
    return (
        <div className="relative aspect-[1/0.78] w-full overflow-hidden bg-[#0b0b0d] [backface-visibility:visible]">
            {/* sprocket holes */}
            {[0, 1].map((side) => (
                <div key={side} className={`absolute inset-y-0 flex w-[13%] flex-col justify-around py-[3%] ${side ? "right-[2.5%]" : "left-[2.5%]"}`}>
                    {holes.map((_, h) => <i key={h} className="block aspect-[1/1.25] w-full rounded-[22%] bg-[#ecebe6] shadow-[inset_0_1px_1px_rgba(0,0,0,.45)]" />)}
                </div>
            ))}
            {/* the picture */}
            <div className={`absolute inset-y-[5%] left-[19%] right-[19%] overflow-hidden rounded-[2px] ${tint}`}>
                {!tint && <img src={P(photo)} alt="" draggable={false} className="h-full w-full object-cover" />}
            </div>
            {/* edge code printed on real stock */}
            <span className="absolute bottom-[1%] left-[19%] font-mono text-[5px] leading-none tracking-wider text-[#f0b429]/70">ZQ {String(24 + n).padStart(2, "0")}A ▸</span>
            {/* the fold's light: shade when turned away, a sheen when it faces you */}
            <span className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(0,0,0,${shade * 0.8}), rgba(0,0,0,${shade}))` }} />
            <span className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(115deg, transparent 30%, rgba(255,255,255,${0.1 + gloss * 0.35}) 46%, transparent 60%)` }} />
        </div>
    );
}

function PhoneCard({ photo, label }: { photo: string; label: string }) {
    return (
        <div className="overflow-hidden rounded-[18%/9%] border-[5px] border-ink bg-ink shadow-[0_30px_40px_-18px_rgba(10,31,68,.55)]">
            <div className="relative aspect-[9/17]"><img src={P(photo)} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute inset-x-2 bottom-2 rounded-full bg-white/95 px-2 py-1 text-center text-[10px] font-semibold text-navy">{label}</span></div>
        </div>
    );
}

function Brief({ title, lines = 4 }: { title: string; lines?: number }) {
    return (
        <div className="rounded-[4px] bg-white p-[9%] shadow-[0_24px_30px_-18px_rgba(10,31,68,.45)]">
            <p className="text-[clamp(9px,0.8vw,13px)] font-extrabold uppercase leading-none tracking-[0.02em] text-navy">{title}</p>
            <div className="mt-[10%] space-y-[6%]">{Array.from({ length: lines }, (_, i) => <span key={i} className="block h-[3px] rounded bg-navy/15" style={{ width: `${92 - i * 13}%` }} />)}</div>
            <div className="mt-[10%] grid grid-cols-3 gap-1">{[0, 1, 2].map((i) => <span key={i} className="aspect-square rounded-[2px] bg-glacier-2" />)}</div>
        </div>
    );
}

/** Chunky X and play shapes, drawn rather than borrowed */
const Cross = ({ color = "#0a1f44" }: { color?: string }) => (
    <svg viewBox="0 0 100 100" className="w-full drop-shadow-[0_16px_14px_rgba(10,31,68,.3)]" aria-hidden="true"><path d="M18 6 50 38 82 6 94 18 62 50 94 82 82 94 50 62 18 94 6 82 38 50 6 18Z" fill={color} /></svg>
);
const Play = () => (
    <svg viewBox="0 0 100 100" className="w-full drop-shadow-[0_18px_16px_rgba(10,31,68,.35)]" aria-hidden="true"><path d="M26 12C26 4 34 0 41 4L88 40C94 45 94 55 88 60L41 96C34 100 26 96 26 88Z" fill="#0a1f44" /><path d="M42 34 70 50 42 66Z" fill="#f5ea3b" /></svg>
);
const Cursor = () => (
    <svg viewBox="0 0 60 80" className="w-full drop-shadow-[0_10px_8px_rgba(10,31,68,.35)]" aria-hidden="true"><path d="M4 4 4 64 20 50 31 76 42 71 31 46 52 46Z" fill="#fff" stroke="#0a1f44" strokeWidth="5" strokeLinejoin="round" /></svg>
);

function Tile({ slug }: { slug: string }) {
    return <span className="grid aspect-square w-full place-items-center rounded-[26%] bg-white shadow-[0_24px_40px_-14px_rgba(10,31,68,.45),inset_0_-6px_0_rgba(10,31,68,.06)]"><Logo slug={slug} size={60} className="h-[54%] w-[54%]" /></span>;
}

export default function SampleHero() {
    const root = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (ctx) => {
                const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
                if (!motion) return;
                // build-up: letters drop in, the creator rises, props pop around her
                gsap.set(".hx-letter", { yPercent: -140, rotate: (i: number) => (i % 2 ? 14 : -14), opacity: 0 });
                gsap.set(".hx-person", { y: 140, opacity: 0 });
                gsap.set(".hx-pop", { scale: 0, rotate: -30, opacity: 0 });
                gsap.set(".hx-card", { x: 80, opacity: 0 });
                gsap.set(".hx-copy > *", { y: 30, opacity: 0 });
                const tl = gsap.timeline({ paused: true });
                tl.to(".hx-letter", { yPercent: 0, rotate: 0, opacity: 1, duration: 1.1, ease: "bounce.out", stagger: 0.08 })
                    .to(".hx-person", { y: 0, opacity: 1, duration: 1.3, ease: "expo.out" }, "-=0.8")
                    .to(".hx-pop", { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(1.9)", stagger: 0.035 }, "-=1")
                    .to(".hx-card", { x: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.1 }, "-=0.9")
                    .to(".hx-copy > *", { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07 }, "-=0.9");
                const start = () => tl.play();
                if (document.documentElement.dataset.pt === "busy") window.addEventListener("page:ready", start, { once: true });
                else gsap.delayedCall(0.15, start);

                // scroll: the set breaks apart. Pinned on wide screens, a lighter drift elsewhere.
                const away = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: wide
                        ? { trigger: root.current, start: "top top", end: "+=110%", pin: true, scrub: 0.8, anticipatePin: 1 }
                        : { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
                });
                // explicit starting values: scrolling back to the top always restores the finished intro, never its hidden first frame
                away.fromTo(".hx-letter", { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1 }, { immediateRender: false, xPercent: (i: number) => (i - 2) * 120, yPercent: (i: number) => -40 - Math.abs(i - 2) * 30, rotate: (i: number) => (i - 2) * 18, scale: 1.25, opacity: 0.08 }, 0)
                    .to(".hx-float", { x: (_: number, el: HTMLElement) => (parseFloat(el.style.left) - 50) * 18 * Number(el.dataset.depth), y: (_: number, el: HTMLElement) => (parseFloat(el.style.top) - 45) * 12 * Number(el.dataset.depth) - 120, rotate: (i: number) => (i % 2 ? 50 : -50), opacity: 0 }, 0)
                    .fromTo(".hx-person", { scale: 1, y: 0, opacity: 1 }, { immediateRender: false, scale: 1.18, y: 60, opacity: 1, transformOrigin: "50% 100%" }, 0)
                    .fromTo(".hx-card", { x: 0, opacity: 1 }, { immediateRender: false, x: 260, opacity: 0 }, 0)
                    .to(".hx-copy", { y: -80, opacity: 0 }, 0)
                    .to(".hx-floor", { opacity: 0 }, 0);
                return () => window.removeEventListener("page:ready", start);
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    // the props lean towards the pointer, nearer things more
    useEffect(() => {
        const st = stage.current;
        if (!st || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const items = [...st.querySelectorAll<HTMLElement>(".hx-pop")].map((el) => {
            const d = Number(el.closest<HTMLElement>("[data-depth]")?.dataset.depth ?? 1);
            return { d, x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }) };
        });
        const letters = [...st.querySelectorAll<HTMLElement>(".hx-face")].map((el) => gsap.quickTo(el, "x", { duration: 1.4, ease: "power3" }));
        const move = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
            items.forEach((i) => { i.x(nx * 50 * i.d); i.y(ny * 36 * i.d); });
            letters.forEach((l) => l(nx * -14));
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
    }, []);

    return (
        <section ref={root} data-hero className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[linear-gradient(180deg,#f4f3ef_0%,#ecebe6_62%,#e2e1db_100%)] text-navy max-md:h-auto max-md:min-h-0">
            {/* studio floor */}
            <div className="hx-floor pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[radial-gradient(60%_80%_at_50%_100%,rgba(10,31,68,.10),transparent_70%)]" />
            <div ref={stage} className="relative mx-auto h-full max-w-[1800px] max-md:h-[min(118vw,620px)] max-md:mt-24">
                {/* the giant letters */}
                <div aria-hidden="true" className="absolute inset-x-[2%] top-[22%] flex select-none justify-between max-md:top-[12%]" style={{ ...DISPLAY, fontWeight: 900, fontSize: "clamp(96px,22.5vw,440px)", lineHeight: 0.8 }}>
                    {LETTERS.map((l) => (
                        <span key={l.c} className="hx-letter relative inline-block" style={{ transform: `translateY(${l.y}%) rotate(${l.r}deg)` }}>
                            <span className="hx-face inline-block text-navy" style={{ textShadow: EXTRUDE }}>{l.c}</span>
                            <span className="absolute -bottom-[0.06em] left-[8%] h-[0.08em] w-[90%] rounded-[50%] bg-navy/25 blur-[12px]" />
                        </span>
                    ))}
                </div>

                {/* behind the creator */}
                <Float x="23%" y="11%" w="clamp(64px,6.4vw,124px)" r={-28} depth={0.7} z={1} bob={-1}><Reel3D photos={["club-full", "lemon", "friends-phone", "blue", "dining-full", "stage"]} curl={[[0, 0], [12, 6], [18, 8], [14, 6], [2, 0], [-12, -6], [-18, -8], [-14, -4]]} /></Float>
                <Float x="70%" y="9%" w="clamp(56px,5.6vw,108px)" r={22} depth={0.6} z={1} bob={-2.4}><Reel3D photos={["shop-full", "blue", "cafe-phone", "lemon", "camera"]} curl={[[0, 0], [-16, -4], [-26, -6], [-30, -2], [-22, 4], [-10, 8], [4, 6]]} /></Float>
                <Float x="47%" y="9%" w="clamp(50px,5vw,96px)" depth={1.1} z={1} bob={-0.4}><Cross /></Float>
                <Float x="88%" y="10%" w="clamp(60px,6.6vw,128px)" r={10} depth={0.9} z={1} bob={-3} className="max-md:hidden"><PhoneCard photo="club-full" label="Reel ready" /></Float>
                <Float x="3%" y="40%" w="clamp(56px,6vw,116px)" r={-9} depth={0.8} z={1} bob={-1.8} className="max-md:hidden"><PhoneCard photo="dining-full" label="New story" /></Float>

                {/* the creator */}
                <img src={G("person")} alt="A creator filming content on her phone" className="hx-person absolute bottom-0 left-1/2 z-[2] h-[84%] w-auto -translate-x-1/2 drop-shadow-[0_40px_36px_rgba(10,31,68,.28)] max-md:h-[92%]" />

                {/* in front */}
                <Float x="20%" y="62%" w="clamp(90px,11vw,210px)" r={-14} depth={1.4} bob={-0.8}><img src={G("camera-with-flash")} alt="" className="w-full drop-shadow-[0_26px_24px_rgba(10,31,68,.32)]" /></Float>
                <Float x="64%" y="20%" w="clamp(70px,7.5vw,150px)" r={-28} depth={1.2} bob={-2.1}><img src={G("studio-microphone")} alt="" className="w-full drop-shadow-[0_26px_24px_rgba(10,31,68,.3)]" /></Float>
                <Float x="9%" y="12%" w="clamp(70px,7vw,140px)" r={-8} depth={1} bob={-1.3}><Brief title="Content brief" /></Float>
                <Float x="77%" y="64%" w="clamp(64px,6vw,120px)" r={12} depth={1.3} bob={-2.6} className="max-md:hidden"><Brief title="Reel script" lines={3} /></Float>
                <Float x="58%" y="66%" w="clamp(54px,5.4vw,104px)" r={-6} depth={1.6} bob={-0.2}><Play /></Float>
                <Float x="36%" y="35%" w="clamp(30px,3vw,58px)" r={-8} depth={1.7} bob={-1.6}><Cursor /></Float>
                <Float x="15%" y="40%" w="clamp(50px,5.4vw,104px)" r={-12} depth={1.1} bob={-3.1}><Tile slug="instagram" /></Float>
                <Float x="80%" y="38%" w="clamp(48px,5vw,96px)" r={10} depth={1} bob={-0.6}><Tile slug="tiktok" /></Float>
                <Float x="40%" y="80%" w="clamp(56px,5.6vw,108px)" r={-10} depth={1.5} bob={-2.2} className="max-md:hidden"><img src={G("megaphone")} alt="" className="w-full drop-shadow-[0_22px_20px_rgba(10,31,68,.3)]" /></Float>
                <Float x="72%" y="6%" w="clamp(50px,5vw,96px)" r={8} depth={1.3} bob={-1.1}><img src={G("speech-balloon")} alt="" className="w-full drop-shadow-[0_22px_20px_rgba(10,31,68,.3)]" /></Float>
                <Float x="32%" y="10%" w="clamp(40px,4vw,76px)" r={-12} depth={1.4} bob={-2.9}><img src={G("red-heart")} alt="" className="w-full drop-shadow-[0_18px_16px_rgba(10,31,68,.3)]" /></Float>
                <Float x="93%" y="52%" w="clamp(34px,3.4vw,64px)" depth={1.2} bob={-0.9} className="max-md:hidden"><Cross color="#f5ea3b" /></Float>
            </div>

            {/* words */}
            <div className="hx-copy absolute bottom-[clamp(20px,4svh,44px)] left-[clamp(16px,3.2vw,64px)] z-[6] max-w-[min(520px,42vw)] max-md:static max-md:mx-4 max-md:mt-6 max-md:max-w-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] ring-1 ring-navy/10"><span className="h-1.5 w-1.5 rounded-full bg-lemon-deep" />Social media marketing</span>
                <h1 className="mt-4 text-[clamp(34px,3.6vw,64px)]" style={DISPLAY}>We turn scrolls into <span className="relative inline-block"><span className="absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.42em] -skew-x-6 rounded-[0.08em] bg-lemon" aria-hidden="true" /><span className="relative">customers</span></span><span className="text-lemon-deep">.</span></h1>
            </div>

            {/* the two doors */}
            <div className="absolute bottom-[clamp(20px,4svh,44px)] right-[clamp(16px,3.2vw,64px)] z-[6] flex w-[min(400px,30vw)] flex-col gap-3 max-md:static max-md:m-4 max-md:mt-6 max-md:w-auto">
                <div className="hx-card rounded-[22px] bg-lemon p-[clamp(18px,1.8vw,28px)] text-navy shadow-[0_30px_50px_-30px_rgba(10,31,68,.6)]">
                    <p className="text-[clamp(17px,1.35vw,22px)] font-medium leading-snug">Got a brief? Tell us what you're building. We'll take it from there.</p>
                    <a href="#contact" className="group mt-5 flex items-center justify-between rounded-full bg-navy py-2 pl-6 pr-2 text-[15px] font-semibold text-off transition-colors hover:bg-ink">Start a project<span className="grid h-10 w-10 place-items-center rounded-full bg-lemon text-navy transition-transform duration-500 group-hover:rotate-45"><Arrow size={16} /></span></a>
                </div>
                <a href="/careers" className="hx-card group flex items-center justify-between gap-4 rounded-[22px] bg-ink p-[clamp(18px,1.8vw,26px)] text-off shadow-[0_30px_50px_-30px_rgba(10,31,68,.6)]">
                    <span className="text-[clamp(16px,1.2vw,20px)] font-medium leading-snug">Built different? The door is always open.</span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-off text-navy transition-all duration-500 group-hover:rotate-45 group-hover:bg-lemon"><Arrow size={16} /></span>
                </a>
            </div>
        </section>
    );
}
