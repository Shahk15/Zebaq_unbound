import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/layout/Header";
import { Cta } from "../components/svc/ui";
import { usePageMeta } from "../hooks/usePageMeta";
import { SERVICES } from "../data/shared/services";
import { WORK_ITEMS } from "../data/work";
import { POSTS } from "../blog/posts";

const CRACKED = "/v2/horse-cracked.webp";
const WHOLE = "/v2/horse-pristine.webp";
const GRID = 28; // the horse is split into this many squares to measure how much is mended
const DONE = 0.58;

const PAGES = [
    { t: "Home", p: "/" }, { t: "Services", p: "/services" }, { t: "Our work", p: "/work" }, { t: "Case studies", p: "/case-studies" },
    { t: "About us", p: "/about" }, { t: "Our team", p: "/team" }, { t: "Careers", p: "/careers" }, { t: "Blog", p: "/blog" },
    ...SERVICES.map((s) => ({ t: s.short, p: `/services/${s.slug}` })),
    ...WORK_ITEMS.map((w) => ({ t: w.title, p: `/case-studies/${w.slug}` })),
    ...POSTS.map((b) => ({ t: b.title, p: `/blog/${b.slug}` })),
];

// How alike two words are, by the letter pairs they share (0 to 1)
const pairs = (s: string) => {
    const t = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return Array.from({ length: Math.max(0, t.length - 1) }, (_, i) => t.slice(i, i + 2));
};
const alike = (a: string, b: string) => {
    const x = pairs(a), y = pairs(b);
    if (!x.length || !y.length) return 0;
    const left = [...y];
    let hit = 0;
    x.forEach((p) => {
        const i = left.indexOf(p);
        if (i >= 0) { hit++; left.splice(i, 1); }
    });
    return (2 * hit) / (x.length + y.length);
};

/**
 * 404. The page is cracked, and the visitor can mend it: moving the pointer (or a finger)
 * over the marble heals it. A nod to what we do all day.
 */
