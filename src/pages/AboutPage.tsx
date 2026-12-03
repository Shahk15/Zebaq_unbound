import { useEffect, useRef } from "react";
import Header from "../components/layout/Header";
import AboutHero from "../components/about/AboutHero";
import WhoWeAre from "../components/about/WhoWeAre";
import ReachMap from "../components/about/ReachMap";
import Mission from "../components/about/Mission";
import Values from "../components/about/Values";
import JoinCards from "../components/about/JoinCards";
import Offices from "../components/about/Offices";
import { Split } from "../components/common/ui";
import { Cta } from "../components/svc/ui";
import { usePageMeta } from "../hooks/usePageMeta";
import { ABOUT_HERO, WHO, MAP, MISSION, VALUES, JOIN } from "../data/about";
import { SITE } from "../data/home/site";
import { useSiteMotion } from "../hooks/useSiteMotion";

// About: the sections below show in this order
export default function AboutPage() {
    const root = useRef<HTMLDivElement>(null);

    useSiteMotion(root);
    usePageMeta("About | ZEBAQ", "One accountable team for strategy, technology and growth, built in Bhubaneswar for businesses around the world.");

    // Page body colour for this route only
    useEffect(() => {
        const prev = document.body.style.backgroundColor;
        document.body.style.backgroundColor = "var(--color-off, #f7f6f1)";
        const previousTitle = document.title;
        let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        const previousDescription = meta?.content;
        document.title = "About ZEBAQ | Digital Marketing & AI Agency";
        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "description";
            document.head.appendChild(meta);
        }
        meta.content = "Meet ZEBAQ, a digital marketing and AI services team for service businesses, ecommerce brands and B2B companies.";
        return () => {
            document.body.style.backgroundColor = prev;
            document.title = previousTitle;
            if (meta && previousDescription !== undefined) meta.content = previousDescription;
        };
    }, []);

    return (
        <div ref={root} className="deep-split bg-off">
            <Header />
            <main>
                <AboutHero data={ABOUT_HERO} />
                <WhoWeAre data={WHO} />
                <ReachMap data={MAP} />
                <Mission data={MISSION} />
                <Values data={VALUES} />
                <JoinCards data={JOIN} />
                <Offices />
                <section data-dark className="relative z-10 overflow-hidden bg-ink py-[clamp(90px,11vw,170px)] text-center text-off">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,234,59,.17),transparent_65%)]" />
                    <div className="wrap relative">
                        <p className="eyebrow text-glacier-3" data-reveal>Work with us</p>
                        <h2 className="t-heading mx-auto mt-7 max-w-[13ch]"><Split text="Bring us the hard part" dot /></h2>
                        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal><Cta href={SITE.bookingUrl}>Book a strategy call</Cta><Cta href="/case-studies" tone="ghost">See case studies</Cta></div>
                    </div>
                </section>
            </main>
        </div>
    );
}