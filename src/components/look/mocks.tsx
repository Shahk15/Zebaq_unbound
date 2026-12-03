import type { ReactNode } from "react";
import { Logo } from "../svc/ui";
import { useBiz } from "../svc/store";
import type { Mock } from "../../data/services/look";
import { G } from "./style";

// Example screens drawn in HTML for each service's hero. Sized in container units so they scale with the window.
// Every block starts as a grey wireframe (.wh-skel) and is "finished" by the hero's intro.

const P = (n: string) => `/images/services/${n}.webp`;
const card = "rounded-[1.2cqw] bg-white ring-1 ring-navy/[.07]";

/** One block; a wireframe sits on top until the build finishes it */
export function Blk({ className = "", children }: { className?: string; children: ReactNode }) {
    return <div className={`relative ${className}`}>{children}<span className="wh-skel pointer-events-none absolute inset-0 rounded-[inherit] bg-[#e4e7ee] opacity-0 [background-image:repeating-linear-gradient(135deg,transparent_0_10px,rgba(10,31,68,.04)_10px_20px)]" /></div>;
}

function Frame({ children, dark }: { children: ReactNode; dark?: boolean }) {
    return <div className={`absolute inset-0 flex flex-col gap-[1.4cqw] p-[2cqw] [container-type:inline-size] ${dark ? "bg-ink text-off" : "bg-[#f6f6f2] text-navy"}`}>{children}</div>;
}
const Chip = ({ children, tone = "bg-glacier" }: { children: ReactNode; tone?: string }) => <span className={`inline-flex items-center gap-[0.5cqw] rounded-full px-[1cqw] py-[0.35cqw] text-[1.37cqw] font-semibold ${tone}`}>{children}</span>;
const Av = ({ t, tone = "bg-glacier" }: { t: string; tone?: string }) => <span className={`grid h-[3.2cqw] w-[3.2cqw] shrink-0 place-items-center rounded-full text-[1.56cqw] font-bold ${tone}`}>{t}</span>;

/* Web: a store homepage */
function Site() {
    return (
        <div className="absolute inset-0 flex flex-col bg-[#fbfaf6] p-[2.2cqw] text-navy [container-type:inline-size]">
            <Blk className="flex items-center justify-between rounded-[1cqw] py-[0.6cqw]">
                <span className="text-[2.2cqw] font-extrabold tracking-[-0.04em]">Your Store<span className="text-lemon-deep">.</span></span>
                <span className="flex gap-[2.4cqw] text-[1.3cqw] font-medium text-navy-2"><span>New in</span><span>Collections</span><span>Gifts</span><span>About</span></span>
                <span className="rounded-full bg-navy px-[1.6cqw] py-[0.6cqw] text-[1.2cqw] font-semibold text-off">Cart · 2</span>
            </Blk>
            <div className="mt-[1.8cqw] grid flex-1 grid-cols-[1fr_1.1fr] gap-[2cqw]">
                <Blk className="flex flex-col justify-center rounded-[1.4cqw]">
                    <span className="w-fit rounded-full bg-lemon px-[1.2cqw] py-[0.4cqw] text-[1.1cqw] font-semibold">Free delivery this week</span>
                    <span className="mt-[1.4cqw] text-[4.6cqw] font-extrabold uppercase leading-[0.92] tracking-[-0.05em]">Made for the way you shop</span>
                    <span className="mt-[1.2cqw] max-w-[90%] text-[1.35cqw] leading-snug text-navy-2">Order in a few taps, track it to your door.</span>
                    <span className="mt-[1.8cqw] flex gap-[1cqw]"><span className="rounded-full bg-navy px-[2cqw] py-[0.9cqw] text-[1.3cqw] font-semibold text-off">Shop the collection</span><span className="rounded-full px-[1.6cqw] py-[0.9cqw] text-[1.3cqw] font-semibold ring-1 ring-navy/20">Book a visit</span></span>
                </Blk>
                <Blk className="overflow-hidden rounded-[1.6cqw]"><img src={P("shop-full")} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute bottom-[1.4cqw] left-[1.4cqw] rounded-[1cqw] bg-white/95 px-[1.4cqw] py-[1cqw] text-[1.2cqw] font-semibold shadow-lg">★ 4.9 from 1,200 orders</span></Blk>
            </div>
            <div className="mt-[1.8cqw] grid h-[26%] grid-cols-3 gap-[1.6cqw]">
                {[["night-shop", "New in"], ["parcels", "Delivered fast"], ["cafe-phone", "Order on your phone"]].map(([img, t]) => (
                    <Blk key={img} className="overflow-hidden rounded-[1.2cqw]"><img src={P(img)} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(6,20,51,.75))]" /><span className="absolute bottom-[1cqw] left-[1.2cqw] text-[1.4cqw] font-semibold text-white">{t}</span></Blk>
                ))}
            </div>
        </div>
    );
}

