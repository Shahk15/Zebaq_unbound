import type { ValuesContent } from "../../data/about";

// No animation and no reveal hooks: content is always visible, even if JS motion or WebGL fails
export default function Values({ data }: { data: ValuesContent }) {
    return (
        <section className="relative z-10 overflow-hidden bg-glacier text-navy">
            <div className="wrap section">
                <p className="eyebrow text-navy-2">{data.eyebrow}</p>
                <h2 className="t-heading mt-8 max-w-[14ch]">{data.title}</h2>

                {/* Vertical list on mobile, three equal columns on desktop */}
                <ol className="mt-[clamp(40px,6vw,88px)] grid gap-10 md:grid-cols-3 md:gap-[clamp(24px,3vw,48px)]">
                    {data.items.map((v) => (
                        <li key={v.n} className="border-t border-navy/20 pt-6">
                            <span className="text-sm text-navy-2">{v.n}</span>
                            <h3 className="t-h3 mt-6">{v.title}</h3>
                            <p className="t-body mt-4 max-w-[34ch] text-navy-2">{v.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}