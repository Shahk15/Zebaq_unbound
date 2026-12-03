import { useState } from "react";
import { Chips, Range, Toggle } from "../ui";
import { useBiz } from "../store";

type Mod = { id: string; n: string; note: string; icon: string; preview: string[] };
const INDUSTRIES = ["Restaurants & venues", "Salons & clinics", "Gyms & studios", "Retail & distribution"] as const;
type Industry = (typeof INDUSTRIES)[number];

// Example modules per industry: what the product would include, not a list of shipped products
const MODULES: Record<Industry, Mod[]> = {
    "Restaurants & venues": [
        { id: "book", n: "Table bookings", note: "Online booking with deposits", icon: "📅", preview: ["Fri 8:00 · Table for 6", "Sat 9:30 · Birthday, 10 guests"] },
        { id: "guest", n: "Guest lists", note: "Names, check-in and VIP tags", icon: "🎟️", preview: ["42 on tonight's list", "12 checked in"] },
        { id: "order", n: "Orders & menu", note: "QR menu and table orders", icon: "🍽️", preview: ["Table 4 · 3 items", "Table 9 · paid"] },
        { id: "remind", n: "WhatsApp reminders", note: "Fewer no-shows", icon: "💬", preview: ["Reminder sent to 18 guests"] },
        { id: "loyal", n: "Regulars & loyalty", note: "Know who keeps coming back", icon: "⭐", preview: ["Ana · 7th visit this year"] },
        { id: "report", n: "Reports", note: "Covers, revenue and busy hours", icon: "📈", preview: ["Busiest: Saturday 9pm"] },
    ],
    "Salons & clinics": [
        { id: "book", n: "Appointments", note: "Online booking by staff and service", icon: "📅", preview: ["10:00 · Cut & colour · Mia", "11:30 · Facial · Sara"] },
        { id: "client", n: "Client records", note: "History, notes and preferences", icon: "🗂️", preview: ["Last visit: 3 weeks ago", "Prefers mornings"] },
        { id: "pay", n: "Payments & invoices", note: "Card, deposits and receipts", icon: "💳", preview: ["Invoice #1042 · paid"] },
        { id: "remind", n: "Reminders", note: "SMS and WhatsApp before each visit", icon: "💬", preview: ["Reminder sent for tomorrow"] },
        { id: "staff", n: "Staff rota", note: "Shifts and availability", icon: "👥", preview: ["3 staff on today"] },
        { id: "report", n: "Reports", note: "Bookings, rebooking and revenue", icon: "📈", preview: ["Rebooking rate rising"] },
    ],
    "Gyms & studios": [
        { id: "class", n: "Class schedule", note: "Timetable with live capacity", icon: "🗓️", preview: ["7:00 Spin · 14/20", "18:30 Yoga · full"] },
        { id: "member", n: "Memberships", note: "Plans, renewals and freezes", icon: "🪪", preview: ["212 active members"] },
        { id: "pay", n: "Recurring billing", note: "Monthly payments, handled", icon: "💳", preview: ["Renewals collected today"] },
        { id: "remind", n: "Reminders", note: "Class and payment reminders", icon: "💬", preview: ["Waitlist spot offered"] },
        { id: "checkin", n: "Check-in", note: "QR entry at the door", icon: "📲", preview: ["38 check-ins this morning"] },
        { id: "report", n: "Reports", note: "Attendance and retention", icon: "📈", preview: ["Peak: Monday evening"] },
    ],
    "Retail & distribution": [
        { id: "stock", n: "Inventory", note: "Stock levels across locations", icon: "📦", preview: ["Low stock: 4 items", "Reorder suggested"] },
        { id: "order", n: "Orders", note: "Online, phone and trade orders", icon: "🧾", preview: ["Order #5521 · packed", "Order #5522 · new"] },
        { id: "cust", n: "Customers", note: "Accounts, history and price lists", icon: "🗂️", preview: ["Trade account · 30-day terms"] },
        { id: "pay", n: "Invoices & payments", note: "Send, chase and reconcile", icon: "💳", preview: ["3 invoices due this week"] },
        { id: "remind", n: "Notifications", note: "Order updates by WhatsApp or email", icon: "💬", preview: ["Dispatch notice sent"] },
        { id: "report", n: "Reports", note: "Best sellers and margins", icon: "📈", preview: ["Top seller this month"] },
    ],
};