/* AI search: an assistant recommending the visitor's business */
function Chat() {
    const biz = useBiz();
    return (
        <Frame>
            <div className="grid flex-1 grid-cols-[22%_1fr] gap-[1.6cqw]">
                <Blk className={`${card} flex flex-col gap-[0.8cqw] p-[1.4cqw] text-[1.49cqw]`}>
                    <b className="text-[1.69cqw]">Chats</b>
                    {["Birthday dinner ideas", "Best rooftop near me", "Gift for my sister", "Weekend plans"].map((t, i) => <span key={t} className={`truncate rounded-[0.7cqw] px-[0.8cqw] py-[0.6cqw] ${i ? "text-navy-2" : "bg-glacier font-semibold"}`}>{t}</span>)}
                </Blk>
                <div className="flex flex-col gap-[1.2cqw]">
                    <Blk className="ml-auto max-w-[70%] rounded-[1.4cqw] rounded-br-[0.4cqw] bg-navy px-[1.6cqw] py-[1.1cqw] text-[1.82cqw] text-off">Where should I celebrate a birthday this Saturday?</Blk>
                    <Blk className={`${card} flex-1 p-[1.6cqw] text-[1.69cqw]`}>
                        <p className="flex items-center gap-[0.8cqw] text-navy-2"><Logo slug="openai" size={14} className="h-[1.6cqw] w-[1.6cqw]" />Here are a few great options:</p>
                        <div className="mt-[1.2cqw] rounded-[1cqw] bg-lemon/70 p-[1.2cqw]"><b className="text-[2.08cqw]">1. {biz}</b><p className="mt-[0.4cqw] text-navy/80">Group set menus, private tables and great reviews. Open late on Saturdays.</p></div>
                        <p className="mt-[1cqw] px-[1.2cqw] text-navy/45">2. Another venue · 3. Another venue</p>
                        <div className="mt-[1.2cqw] flex flex-wrap gap-[0.6cqw]"><Chip>🔗 yourwebsite.com</Chip><Chip>★ Google reviews</Chip><Chip>📍 Maps</Chip></div>
                    </Blk>
                    <Blk className={`${card} flex items-center justify-between px-[1.6cqw] py-[1cqw] text-[1.63cqw] text-navy/45`}>Ask anything<span className="grid h-[2.6cqw] w-[2.6cqw] place-items-center rounded-full bg-navy text-off">↑</span></Blk>
                </div>
            </div>
        </Frame>
    );
}

