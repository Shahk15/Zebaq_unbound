import { useEffect, useState } from "react";
import { Split } from "../common/ui";
import { Cta } from "../svc/ui";
import { SITE } from "../../data/home/site";

// Time zone of each office, matched by city
const ZONES: Record<string, string> = { London: "Europe/London", "Irving, Texas": "America/Chicago", Bhubaneswar: "Asia/Kolkata" };

const read = (zone: string, now: Date) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hour12: false, weekday: "long" }).formatToParts(now).map((x) => [x.type, x.value]));
    return { h: Number(p.hour) % 24, m: Number(p.minute), day: p.weekday };
};

/** The three offices with a live clock each. The sky behind a card follows its local hour. */
export default function Offices() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = window.setInterval(() => setNow(new Date()), 10_000);
        return () => window.clearInterval(t);
    }, []);

    return (
        <section className="relative z-10 overflow-hidden bg-off text-navy">
            <div className="wrap section">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div>
                        <p className="eyebrow text-navy-2" data-reveal>Where to find us</p>
                        <h2 className="t-l mt-6 max-w-[14ch]"><Split text="Three offices, one clock to watch: yours" dot /></h2>
                    </div>
                    <div data-reveal><Cta href="#contact" tone="navy">Pick a time that suits you</Cta></div>
                </div>
                <ul className="mt-[clamp(36px,5vw,76px)] grid gap-4 md:grid-cols-3">
                    {SITE.offices.map((o) => {
                        const t = read(ZONES[o.city] ?? "Asia/Kolkata", now);
                        const x = t.h + t.m / 60;
                        const night = x < 6 || x >= 19;
                        const golden = (x >= 6 && x < 8) || (x >= 17 && x < 19);
                        const sky = night ? "linear-gradient(180deg,#071631,#0a1f44 60%,#1d3764)" : golden ? "linear-gradient(180deg,#f5ea3b,#ffd9a8 55%,#cfe1ee)" : "linear-gradient(180deg,#cfe1ee,#e4eef5 60%,#ffffff)";
                        const hour = ((x % 12) / 12) * 360, min = (t.m / 60) * 360;
                        return (
                            <li key={o.city} className={`flex min-h-[420px] flex-col justify-between rounded-[30px] p-[clamp(24px,2.6vw,42px)] transition-colors duration-1000 ${night ? "text-off" : "text-navy"}`} style={{ background: sky }}>
                                <div className="flex items-start justify-between gap-4">
                                    <div><p className="text-sm font-semibold opacity-75">{o.country}</p><p className="mt-1 text-[clamp(28px,2.6vw,44px)] font-medium leading-none tracking-[-0.045em]" style={{ fontFamily: "var(--font-display)" }}>{o.city.replace(", Texas", "")}</p></div>
                                    <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0" role="img" aria-label={`Local time ${String(t.h).padStart(2, "0")}:${String(t.m).padStart(2, "0")}`}>
                                        <circle cx="50" cy="50" r="46" fill={night ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.75)"} />
                                        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="10" x2="50" y2={i % 3 ? 13 : 17} stroke="currentColor" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} opacity=".55" />)}
                                        <line x1="50" y1="52" x2="50" y2="28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" transform={`rotate(${hour} 50 50)`} />
                                        <line x1="50" y1="54" x2="50" y2="18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" transform={`rotate(${min} 50 50)`} />
                                        <circle cx="50" cy="50" r="5" fill="#f5ea3b" stroke="#0a1f44" strokeWidth="1.5" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[clamp(56px,5.4vw,96px)] font-light leading-none tracking-[-0.06em] tabular-nums" style={{ fontFamily: "var(--font-display)" }}>{String(t.h).padStart(2, "0")}:{String(t.m).padStart(2, "0")}</p>
                                    <p className="mt-1 text-sm opacity-75">{t.day}</p>
                                    <p className="mt-6 border-t border-current/20 pt-5 text-[15px] leading-relaxed"><strong className="font-semibold">{o.entity}</strong><br />{o.address}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