/** Pick an industry, switch modules on, and the app builds around the visitor's business */
export default function SaasDemo() {
    const biz = useBiz();
    const [ind, setInd] = useState<Industry>(INDUSTRIES[0]);
    const [on, setOn] = useState<string[]>(["book", "remind", "report"]);
    const [shared, setShared] = useState(40);
    const mods = MODULES[ind];
    const live = mods.filter((m) => on.includes(m.id));
    const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
    const pick = (i: Industry) => {
        setInd(i);
        setOn(MODULES[i].filter((_, k) => k === 0 || k === 3 || k === 5).map((m) => m.id));
    };

    return (
        <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
            <div className="flex flex-col gap-2.5">
                <p className="text-sm font-semibold">Your industry</p>
                <Chips items={INDUSTRIES} value={ind} onChange={pick} label="Industry" />
                <p className="mt-3 text-sm font-semibold">Switch on what you need</p>
                {mods.map((m) => <Toggle key={ind + m.id} on={on.includes(m.id)} onChange={() => toggle(m.id)} label={`${m.icon}  ${m.n}`} note={m.note} />)}
            </div>

            <div className="flex flex-col gap-5">
                {/* the app, assembled from the chosen modules */}
                <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_70px_-45px_rgba(10,31,68,.7)] ring-1 ring-navy/5">
                    <div className="flex items-center gap-2 border-b border-navy/10 px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c941]" /><span className="mx-auto rounded-full bg-navy/5 px-5 py-1 text-[12px] text-navy/60">🔒 app.zebaq · {ind.toLowerCase()}</span></div>
                    <div className="grid min-h-[360px] grid-cols-[150px_1fr] max-sm:grid-cols-1">
                        <nav className="flex flex-col gap-1 bg-ink p-3 text-[13px] text-glacier-2 max-sm:hidden">
                            <b className="mb-2 truncate px-2 text-off">{biz}</b>
                            <span className="rounded-lg bg-white/10 px-2 py-1.5 text-off">Dashboard</span>
                            {live.map((m) => <span key={m.id} className="truncate px-2 py-1.5">{m.icon} {m.n}</span>)}
                        </nav>
                        <div className="p-5">
                            <p className="text-[13px] text-navy-2">Good morning,</p>
                            <p className="text-[22px] font-semibold tracking-[-0.03em]">{biz}</p>
                            {live.length === 0 ? (
                                <p className="mt-6 rounded-2xl bg-glacier p-5 text-sm text-navy-2">Switch a module on to see it appear here.</p>
                            ) : (
                                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {live.map((m) => (
                                        <div key={m.id} className="rounded-2xl bg-[#f6f6f2] p-4 [animation:svc-pop_.5s_ease]">
                                            <p className="flex items-center gap-2 text-[14px] font-semibold"><span className="text-lg">{m.icon}</span>{m.n}</p>
                                            {m.preview.map((t) => <p key={t} className="mt-2 rounded-lg bg-white px-3 py-1.5 text-[12.5px] text-navy-2">{t}</p>)}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* why a shared product costs each business less */}
                <div className="rounded-[24px] bg-ink p-5 text-off">
                    <Range dark label="Businesses sharing the product" value={shared} min={1} max={200} step={1} onChange={setShared} show={`${shared}`} />
                    <div className="mt-5 grid gap-3 text-[13px]">
                        <div><p className="flex justify-between"><span>Custom build: you fund it alone</span><b>100%</b></p><span className="mt-1.5 block h-3 rounded-full bg-white/15"><i className="block h-full rounded-full bg-glacier-3" style={{ width: "100%" }} /></span></div>
                        <div><p className="flex justify-between"><span>Micro-SaaS: your share of building it</span><b className="text-lemon">1 of {shared}</b></p><span className="mt-1.5 block h-3 rounded-full bg-white/15"><i className="block h-full min-w-[6px] rounded-full bg-lemon transition-all duration-500" style={{ width: `${100 / shared}%` }} /></span></div>
                    </div>
                    <p className="mt-4 text-[12.5px] text-glacier-3">An illustration of shared cost, not a price. Plans are agreed with you.</p>
                </div>
            </div>
        </div>
    );
}