/* B2B: outreach inbox with replies and a booked meeting */
function Inbox() {
    const biz = useBiz();
    const rows: [string, string, string, string][] = [["SM", "Sarah M.", "Head of Operations · Hotel group", "Meeting booked"], ["DK", "David K.", "Founder · Logistics", "Replied"], ["AR", "Anita R.", "Procurement lead · Retail", "Follow-up 2 of 3"], ["JL", "James L.", "COO · Healthcare", "Connected"], ["PN", "Priya N.", "Marketing director · SaaS", "Researching"]];
    return (
        <Frame>
            <div className="grid flex-1 grid-cols-[42%_1fr] gap-[1.6cqw]">
                <Blk className={`${card} flex flex-col p-[1.2cqw]`}>
                    <p className="flex items-center justify-between px-[0.6cqw] pb-[0.8cqw] text-[1.69cqw] font-bold"><span className="flex items-center gap-[0.6cqw]"><Logo slug="linkedin" size={14} className="h-[1.6cqw] w-[1.6cqw]" />Outreach</span><Chip tone="bg-lemon">3 new replies</Chip></p>
                    {rows.map(([i, n, r, s], k) => (
                        <span key={n} className={`flex items-center gap-[1cqw] rounded-[0.9cqw] px-[0.8cqw] py-[0.8cqw] ${k === 0 ? "bg-glacier" : ""}`}>
                            <Av t={i} tone={k < 2 ? "bg-navy text-off" : "bg-glacier"} />
                            <span className="min-w-0 flex-1"><b className="block text-[1.63cqw]">{n}</b><span className="block truncate text-[1.37cqw] text-navy-2">{r}</span></span>
                            <Chip tone={k === 0 ? "bg-lemon" : k === 1 ? "bg-navy text-off" : "bg-white ring-1 ring-navy/10"}>{s}</Chip>
                        </span>
                    ))}
                </Blk>
                <div className="flex flex-col gap-[1.2cqw]">
                    <Blk className={`${card} flex-1 p-[1.6cqw] text-[1.69cqw]`}>
                        <p className="max-w-[85%] rounded-[1.2cqw] rounded-bl-[0.3cqw] bg-glacier px-[1.4cqw] py-[1cqw]">Hi Sarah, saw your group is opening two new properties. We help hotels like yours cut supplier costs. Worth a quick chat?</p>
                        <p className="ml-auto mt-[1cqw] max-w-[70%] rounded-[1.2cqw] rounded-br-[0.3cqw] bg-navy px-[1.4cqw] py-[1cqw] text-off">Yes, timing is good. Thursday works.</p>
                    </Blk>
                    <Blk className="flex items-center gap-[1.2cqw] rounded-[1.2cqw] bg-lemon p-[1.4cqw]">
                        <img src={G("spiral-calendar")} alt="" className="w-[4.4cqw]" />
                        <span><b className="block text-[1.95cqw]">Thu · 11:00 · Intro call</b><span className="text-[1.49cqw]">Sarah M. × {biz}, added to your calendar</span></span>
                        <Logo slug="googlemeet" size={20} className="ml-auto h-[2.4cqw] w-[2.4cqw]" />
                    </Blk>
                </div>
            </div>
        </Frame>
    );
}

/* Performance: an example campaign dashboard */
function Ads() {
    return (
        <Frame>
            <Blk className="flex items-center justify-between rounded-[1cqw]">
                <b className="text-[2.08cqw]">Campaigns <span className="font-medium text-navy/50">· example</span></b>
                <span className="flex gap-[0.6cqw]">{["meta", "googleads", "tiktok"].map((s) => <span key={s} className="grid h-[3cqw] w-[3cqw] place-items-center rounded-full bg-white ring-1 ring-navy/10"><Logo slug={s} size={14} className="h-[1.6cqw] w-[1.6cqw]" /></span>)}</span>
            </Blk>
            <div className="grid grid-cols-3 gap-[1.2cqw]">
                {[["Leads", "↑ climbing"], ["Cost per lead", "↓ falling"], ["Return on spend", "↑ improving"]].map(([k, v]) => <Blk key={k} className={`${card} p-[1.3cqw]`}><span className="text-[1.43cqw] text-navy-2">{k}</span><b className="mt-[0.4cqw] block text-[2.6cqw]">{v}</b></Blk>)}
            </div>
            <div className="grid flex-1 grid-cols-[1.5fr_1fr] gap-[1.2cqw]">
                <Blk className={`${card} relative overflow-hidden p-[1.3cqw]`}>
                    <span className="text-[1.49cqw] font-semibold">Leads per week</span>
                    <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="absolute inset-x-[1.3cqw] bottom-[1.3cqw] h-[70%] w-[calc(100%-2.6cqw)]"><defs><linearGradient id="adg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f5ea3b" stopOpacity=".7" /><stop offset="1" stopColor="#f5ea3b" stopOpacity="0" /></linearGradient></defs><path d="M0 105 C40 100 60 92 90 86 S150 70 180 52 S250 30 300 12 L300 120 L0 120Z" fill="url(#adg)" /><path d="M0 105 C40 100 60 92 90 86 S150 70 180 52 S250 30 300 12" fill="none" stroke="#0a1f44" strokeWidth="3" /></svg>
                </Blk>
                <Blk className="overflow-hidden rounded-[1.2cqw] bg-white ring-1 ring-navy/[.07]">
                    <img src={P("shop-full")} alt="" className="h-[62%] w-full object-cover" />
                    <span className="block p-[1cqw] text-[1.49cqw]"><b>Weekend offer</b><span className="mt-[0.6cqw] block w-fit rounded-full bg-navy px-[1.2cqw] py-[0.4cqw] text-off">Shop now</span></span>
                </Blk>
            </div>
        </Frame>
    );
}

