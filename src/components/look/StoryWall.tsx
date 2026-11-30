import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TESTIMONIALS } from "../../data/shared/testimonials";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DISPLAY: CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.9, textTransform: "uppercase" };
const P = (n: string) => `/images/services/${n}.webp`;

// Example stories, drawn here (not screenshots): each shows a different kind of post we make
type Story = { photo: string; who: string; ago: string; time: string; kind: "text" | "poll" | "ask" | "link" | "count"; a: string; b?: string };
const STORIES: Story[] = [
    { photo: "club-full", who: "Your venue", ago: "2h", time: "9:41", kind: "count", a: "Doors open in", b: "03:00:00" },
    { photo: "dining-full", who: "Your restaurant", ago: "5h", time: "6:52", kind: "poll", a: "Which one tonight?", b: "Tasting menu|À la carte" },
    { photo: "friends-phone", who: "Your brand", ago: "1h", time: "7:20", kind: "ask", a: "Ask us anything", b: "Can we book for 12 on Friday?" },
    { photo: "shop-full", who: "Your store", ago: "40m", time: "12:05", kind: "link", a: "New in this week", b: "Shop the drop" },
    { photo: "camera", who: "Behind the scenes", ago: "3h", time: "4:18", kind: "text", a: "Day 2 of the shoot.", b: "You are not ready for this one" },
    { photo: "stage", who: "Your event", ago: "6h", time: "11:30", kind: "poll", a: "Coming Saturday?", b: "Wouldn't miss it|Next time" },
];

function StoryPhone({ s }: { s: Story }) {
    return (
        <div className="relative aspect-[9/18.5] w-[clamp(200px,17vw,270px)] shrink-0 overflow-hidden rounded-[34px] border-[6px] border-ink bg-ink shadow-[0_40px_60px_-34px_rgba(10,31,68,.75)]">
            <img src={P(s.photo)} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55),transparent_22%,transparent_60%,rgba(0,0,0,.6))]" />
            {/* status bar and story chrome */}
            <span className="absolute inset-x-4 top-2.5 flex justify-between text-[11px] font-semibold text-white"><span>{s.time}</span><span>▴ ◉ ▮</span></span>
            <span className="absolute inset-x-3 top-8 flex gap-1">{[1, 0.6, 0, 0].map((f, i) => <i key={i} className="h-[2px] flex-1 overflow-hidden rounded bg-white/35"><i className="block h-full bg-white" style={{ width: `${f * 100}%` }} /></i>)}</span>
            <span className="absolute inset-x-3 top-11 flex items-center gap-2 text-[11px] text-white"><i className="h-6 w-6 rounded-full bg-[conic-gradient(#f5ea3b,#8fb0c9,#f5ea3b)] p-[2px]"><i className="block h-full w-full rounded-full bg-navy" /></i><b>{s.who}</b><span className="opacity-70">{s.ago}</span><span className="ml-auto text-base leading-none">×</span></span>
            {/* the sticker */}
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
                {s.kind === "text" && <><p className="inline bg-white px-1.5 text-[15px] font-bold leading-[1.5] text-navy [box-decoration-break:clone]">{s.a}</p><p className="mt-2 text-[13px] font-medium text-white [text-shadow:0_1px_6px_rgba(0,0,0,.6)]">{s.b}</p></>}
                {s.kind === "count" && <div className="mx-auto w-[86%] rounded-2xl bg-white p-3 text-navy shadow-lg"><p className="text-[11px] font-semibold uppercase tracking-wide text-navy-2">{s.a}</p><p className="mt-1 text-[26px] tabular-nums" style={DISPLAY}>{s.b}</p><p className="mt-2 rounded-lg bg-lemon py-1 text-[11px] font-bold">Remind me</p></div>}
                {s.kind === "poll" && <div className="mx-auto w-[86%] rounded-2xl bg-white p-3 text-navy shadow-lg"><p className="text-[13px] font-bold">{s.a}</p>{s.b!.split("|").map((o, i) => <p key={o} className={`mt-2 rounded-lg px-2 py-1.5 text-left text-[12px] font-semibold ${i ? "bg-glacier" : "bg-lemon"}`}>{o}</p>)}</div>}
                {s.kind === "ask" && <div className="mx-auto w-[86%] overflow-hidden rounded-2xl bg-white text-navy shadow-lg"><p className="bg-navy px-3 py-2 text-[12px] font-bold text-off">{s.a}</p><p className="px-3 py-3 text-[12.5px]">{s.b}</p></div>}
                {s.kind === "link" && <><p className="text-[22px] text-white [text-shadow:0_2px_10px_rgba(0,0,0,.5)]" style={DISPLAY}>{s.a}</p><p className="mx-auto mt-3 w-fit rounded-full bg-white px-4 py-2 text-[12px] font-bold text-navy">🔗 {s.b}</p></>}
            </div>
            {/* reply bar */}
            <span className="absolute inset-x-3 bottom-3 flex items-center gap-2"><i className="flex-1 rounded-full border border-white/60 px-3 py-1.5 text-left text-[10px] not-italic text-white/80">Send message</i><span className="text-[15px] text-white">♡ ➤</span></span>
        </div>
    );
}

