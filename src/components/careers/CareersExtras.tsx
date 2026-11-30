import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow, Split } from "../common/ui";
import { SITE } from "../../data/home/site";
import { OPEN_ROLES } from "../../data/careers";

const ENDPOINT: string = import.meta.env.VITE_LEAD_ENDPOINT || SITE.leadEndpoint;
export const OPEN_APPLICATION = "Open application";

/* ── Find your fit: three taps point to the closest open role ───────── */
const QUIZ = [
    { q: "A good day ends with…", a: [["Something working that did not this morning", "Full Stack Developer"], ["Something beautiful", "Graphic Designer"], ["A number that moved", "SEO Specialist"], ["A great conversation", "Lead Generation Executive"]] },
    { q: "You get curious about…", a: [["How things are built", "Full Stack Developer"], ["Why a colour feels right", "Graphic Designer"], ["What people search for", "SEO Specialist"], ["What makes someone reply", "Lead Generation Executive"]] },
    { q: "Friends come to you for…", a: [["Fixing their laptop", "Full Stack Developer"], ["Choosing the photo", "Graphic Designer"], ["Finding the answer", "SEO Specialist"], ["Introducing people", "Lead Generation Executive"]] },
] as const;

export function FindYourFit({ onApply }: { onApply: (role: string) => void }) {
    const [picks, setPicks] = useState<string[]>([]);
    const step = picks.length;
    const tally = picks.reduce<Record<string, number>>((m, r) => ({ ...m, [r]: (m[r] ?? 0) + 1 }), {});
    const best = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0];
    const role = OPEN_ROLES.find((r) => r.title === best);
    return (
        <section className="relative z-10 overflow-hidden bg-lemon text-navy">
            <div className="wrap grid gap-12 py-[clamp(80px,9vw,150px)] lg:grid-cols-[1fr_1.15fr] lg:items-center">
                <div>
                    <p className="eyebrow before:!bg-navy before:!shadow-none" data-reveal>Find your fit</p>
                    <h2 className="t-l mt-6 max-w-[11ch]"><Split text="Three taps. One role" /><span className="dot !bg-navy" /></h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed" data-reveal>A little nudge, not a test. You can apply for any role you like.</p>
                </div>
                <div className="min-h-[420px] rounded-[32px] bg-ink p-[clamp(24px,3vw,48px)] text-off" aria-live="polite">
                    <div className="flex gap-2" aria-hidden="true">{QUIZ.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < step ? "bg-lemon" : "bg-white/15"}`} />)}</div>
                    {step < QUIZ.length ? (
                        <div key={step} className="svc-pop mt-8">
                            <h3 className="text-[clamp(28px,2.6vw,46px)] leading-[1.04]">{QUIZ[step].q}</h3>
                            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                                {QUIZ[step].a.map(([t, r]) => <button key={t} type="button" onClick={() => setPicks((p) => [...p, r])} className="rounded-2xl bg-white/10 px-5 py-5 text-left text-[17px] font-medium transition-colors duration-300 hover:bg-lemon hover:text-navy">{t}</button>)}
                            </div>
                        </div>
                    ) : (
                        <div className="svc-pop mt-8">
                            <p className="text-glacier-2">You might love</p>
                            <h3 className="mt-3 text-[clamp(36px,3.8vw,66px)] leading-none">{role?.title ?? "Something of your own"}</h3>
                            <p className="mt-5 max-w-md text-lg leading-relaxed text-glacier-2">{role?.summary ?? "Tell us what you would like to do."}</p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <button type="button" onClick={() => onApply(role?.title ?? OPEN_APPLICATION)} className="pill pill-lemon">Apply for this role<span className="pill-ic"><Arrow size={16} /></span></button>
                                <button type="button" onClick={() => setPicks([])} className="rounded-full px-6 py-3 text-sm font-semibold shadow-[inset_0_0_0_1.5px_currentColor]">Try again</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

/* ── What happens after you apply ───────────────────────────────────── */
const STEPS = [
    { t: "Say hello", d: "Send your CV, a short introduction and anything you are proud of." },
    { t: "A short call", d: "We get to know each other and answer your questions." },
    { t: "Show your craft", d: "A focused conversation or a practical task for the role." },
    { t: "Join the team", d: "Meet the people you will build with, and begin." },
];
export function HiringSteps() {
    return (
        <section data-dark className="relative z-10 overflow-hidden bg-ink text-off">
            <div className="wrap pb-[clamp(90px,11vw,170px)]">
                <p className="eyebrow text-glacier-3" data-reveal>After you apply</p>
                <ol className="mt-10 grid gap-8 md:grid-cols-4" data-cascade>
                    {STEPS.map((s, i) => (
                        <li key={s.t} className="border-t border-white/15 pt-6">
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-lemon font-bold text-navy">{i + 1}</span>
                            <h3 className="mt-6 text-[clamp(24px,2.1vw,36px)]">{s.t}</h3>
                            <p className="mt-3 max-w-[28ch] leading-relaxed text-glacier-3">{s.d}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/* ── Application window ─────────────────────────────────────────────── */
export function ApplyDialog({ role, onClose }: { role: string | null; onClose: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);
    const [stage, setStage] = useState<"form" | "sending" | "done" | "error">("form");

    useEffect(() => {
        const d = ref.current!;
        if (role && !d.open) d.showModal();
        document.documentElement.style.overflow = role ? "hidden" : "";
        return () => { document.documentElement.style.overflow = ""; };
    }, [role]);

    const close = () => ref.current?.close();
    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (f.get("company_url_hp")) return; // honeypot
        const s = (k: string) => String(f.get(k) || "");
        const data = { role: s("role"), name: s("name"), email: s("email"), phone: s("phone"), portfolio: s("portfolio"), about: s("about"), source: "careers", submittedAt: new Date().toISOString() };
        if (!ENDPOINT) {
            const body = `${Object.entries(data).filter(([k, v]) => v && k !== "source" && k !== "submittedAt").map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nPlease attach your CV to this email.`;
            window.location.assign(`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${data.role}`)}&body=${encodeURIComponent(body)}`);
            setStage("done");
            return;
        }
        setStage("sending");
        try {
            const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
            if (!r.ok) throw new Error(String(r.status));
            setStage("done");
        } catch {
            setStage("error");
        }
    };
    const field = "mt-2 w-full rounded-2xl border border-navy/10 bg-white px-5 py-3.5 text-base outline-none transition focus:border-navy";

    return (
        <dialog ref={ref} data-lenis-prevent aria-labelledby="apply-title" onClose={() => { setStage("form"); onClose(); }} onClick={(e) => e.target === e.currentTarget && close()} className="book-dialog fixed inset-0 m-auto max-h-[94svh] w-[min(720px,calc(100vw-20px))] overflow-y-auto overscroll-contain rounded-[32px] bg-off p-0 text-navy">
            {role && (
                <div className="p-[clamp(22px,3vw,44px)]">
                    <div className="flex items-start justify-between gap-6">
                        <div><p className="eyebrow text-navy-2">Apply</p><h2 id="apply-title" className="mt-4 text-[clamp(32px,3.4vw,54px)] leading-[1.02]">{role === OPEN_APPLICATION ? "Tell us your story" : role}<span className="dot" /></h2></div>
                        <button type="button" onClick={close} aria-label="Close" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-2xl font-light text-off transition-colors hover:bg-lemon hover:text-navy">×</button>
                    </div>
                    {stage === "done" ? (
                        <div className="svc-pop mt-8"><p className="text-[clamp(24px,2.2vw,34px)] font-medium leading-[1.1] tracking-[-0.03em]" style={{ fontFamily: "var(--font-display)" }}>{ENDPOINT ? "Thank you. We have your application." : "Almost there: attach your CV and press send in your email app."}</p></div>
                    ) : (
                        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
                            <label className="block sm:col-span-2"><span className="text-sm font-medium text-navy-2">Role</span><select name="role" defaultValue={role} className={field}>{[...OPEN_ROLES.map((r) => r.title), OPEN_APPLICATION].map((r) => <option key={r}>{r}</option>)}</select></label>
                            <label className="block"><span className="text-sm font-medium text-navy-2">Your name</span><input name="name" required autoComplete="name" className={field} /></label>
                            <label className="block"><span className="text-sm font-medium text-navy-2">Email</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
                            <label className="block"><span className="text-sm font-medium text-navy-2">Phone (optional)</span><input name="phone" type="tel" autoComplete="tel" className={field} /></label>
                            <label className="block"><span className="text-sm font-medium text-navy-2">Portfolio or LinkedIn</span><input name="portfolio" type="url" placeholder="https://" className={field} /></label>
                            <label className="block sm:col-span-2"><span className="text-sm font-medium text-navy-2">Something you are proud of</span><textarea name="about" rows={4} required className={field} /></label>
                            <input type="text" name="company_url_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                            {stage === "error" && <p className="text-sm text-red-700 sm:col-span-2" role="alert">Something went wrong. Please email {SITE.email}.</p>}
                            <button disabled={stage === "sending"} className="pill pill-navy w-full justify-between disabled:opacity-60 sm:col-span-2">{stage === "sending" ? "Sending…" : "Send my application"}<span className="pill-ic"><Arrow size={16} /></span></button>
                        </form>
                    )}
                </div>
            )}
        </dialog>
    );
}