/* Video: an edit in progress */
function Edit() {
    return (
        <Frame dark>
            <div className="grid flex-1 grid-cols-[1fr_24%] gap-[1.4cqw]">
                <Blk className="overflow-hidden rounded-[1.2cqw]">
                    <img src={P("film-set")} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-[2cqw] text-center"><span className="bg-white px-[0.8cqw] text-[2.86cqw] font-extrabold text-navy [box-decoration-break:clone]">Wait for the drop…</span></span>
                    <span className="absolute left-[1.2cqw] top-[1.2cqw] rounded-full bg-[#ff4d4d] px-[1cqw] py-[0.3cqw] text-[1.3cqw] font-bold">● REC</span>
                </Blk>
                <div className="flex flex-col gap-[0.9cqw]">
                    <p className="text-[1.56cqw] font-semibold text-glacier-2">Exports</p>
                    {[["9:16", "Reel · TikTok"], ["1:1", "Feed post"], ["16:9", "YouTube"], ["4:5", "Meta ad"]].map(([r, t], i) => <Blk key={r} className={`flex items-center gap-[0.8cqw] rounded-[0.9cqw] p-[0.9cqw] text-[1.43cqw] ${i ? "bg-white/[.07]" : "bg-lemon text-navy"}`}><b className="w-[3.4cqw]">{r}</b>{t}</Blk>)}
                </div>
            </div>
            <Blk className="relative h-[24%] rounded-[1cqw] bg-white/[.06] p-[1cqw]">
                {[["#f5ea3b", [0, 22, 46, 70]], ["#8fb0c9", [8, 38, 60]], ["#ffffff55", [0, 30, 52, 80]]].map(([c, xs], r) => (
                    <span key={r} className="relative mb-[0.6cqw] block h-[22%]">{(xs as number[]).map((x, k) => <i key={k} className="absolute top-0 h-full rounded-[0.4cqw]" style={{ left: `${x}%`, width: "18%", background: c as string }} />)}</span>
                ))}
                <span className="absolute bottom-0 top-0 left-[57%] w-[2px] bg-[#ff4d4d]" />
            </Blk>
        </Frame>
    );
}

/* Automation: an agent workflow */
function Flow() {
    const node = "flex items-center gap-[1cqw] rounded-[1.2cqw] bg-white p-[1.2cqw] text-[1.56cqw] shadow-[0_1cqw_2cqw_-1cqw_rgba(10,31,68,.35)] ring-1 ring-navy/[.07]";
    return (
        <Frame>
            <div className="relative flex-1 [background-image:radial-gradient(rgba(10,31,68,.15)_1px,transparent_1px)] [background-size:2.4cqw_2.4cqw]">
                <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M24 14 C34 14 34 28 42 28 M58 28 C66 28 66 12 74 12 M58 28 L74 28 M58 28 C66 28 66 44 74 44" fill="none" stroke="#0a1f44" strokeOpacity=".35" strokeWidth=".5" strokeDasharray="1.4 1" /></svg>
                <Blk className={`${node} absolute left-0 top-[10%] w-[26%]`}><Logo slug="whatsapp" size={18} className="h-[2.2cqw] w-[2.2cqw]" /><span><b className="block">New message</b><span className="text-navy-2">“Table for 4 at 8?”</span></span></Blk>
                <Blk className={`${node} absolute left-[40%] top-[38%] w-[22%] !bg-navy text-off`}><img src={G("robot")} alt="" className="w-[3.4cqw]" /><span><b className="block">AI agent</b><span className="text-glacier-2">Reads, answers, books</span></span></Blk>
                <Blk className={`${node} absolute right-0 top-[6%] w-[25%]`}><img src={G("spiral-calendar")} alt="" className="w-[2.6cqw]" /><b>Booking confirmed</b></Blk>
                <Blk className={`${node} absolute right-0 top-[40%] w-[25%]`}><Logo slug="hubspot" size={18} className="h-[2.2cqw] w-[2.2cqw]" /><b>CRM updated</b></Blk>
                <Blk className={`${node} absolute right-0 top-[72%] w-[25%]`}><Logo slug="slack" size={18} className="h-[2.2cqw] w-[2.2cqw]" /><b>Tricky ones to your team</b></Blk>
                <Blk className="absolute bottom-0 left-0 w-[34%] rounded-[1.2cqw] bg-lemon p-[1.2cqw] text-[1.49cqw]"><b>Sunday · 23:42</b><p className="mt-[0.4cqw]">“Yes! Booked for 8pm, see you then ✓”</p></Blk>
            </div>
        </Frame>
    );
}