export default function NotFound() {
    const { pathname } = useLocation();
    const box = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const heal = useRef<() => void>(() => {});
    const [pct, setPct] = useState(0);
    const fixed = pct >= 100;
    usePageMeta("Page not found | ZEBAQ", "This page has cracked. Find your way back to ZEBAQ.");

    const guesses = useMemo(() => {
        const last = decodeURIComponent(pathname).split("/").filter(Boolean).pop() ?? "";
        return PAGES.map((x) => ({ ...x, s: Math.max(alike(last, x.t), alike(last, x.p.split("/").pop() ?? "")) })).sort((a, b) => b.s - a.s).filter((x) => x.s > 0.34).slice(0, 3);
    }, [pathname]);

    // the host should not index this address
    useEffect(() => {
        const m = document.createElement("meta");
        m.name = "robots";
        m.content = "noindex";
        document.head.append(m);
        return () => m.remove();
    }, []);

    useEffect(() => {
        const cv = canvas.current!, host = box.current!;
        const ctx = cv.getContext("2d")!;
        const mask = document.createElement("canvas");
        const mctx = mask.getContext("2d")!;
        const img = new Image();
        let W = 0, H = 0, raf = 0, dead = false, complete = false;
        let cells = new Uint8Array(GRID * GRID); // 1 = horse here, 2 = mended
        let total = 1, mended = 0;

        const paint = () => {
            raf = 0;
            ctx.clearRect(0, 0, W, H);
            ctx.globalCompositeOperation = "source-over";
            ctx.drawImage(img, 0, 0, W, H);
            ctx.globalCompositeOperation = "destination-in";
            ctx.drawImage(mask, 0, 0);
            ctx.globalCompositeOperation = "source-over";
        };
        const soon = () => { if (!raf) raf = requestAnimationFrame(paint); };

        const finish = () => {
            if (complete) return;
            complete = true;
            setPct(100);
            const t0 = performance.now();
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const grow = (t: number) => {
                if (dead) return;
                const k = still ? 1 : Math.min(1, Math.max(0, (t - t0) / 900));
                mctx.fillStyle = "#000";
                mctx.beginPath();
                mctx.arc(W / 2, H / 2, k * Math.hypot(W, H) * 0.6, 0, 7);
                mctx.fill();
                paint();
                if (k < 1) requestAnimationFrame(grow);
            };
            requestAnimationFrame(grow);
        };
        heal.current = finish;

        const stroke = (x: number, y: number) => {
            if (complete || !W) return;
            const r = W * 0.085;
            const g = mctx.createRadialGradient(x, y, r * 0.25, x, y, r);
            g.addColorStop(0, "rgba(0,0,0,1)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            mctx.fillStyle = g;
            mctx.beginPath();
            mctx.arc(x, y, r, 0, 7);
            mctx.fill();
            const cw = W / GRID, ch = H / GRID, reach = r * 0.72;
            for (let i = 0; i < cells.length; i++) {
                if (cells[i] !== 1) continue;
                const cx = ((i % GRID) + 0.5) * cw, cy = (Math.floor(i / GRID) + 0.5) * ch;
                if ((cx - x) ** 2 + (cy - y) ** 2 < reach * reach) { cells[i] = 2; mended++; }
            }
            const p = mended / total;
            if (p >= DONE) finish();
            else setPct(Math.round((p / DONE) * 99));
            soon();
        };

        let lx = -1, ly = -1;
        const move = (e: PointerEvent) => {
            const r = cv.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
            // fill the gap between events so quick moves leave no holes
            const steps = lx < 0 ? 1 : Math.min(14, Math.ceil(Math.hypot(x - lx, y - ly) / (W * 0.04)));
            for (let k = 1; k <= steps; k++) stroke(lx < 0 ? x : lx + ((x - lx) * k) / steps, ly < 0 ? y : ly + ((y - ly) * k) / steps);
            lx = x; ly = y;
        };
        const leave = () => { lx = ly = -1; };

        img.onload = () => {
            if (dead) return;
            const size = () => {
                const w = Math.round(host.clientWidth * Math.min(2, window.devicePixelRatio));
                if (!w) return;
                const keep = W ? mask : null;
                const old = document.createElement("canvas");
                if (keep) { old.width = W; old.height = H; old.getContext("2d")!.drawImage(mask, 0, 0); }
                W = cv.width = mask.width = w;
                H = cv.height = mask.height = Math.round((w * img.naturalHeight) / img.naturalWidth);
                if (keep) mctx.drawImage(old, 0, 0, W, H);
                paint();
            };
            size();
            // where the horse actually is
            const s = document.createElement("canvas");
            s.width = s.height = GRID;
            const sx = s.getContext("2d")!;
            sx.drawImage(img, 0, 0, GRID, GRID);
            const a = sx.getImageData(0, 0, GRID, GRID).data;
            cells = new Uint8Array(GRID * GRID);
            total = 0;
            for (let i = 0; i < cells.length; i++) if (a[i * 4 + 3] > 120) { cells[i] = 1; total++; }
            ro.observe(host);
        };
        const ro = new ResizeObserver(() => {
            const w = Math.round(host.clientWidth * Math.min(2, window.devicePixelRatio));
            if (w && w !== W) {
                const old = document.createElement("canvas");
                old.width = W; old.height = H;
                old.getContext("2d")!.drawImage(mask, 0, 0);
                W = cv.width = mask.width = w;
                H = cv.height = mask.height = Math.round((w * img.naturalHeight) / img.naturalWidth);
                mctx.drawImage(old, 0, 0, W, H);
                paint();
            }
        });
        img.src = WHOLE;
        cv.addEventListener("pointermove", move);
        cv.addEventListener("pointerdown", move);
        cv.addEventListener("pointerleave", leave);
        cv.addEventListener("pointerup", leave);
        return () => {
            dead = true;
            cancelAnimationFrame(raf);
            ro.disconnect();
            cv.removeEventListener("pointermove", move);
            cv.removeEventListener("pointerdown", move);
            cv.removeEventListener("pointerleave", leave);
            cv.removeEventListener("pointerup", leave);
        };
    }, []);

    return (
        <div className="min-h-screen overflow-hidden bg-off text-navy">
            <Header />
            <main className="relative">
                <section data-hero className={`relative min-h-[100svh] overflow-hidden transition-colors duration-1000 ${fixed ? "bg-lemon" : "bg-[radial-gradient(120%_80%_at_80%_10%,#ffffff_0%,#f7f6f1_40%,#cfe1ee_100%)]"}`}>
                    {/* the number, split like broken stone, closing up as it heals */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[12svh] flex select-none justify-center text-[clamp(220px,44vw,860px)] font-semibold leading-[0.8] tracking-[-0.08em] text-navy/[0.07]" style={{ fontFamily: "var(--font-display)" }}>
                        {["4", "0", "4"].map((c, i) => <span key={i} className="inline-block transition-transform duration-1000 ease-[cubic-bezier(.2,.9,.2,1)]" style={{ transform: `translateY(${(1 - pct / 100) * [5, -4, 7][i]}%) rotate(${(1 - pct / 100) * [-7, 5, 9][i]}deg)` }}>{c}</span>)}
                    </div>

                    <div className="wrap relative grid items-center gap-8 pb-16 pt-[clamp(110px,14svh,150px)] lg:min-h-[100svh] lg:grid-cols-[1fr_1.1fr]">
                        <div className="relative z-10">
                            <p className="eyebrow text-navy-2">Error 404</p>
                            <h1 className="mt-6 text-[clamp(46px,6.2vw,118px)] font-light leading-[0.97] tracking-[-0.055em]" style={{ fontFamily: "var(--font-display)" }}>
                                {fixed ? <span key="b" className="svc-pop block">Good as new. That&apos;s what we do<span className="dot !bg-navy" /></span> : <span key="a" className="block">This page has cracked<span className="dot" /></span>}
                            </h1>
                            <p className="mt-6 max-w-[440px] text-[clamp(17px,1.3vw,21px)] leading-relaxed text-navy-2" role="status">
                                {fixed ? "You mended a marble horse. Imagine what we could fix together in your business." : <><span className="hidden [@media(pointer:fine)]:inline">Move your cursor over the marble to mend it</span><span className="[@media(pointer:fine)]:hidden">Rub the marble from side to side to mend it</span>, or head back to safety below.</>}
                            </p>

                            <div className="mt-7 flex max-w-[440px] items-center gap-4" aria-hidden="true">
                                <span className="h-2 flex-1 overflow-hidden rounded-full bg-navy/10"><span className="block h-full rounded-full bg-navy transition-[width] duration-300" style={{ width: `${pct}%` }} /></span>
                                <span className="w-[4ch] text-right text-sm font-semibold tabular-nums">{pct}%</span>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {fixed ? <Cta href="#contact" tone="navy">Book a strategy call</Cta> : <Cta href="/" tone="navy">Take me home</Cta>}
                                {fixed ? <Cta href="/" tone="ghost">Take me home</Cta> : <button type="button" onClick={() => heal.current()} className="pill pill-ghost">Fix it for me<span className="pill-ic">✦</span></button>}
                            </div>

                            <div className="mt-10 max-w-[520px] border-t border-navy/15 pt-6">
                                <p className="text-sm font-semibold">{guesses.length ? "Were you looking for this?" : "Popular places"}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {(guesses.length ? guesses : PAGES.slice(1, 6)).map((g) => <a key={g.p} href={g.p} data-transition-title={g.t.length > 24 ? undefined : g.t} className="rounded-full bg-white px-5 py-3 text-[15px] font-medium transition-colors hover:bg-navy hover:text-off">{g.t}</a>)}
                                </div>
                            </div>
                        </div>

                        <div ref={box} className="relative mx-auto aspect-[1436/1400] w-full max-w-[min(820px,86svh)] max-lg:order-first max-lg:max-w-[min(88%,44svh)]">
                            <span className={`absolute bottom-[-1%] left-1/2 h-[7%] w-[64%] -translate-x-1/2 rounded-[50%] blur-2xl transition-colors duration-1000 ${fixed ? "bg-navy/35" : "bg-navy/20"}`} />
                            <img src={CRACKED} alt="A cracked marble horse" draggable={false} className={`absolute inset-0 h-full w-full select-none [filter:grayscale(1)_brightness(.86)_contrast(1.1)] ${fixed ? "" : "nf-crumble"}`} />
                            <canvas ref={canvas} data-cursor="Mend" className="absolute inset-0 h-full w-full touch-pan-y" aria-hidden="true" />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