function Review({ t }: { t: (typeof TESTIMONIALS)[number] }) {
    const name = t.company && t.company !== "Add company" ? t.company : t.name;
    return (
        <figure className="rounded-[22px] bg-white p-6 ring-1 ring-navy/5">
            <p className="flex items-center gap-3"><span className="text-lemon-deep" aria-label="Five stars">★★★★★</span><b className="text-[16px]">{name}</b></p>
            <blockquote className="mt-3 text-[clamp(16px,1.2vw,19px)] leading-relaxed text-navy-2">“{t.quote}”</blockquote>
            <figcaption className="mt-3 text-[13px] text-navy/50">{t.service}</figcaption>
        </figure>
    );
}

/** "A month of showing up": stories drift past on the left, real client words roll on the right */
export default function StoryWall() {
    const root = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // the phones travel with the scroll, at two speeds
                gsap.fromTo(".sw-row", { xPercent: 0 }, { xPercent: -28, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
                gsap.from(".sw-phone", { y: 80, rotate: (i: number) => (i % 2 ? 6 : -6), opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".sw-row", start: "top 85%", once: true } });
            });
            return () => mm.revert();
        },
        { scope: root }
    );
    const reviews = [...TESTIMONIALS, ...TESTIMONIALS];
    return (
        <section ref={root} className="overflow-hidden bg-[#f2f1ec] py-[clamp(80px,9vw,150px)] text-navy">
            <div className="wrap grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-end">
                <h2 className="text-[clamp(40px,5.6vw,104px)]" style={DISPLAY} data-reveal>A month of <span className="relative inline-block"><span className="absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.42em] -skew-x-6 rounded-[0.08em] bg-lemon" aria-hidden="true" /><span className="relative">showing up</span></span>. Not planning to<span className="text-lemon-deep">.</span></h2>
                <p className="max-w-md text-[clamp(16px,1.25vw,20px)] leading-relaxed text-navy-2" data-reveal>Every day something goes out: a story, a poll, a countdown, a reply. The kind of posts below, made for your business and your audience.</p>
            </div>
            <div className="wrap mt-[clamp(36px,4.5vw,72px)] grid gap-6 lg:grid-cols-[1.7fr_1fr]">
                <div className="relative overflow-hidden rounded-[28px] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_90%,transparent)]">
                    <div className="sw-row flex w-max gap-4 py-4 pl-[4%]">
                        {STORIES.map((s, i) => <div key={i} className="sw-phone"><StoryPhone s={s} /></div>)}
                    </div>
                    <p className="mt-2 pl-[4%] text-[13px] text-navy-2">Example stories, shown with stock photos.</p>
                </div>
                <div className="relative h-[clamp(460px,38vw,620px)] overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_10%,#000_88%,transparent)]" aria-label="What clients say">
                    <div className="sw-reviews flex flex-col gap-4">
                        {reviews.map((t, i) => <div key={i} aria-hidden={i >= TESTIMONIALS.length}><Review t={t} /></div>)}
                    </div>
                </div>
            </div>
        </section>
    );
}