/* Talent: your extended team */
function Team() {
    const people: [string, string, string, number][] = [["AK", "Designer", "Homepage hero, v3", 80], ["RS", "Developer", "Checkout fixes", 55], ["MT", "Marketing exec", "Weekend campaign", 70], ["NJ", "Virtual assistant", "Inbox zero", 95]];
    return (
        <Frame>
            <Blk className="flex items-center justify-between rounded-[1cqw]"><b className="text-[2.08cqw]">Your team <span className="font-medium text-navy/50">· this week</span></b><Chip tone="bg-lemon">4 online</Chip></Blk>
            <div className="grid flex-1 grid-cols-[1fr_32%] gap-[1.2cqw]">
                <div className="grid grid-cols-2 gap-[1.2cqw]">
                    {people.map(([i, r, t, p], k) => (
                        <Blk key={r} className={`${card} flex flex-col justify-between p-[1.3cqw]`}>
                            <span className="flex items-center gap-[1cqw]"><span className="relative"><Av t={i} tone={k % 2 ? "bg-glacier" : "bg-navy text-off"} /><i className="absolute -bottom-[0.1cqw] -right-[0.1cqw] h-[1cqw] w-[1cqw] rounded-full bg-[#28c941] ring-2 ring-white" /></span><b className="text-[1.76cqw]">{r}</b></span>
                            <span className="text-[1.49cqw] text-navy-2">{t}</span>
                            <span className="h-[0.7cqw] overflow-hidden rounded-full bg-glacier"><i className="block h-full rounded-full bg-navy" style={{ width: `${p}%` }} /></span>
                        </Blk>
                    ))}
                </div>
                <Blk className={`${card} flex flex-col gap-[0.8cqw] p-[1.3cqw] text-[1.43cqw]`}>
                    <b className="flex items-center gap-[0.6cqw] text-[1.63cqw]"><Logo slug="slack" size={14} className="h-[1.6cqw] w-[1.6cqw]" /># daily-standup</b>
                    <p><b>AK</b> Hero v3 is up for review 🎨</p>
                    <p><b>RS</b> Checkout bug fixed, deploying now</p>
                    <p><b>MT</b> Ads live, first results Friday</p>
                    <p className="mt-auto rounded-[0.8cqw] bg-glacier p-[0.8cqw]"><b>You</b> Great work, team 👏</p>
                </Blk>
            </div>
        </Frame>
    );
}

/* Conversion: an A/B test */
function TestPage({ v, win }: { v: string; win?: boolean }) {
    return (
        <Blk className={`${card} flex flex-col gap-[0.8cqw] p-[1.3cqw] ${win ? "ring-2 !ring-navy" : ""}`}>
            <span className="flex items-center justify-between"><b className="text-[1.95cqw]">Version {v}</b>{win && <Chip tone="bg-lemon">🏆 Winner</Chip>}</span>
            <span className="relative h-[34%] overflow-hidden rounded-[0.8cqw]"><img src={P(win ? "shop-full" : "shop-empty")} alt="" className="h-full w-full object-cover" /></span>
            <span className="h-[1.2cqw] w-[80%] rounded bg-navy/80" /><span className="h-[0.9cqw] w-[60%] rounded bg-navy/20" />
            <span className="relative mt-auto w-fit">
                {win && <span className="absolute -inset-[1.6cqw] rounded-full bg-[radial-gradient(circle,rgba(255,77,77,.5),rgba(245,234,59,.35)_45%,transparent_70%)]" />}
                <span className={`relative block rounded-full px-[2cqw] py-[0.8cqw] text-[1.56cqw] font-semibold ${win ? "bg-navy text-off" : "bg-glacier"}`}>{win ? "Get mine in 2 days" : "Submit"}</span>
            </span>
        </Blk>
    );
}

