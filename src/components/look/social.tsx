import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Logo } from "../svc/ui";
import { Big, Tag } from "./kit";
import { DISPLAY, G } from "./style";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sections only the Social Media page uses

/* ── 03 Reel wall ───────────────────────────────────────────────────── */
const REELS = [
    { p: "club-full", hook: "POV: you found the place", s: "instagram" },
    { p: "dining-full", hook: "The table everyone asks for", s: "tiktok" },
    { p: "shop-full", hook: "3 pieces for this weekend", s: "instagram" },
    { p: "camera", hook: "Behind the shoot", s: "youtube" },
    { p: "friends-phone", hook: "Tag who you're bringing", s: "instagram" },
    { p: "stage", hook: "You had to be there", s: "tiktok" },
    { p: "cafe-phone", hook: "Booked in one tap", s: "facebook" },
];

export function Reels() {
    const root = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
                const el = track.current!;
                const dist = () => el.scrollWidth - window.innerWidth;
                gsap.to(el, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true } });
                gsap.utils.toArray<HTMLElement>(".rl-card", el).forEach((c, i) => gsap.fromTo(c, { rotate: i % 2 ? 7 : -7, y: i % 2 ? 40 : -20 }, { rotate: i % 2 ? -3 : 3, y: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } }));
            });
            return () => mm.revert();
        },
        { scope: root }
    );
    return (
        <section ref={root} className="relative overflow-hidden bg-off text-navy md:flex md:h-[100svh] md:flex-col md:justify-center">
            <div className="wrap mb-10 text-center max-md:pt-4">
                <Tag>Content</Tag>
                <Big pre="Content people" hot="stop" post="for" className="mx-auto mt-6 max-w-[14ch]" />
                <p className="t-body mx-auto mt-5 max-w-md text-navy-2">Example formats. Your real reels go here.</p>
            </div>
            <div className="max-md:overflow-x-auto max-md:pb-10">
                <div ref={track} className="flex w-max items-center gap-5 px-[clamp(16px,3.2vw,64px)] md:pl-[30vw]">
                    {REELS.map((r) => (
                        <div key={r.hook} className="rl-card relative aspect-[9/16] w-[clamp(180px,17vw,280px)] shrink-0 overflow-hidden rounded-[24px] bg-ink shadow-[0_40px_60px_-36px_rgba(10,31,68,.7)]">
                            <img src={`/images/services/${r.p}.webp`} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,49,.3),transparent_35%,rgba(7,22,49,.85))]" />
                            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy"><Logo slug={r.s} size={12} />Reel</span>
                            <span className="absolute inset-x-3 bottom-4 text-[clamp(18px,1.5vw,25px)] leading-[1] text-white" style={DISPLAY}>{r.hook}</span>
                        </div>
                    ))}
                    <a href="#contact" className="rl-card group grid aspect-[9/16] w-[clamp(180px,17vw,280px)] shrink-0 place-items-center rounded-[24px] bg-lemon p-6 text-center">
                        <span><img src={G("clapper-board")} alt="" className="mx-auto w-24 transition-transform duration-700 group-hover:-rotate-12" /><span className="mt-6 block text-[clamp(22px,1.8vw,30px)] leading-[1]" style={DISPLAY}>Yours next?</span><span className="mt-3 block text-sm font-semibold">Plan a shoot →</span></span>
                    </a>
                </div>
            </div>
        </section>
    );
}

/* ── 05 Platforms ───────────────────────────────────────────────────── */
const PLATFORMS = [["instagram", "Instagram", "Feed · Reels · Stories"], ["tiktok", "TikTok", "Short-form · Trends · Lives"], ["facebook", "Facebook", "Feed · Groups · Events"], ["youtube", "YouTube", "Shorts · Long-form"], ["linkedin", "LinkedIn", "Founder posts · Company page"], ["whatsapp", "WhatsApp", "Broadcasts · Replies"], ["threads", "Threads", "Conversation"], ["pinterest", "Pinterest", "Boards · Shopping"]];

export function SocialPlatforms() {
    const root = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.fromTo(root.current, { clipPath: "inset(6% 5% 6% 5% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: true } });
                gsap.from(".pl-tile", { rotateY: 90, opacity: 0, transformPerspective: 800, duration: 0.9, ease: "back.out(1.4)", stagger: 0.07, scrollTrigger: { trigger: ".pl-grid", start: "top 80%", once: true } });
                gsap.fromTo(".pl-bell", { rotate: -40 }, { rotate: 20, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
            });
            return () => mm.revert();
        },
        { scope: root }
    );
    return (
        <section ref={root} data-dark className="relative overflow-hidden bg-ink py-[clamp(80px,9vw,150px)] text-off">
            <img src={G("bell")} alt="" aria-hidden="true" className="pl-bell pointer-events-none absolute -left-6 top-10 w-[clamp(80px,9vw,150px)] origin-top opacity-90" />
            <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
                <div>
                    <Tag dark>Platforms</Tag>
                    <Big dark pre="Wherever they" hot="scroll" post="we are there" className="mt-6 max-w-[11ch]" />
                </div>
                <ul className="pl-grid grid grid-cols-2 gap-px overflow-hidden rounded-[26px] bg-white/10 sm:grid-cols-4">
                    {PLATFORMS.map(([s, n, f]) => (
                        <li key={s} className="pl-tile group flex flex-col items-center gap-3 bg-ink px-3 py-8 text-center transition-colors duration-300 hover:bg-white/[.06]">
                            <span className="grid h-16 w-16 place-items-center rounded-[22%] bg-white shadow-[0_16px_30px_-14px_rgba(0,0,0,.6)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-8deg]"><Logo slug={s} size={30} /></span>
                            <span className="text-[17px] font-semibold">{n}</span>
                            <span className="text-[12.5px] text-glacier-3">{f}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

