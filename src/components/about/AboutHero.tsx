import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Arrow, Split } from "../common/ui";
import type { AboutHeroContent } from "../../data/about";

gsap.registerPlugin(useGSAP);

export default function AboutHero({ data }: { data: AboutHeroContent }) {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // Content is visible by default. These tweens only add a light entrance on top,
                // and they autoplay, so nothing waits on page:ready, WebGL or scroll.
                gsap.from(".ah-title .sw > span", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.05 });
                gsap.from(".ah-fade", {
                    y: 24,
                    opacity: 0,
                    duration: 0.9,
                    ease: "expo.out",
                    stagger: 0.1,
                    delay: 0.15,
                    clearProps: "transform,opacity",
                });
            });
            return () => mm.revert();
        },
        { scope: root }
    );

    return (
        <section ref={root} data-hero className="relative overflow-hidden bg-off text-navy">
            <div className="wrap grid items-center gap-[clamp(32px,5vw,80px)] pb-[clamp(48px,7vw,110px)] pt-[clamp(104px,12vh,150px)] lg:grid-cols-2">
                {/* Copy and button come first in the DOM, so they sit above the image on mobile */}
                <div>
                    <h1 className="t-heading ah-title max-w-[14ch]">
                        <Split text={data.title} />
                    </h1>

                    <p className="t-body ah-fade mt-[clamp(24px,3vw,40px)] max-w-[520px] text-navy-2">{data.text}</p>

                    <div className="ah-fade mt-[clamp(28px,3.4vw,44px)]">
                        {/* Single primary action: lemon pill, ink arrow. On hover the pill turns ink and the arrow turns lemon */}
                        <a
                            href={data.cta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-4 rounded-full bg-lemon py-2 pl-6 pr-2 text-sm font-medium text-navy outline-none transition-colors duration-300 hover:bg-ink hover:text-off focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                        >
                            {data.cta.label}
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lemon transition-[transform,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-lemon group-hover:text-navy">
                                <Arrow size={16} />
                            </span>
                        </a>
                    </div>
                </div>

                {/* Static image: no WebGL or canvas needed */}
                <div className="ah-fade overflow-hidden rounded-[clamp(24px,3vw,40px)] bg-glacier">
                    <img
                        src={data.image.src}
                        alt={data.image.alt}
                        width={data.image.width}
                        height={data.image.height}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="aspect-[6/5] h-full w-full object-cover object-center"
                    />
                </div>
            </div>
        </section>
    );
}