function Test() {
    return (
        <Frame>
            <Blk className="flex items-center justify-between rounded-[1cqw]"><b className="text-[2.08cqw]">A/B test · product page <span className="font-medium text-navy/50">· example</span></b><Chip>50 / 50 traffic</Chip></Blk>
            <div className="grid flex-1 grid-cols-2 gap-[1.4cqw]"><TestPage v="A" /><TestPage v="B" win /></div>
            <Blk className={`${card} grid grid-cols-[auto_1fr] items-center gap-x-[1.2cqw] gap-y-[0.6cqw] p-[1.2cqw] text-[1.49cqw]`}>
                <b>A</b><span className="h-[1.2cqw] rounded-full bg-glacier"><i className="block h-full w-[42%] rounded-full bg-navy/40" /></span>
                <b>B</b><span className="h-[1.2cqw] rounded-full bg-glacier"><i className="block h-full w-[68%] rounded-full bg-navy" /></span>
            </Blk>
        </Frame>
    );
}

/* Operations: one desk for every channel */
function Desk() {
    const rows: [string, string, string, string][] = [["whatsapp", "Guest list for Saturday?", "Replied", "bg-lemon"], ["instagram", "Do you ship to Canada?", "Replied", "bg-lemon"], ["gmail", "Invoice for order #2214", "Resolved", "bg-navy text-off"], ["whatsapp", "Late check-in possible?", "Resolved", "bg-navy text-off"], ["instagram", "Collab request", "Open", "bg-glacier"]];
    return (
        <Frame>
            <Blk className="flex items-center justify-between rounded-[1cqw]"><b className="text-[2.08cqw]">Front desk <span className="font-medium text-navy/50">· all channels</span></b><Chip tone="bg-navy text-off">🌙 03:12 · on shift</Chip></Blk>
            <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-[1.2cqw]">
                <Blk className={`${card} flex flex-col p-[1cqw]`}>
                    {rows.map(([s, t, st, tone], k) => (
                        <span key={k} className="flex items-center gap-[1cqw] border-b border-navy/[.06] px-[0.6cqw] py-[0.9cqw] last:border-0">
                            <span className="grid h-[3cqw] w-[3cqw] place-items-center rounded-full bg-glacier/60"><Logo slug={s} size={14} className="h-[1.6cqw] w-[1.6cqw]" /></span>
                            <span className="min-w-0 flex-1 truncate text-[1.56cqw]">{t}</span><Chip tone={tone}>{st}</Chip>
                        </span>
                    ))}
                </Blk>
                <Blk className={`${card} flex flex-col gap-[0.9cqw] p-[1.3cqw] text-[1.56cqw]`}>
                    <p className="max-w-[90%] rounded-[1.1cqw] rounded-bl-[0.3cqw] bg-glacier px-[1.2cqw] py-[0.9cqw]">Hi! Is there space on the guest list for 6 on Saturday?</p>
                    <p className="ml-auto max-w-[90%] rounded-[1.1cqw] rounded-br-[0.3cqw] bg-navy px-[1.2cqw] py-[0.9cqw] text-off">Hey! You're on the list for 6 ✨ Arrive before 11 for free entry.</p>
                    <span className="mt-auto text-[1.37cqw] text-navy-2">Replied in your voice · logged</span>
                </Blk>
            </div>
        </Frame>
    );
}

/* Social: a profile grid */
function Feed() {
    const biz = useBiz();
    return (
        <Frame>
            <Blk className="flex items-center gap-[1.6cqw] rounded-[1cqw]">
                <span className="grid h-[7cqw] w-[7cqw] place-items-center rounded-full bg-[conic-gradient(#f5ea3b,#8fb0c9,#f5ea3b)] p-[0.4cqw]"><span className="block h-full w-full rounded-full bg-navy" /></span>
                <span><b className="block text-[2.21cqw]">{biz}</b><span className="text-[1.49cqw] text-navy-2">Posts every day · replies within the hour</span></span>
                <span className="ml-auto rounded-full bg-navy px-[1.6cqw] py-[0.6cqw] text-[1.56cqw] font-semibold text-off">Book now</span>
            </Blk>
            <div className="grid flex-1 grid-cols-4 gap-[0.6cqw]">
                {["club-full", "dining-full", "shop-full", "stage", "friends-phone", "camera", "cafe-phone", "night-shop"].map((n) => <Blk key={n} className="overflow-hidden rounded-[0.6cqw]"><img src={P(n)} alt="" className="absolute inset-0 h-full w-full object-cover" /></Blk>)}
            </div>
        </Frame>
    );
}

/* Micro-SaaS: an industry app, on a monthly plan */
function App() {
    const biz = useBiz();
    const mods = ["📅 Bookings", "🗂️ Clients", "💳 Payments", "💬 Reminders", "📈 Reports"];
    return (
        <Frame>
            <div className="grid flex-1 grid-cols-[20%_1fr] gap-[1.4cqw]">
                <Blk className="flex flex-col gap-[0.6cqw] rounded-[1.2cqw] bg-ink p-[1.3cqw] text-[1.5cqw] text-glacier-2">
                    <b className="mb-[0.6cqw] truncate text-off">{biz}</b>
                    <span className="rounded-[0.6cqw] bg-white/10 px-[0.8cqw] py-[0.5cqw] text-off">Dashboard</span>
                    {mods.map((m) => <span key={m} className="truncate px-[0.8cqw] py-[0.4cqw]">{m}</span>)}
                </Blk>
                <div className="flex flex-col gap-[1.2cqw]">
                    <Blk className="flex items-center justify-between rounded-[1cqw]"><span><span className="block text-[1.4cqw] text-navy-2">Good morning,</span><b className="text-[2.3cqw]">{biz}</b></span><Chip tone="bg-lemon">✓ Monthly plan · active</Chip></Blk>
                    <div className="grid grid-cols-3 gap-[1.2cqw]">
                        {[["Today's bookings", "12"], ["Reminders sent", "18"], ["Paid today", "9"]].map(([k, v]) => <Blk key={k} className={`${card} p-[1.3cqw]`}><span className="text-[1.4cqw] text-navy-2">{k}</span><b className="mt-[0.4cqw] block text-[3cqw] leading-none">{v}</b></Blk>)}
                    </div>
                    <div className="grid flex-1 grid-cols-[1.3fr_1fr] gap-[1.2cqw]">
                        <Blk className={`${card} flex flex-col gap-[0.7cqw] p-[1.3cqw] text-[1.45cqw]`}>
                            <b className="text-[1.6cqw]">Today</b>
                            {["10:00 · Mia · Cut & colour", "11:30 · Sara · Facial", "14:00 · Ravi · Consultation"].map((t) => <span key={t} className="rounded-[0.7cqw] bg-[#f6f6f2] px-[1cqw] py-[0.6cqw]">{t}</span>)}
                        </Blk>
                        <Blk className="flex flex-col justify-between rounded-[1.2cqw] bg-navy p-[1.3cqw] text-[1.45cqw] text-off">
                            <b className="text-[1.6cqw]">What's new</b>
                            <span className="text-glacier-2">Online deposits are live for everyone on your plan.</span>
                            <span className="w-fit rounded-full bg-lemon px-[1.2cqw] py-[0.4cqw] font-semibold text-navy">Update included</span>
                        </Blk>
                    </div>
                </div>
            </div>
        </Frame>
    );
}

const MOCKS: Record<Mock, ReactNode> = { site: <Site />, chat: <Chat />, inbox: <Inbox />, ads: <Ads />, feed: <Feed />, edit: <Edit />, flow: <Flow />, team: <Team />, test: <Test />, desk: <Desk />, app: <App /> };

export function MockScreen({ kind }: { kind: Mock }) {
    return MOCKS[kind];
}
