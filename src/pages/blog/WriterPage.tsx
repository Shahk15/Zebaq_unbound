import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { ALL_POSTS } from "../../blog/posts";
import { CATEGORIES, parseBlocks, parsePost, slugify, type Post } from "../../blog/markdown";
import { SERVICES } from "../../data/shared/services";
import Markdown from "../../components/blog/Markdown";
import PostCard from "../../components/blog/PostCard";

// The writing screen. It only exists on this computer while the site is running locally.

type Form = {
    editing: string; slug: string; title: string; description: string; date: string; category: string; author: string;
    cover: string; coverAlt: string; service: string; takeaways: string; featured: boolean; draft: boolean; body: string;
};

const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const blank = (): Form => ({ editing: "", slug: "", title: "", description: "", date: today(), category: CATEGORIES[0], author: "ZEBAQ Team", cover: "", coverAlt: "", service: "", takeaways: "", featured: false, draft: false, body: "" });
const fromPost = (p: Post): Form => ({ editing: p.slug, slug: p.slug, title: p.title, description: p.description, date: p.date, category: p.category, author: p.author, cover: p.cover, coverAlt: p.coverAlt, service: p.service, takeaways: p.takeaways.join("\n"), featured: p.featured, draft: p.draft, body: p.body });

const KEY = "zebaq-writer";
const load = (): { form: Form; msg: string } => {
    try {
        const v = JSON.parse(localStorage.getItem(KEY) ?? "");
        return { form: { ...blank(), ...v.form }, msg: typeof v.msg === "string" ? v.msg : "" };
    } catch {
        return { form: blank(), msg: "" };
    }
};
const keep = (form: Form, msg: string) => {
    try { localStorage.setItem(KEY, JSON.stringify({ form, msg })); } catch { /* not essential */ }
};

const call = async (path: string, data: object) => {
    const r = await fetch(`/__blog/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({ error: "The local site did not answer. Is it still running?" }));
    if (!r.ok) throw new Error(j.error ?? "Could not save");
    return j as { slug?: string; src?: string };
};

/** Any photo, made web-sized before it is saved */
const shrink = (file: File) =>
    new Promise<string>((ok, no) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, 1600 / img.naturalWidth);
            const c = document.createElement("canvas");
            c.width = Math.round(img.naturalWidth * k);
            c.height = Math.round(img.naturalHeight * k);
            c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            ok(c.toDataURL("image/webp", 0.82));
        };
        img.onerror = () => { URL.revokeObjectURL(url); no(new Error("That file is not a picture we can read. Use JPG, PNG or WebP.")); };
        img.src = url;
    });

/** A picture saved a moment ago can take a second to be served, so try again a few times */
function Thumb({ src }: { src: string }) {
    const [n, setN] = useState(0);
    return <img src={n ? `${src}?r=${n}` : src} alt="" className="h-full w-full object-cover" onError={() => { if (n < 6) window.setTimeout(() => setN(n + 1), 700); }} />;
}

export default function WriterPage() {
    const [form, setForm] = useState<Form>(() => load().form);
    const [msg, setMsg] = useState(() => load().msg);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [view, setView] = useState<"write" | "preview">("write");
    const area = useRef<HTMLTextAreaElement>(null);

    const set = <K extends keyof Form>(k: K, v: Form[K]) => { setMsg(""); setForm((f) => ({ ...f, [k]: v })); };
    useEffect(() => keep(form, msg), [form, msg]);
    useEffect(() => { document.title = "Write a post | ZEBAQ"; }, []);

    const slug = slugify(form.editing || form.slug || form.title);
    const blocks = useMemo(() => parseBlocks(form.body), [form.body]);
    const post: Post = useMemo(() => ({ ...parsePost(slug, form.body), title: form.title || "Your title", description: form.description || "One or two lines about the post.", date: form.date, category: form.category, cover: form.cover, draft: form.draft }), [form, slug]);

    const open = (f: Form) => {
        const dirty = form.title || form.body;
        const original = ALL_POSTS.find((p) => p.slug === form.editing);
        const changed = original ? JSON.stringify(fromPost(original)) !== JSON.stringify(form) : !!dirty;
        if (changed && !window.confirm("Leave this post without saving your changes?")) return;
        setError(""); setMsg(""); setForm(f);
    };

    const upload = async (file: File | undefined, put: (src: string) => void) => {
        if (!file) return;
        setError(""); setBusy(true);
        try {
            const { src } = await call("image", { name: file.name.replace(/\.[^.]+$/, ""), data: await shrink(file) });
            if (src) put(src);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Could not save the picture");
        } finally { setBusy(false); }
    };

    const save = async (draft: boolean) => {
        setError("");
        if (!form.title.trim()) return setError("Please give the post a title.");
        if (!form.description.trim()) return setError("Please add the short summary. It shows on the blog and in Google.");
        setBusy(true);
        try {
            const { slug: s = slug } = await call("save", { ...form, slug, draft, takeaways: form.takeaways.split("\n").map((t) => t.trim()).filter(Boolean) });
            const next = { ...form, draft, editing: s, slug: s };
            const note = draft ? "Draft saved. Visitors cannot see it." : "Saved. It is live on your computer. To put it on the website, push to git.";
            keep(next, note); // saving refreshes the page, so remember where we were
            setForm(next); setMsg(note);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Could not save");
        } finally { setBusy(false); }
    };

    // toolbar: wrap the selection, or start a new line
    const mark = (before: string, after = "", line = false) => {
        const t = area.current;
        if (!t) return;
        const { selectionStart: a, selectionEnd: b, value: v } = t;
        const sel = v.slice(a, b) || (line ? "" : "text");
        const start = line && a > 0 && v[a - 1] !== "\n" ? "\n\n" : "";
        const ins = line ? start + (sel || "Text").split("\n").map((l) => before + l).join("\n") : before + sel + after;
        set("body", v.slice(0, a) + ins + v.slice(b));
        requestAnimationFrame(() => { t.focus(); t.setSelectionRange(a + ins.length, a + ins.length); });
    };
    const link = () => {
        const to = window.prompt("Paste the link (for example /services/web-development or https://…)");
        if (to) mark("[", `](${to.trim()})`);
    };
    const addPic = (src: string) => {
        const t = area.current;
        const at = t ? t.selectionEnd : form.body.length;
        set("body", `${form.body.slice(0, at)}\n\n![Describe the picture](${src})\n\n${form.body.slice(at)}`);
    };

    const field = "mt-2 w-full rounded-2xl border border-navy/10 bg-white px-5 py-3.5 text-base outline-none transition focus:border-navy";
    const label = "text-sm font-semibold text-navy-2";
    const tool = "rounded-full bg-glacier px-4 py-2 text-sm font-semibold transition-colors hover:bg-glacier-2";

    return (
        <div className="min-h-screen bg-off pb-32 text-navy">
            <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
                <a href="/blog" className="text-sm font-semibold">← Back to the blog</a>
                <p className="rounded-full bg-lemon-soft px-4 py-2 text-sm">Only on this computer. Visitors never see this screen.</p>
            </div>

            <div className="wrap grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                <aside>
                    <button type="button" onClick={() => open(blank())} className="pill pill-navy w-full justify-between">New post<span className="pill-ic">+</span></button>
                    <p className={`${label} mt-8`}>Your posts</p>
                    <ul className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto">
                        {ALL_POSTS.map((p) => (
                            <li key={p.slug}><button type="button" onClick={() => open(fromPost(p))} aria-current={form.editing === p.slug} className={`w-full rounded-2xl px-4 py-3 text-left text-[15px] leading-snug transition-colors ${form.editing === p.slug ? "bg-navy text-off" : "hover:bg-glacier"}`}>{p.title}{p.draft && <span className="ml-2 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white">Draft</span>}</button></li>
                        ))}
                    </ul>
                </aside>

                <div>
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <h1 className="text-[clamp(38px,4.4vw,72px)] font-light leading-none tracking-[-0.05em]">{form.editing ? "Edit post" : "Write a post"}<span className="dot" /></h1>
                        <div className="flex gap-2">{(["write", "preview"] as const).map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`rounded-full px-6 py-3 text-sm font-semibold capitalize ${view === v ? "bg-navy text-off" : "bg-white hover:bg-glacier"}`}>{v}</button>)}</div>
                    </div>

                    {view === "write" ? (
                        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                            <div className="space-y-5">
                                <label className="block"><span className={label}>1. Title</span><input value={form.title} maxLength={120} onChange={(e) => set("title", e.target.value)} placeholder="How to…" className={`${field} text-[22px] font-medium`} /></label>
                                <label className="block"><span className={label}>2. Short summary ({form.description.length}/160)</span><textarea value={form.description} maxLength={160} rows={2} onChange={(e) => set("description", e.target.value)} placeholder="What will the reader get from this?" className={field} /></label>
                                <div>
                                    <p className={label}>3. The post</p>
                                    <div className="mt-2 flex flex-wrap gap-2 rounded-t-2xl bg-white p-3">
                                        <button type="button" className={tool} onClick={() => mark("## ", "", true)}>Heading</button>
                                        <button type="button" className={tool} onClick={() => mark("### ", "", true)}>Small heading</button>
                                        <button type="button" className={tool} onClick={() => mark("**", "**")}>Bold</button>
                                        <button type="button" className={tool} onClick={() => mark("- ", "", true)}>List</button>
                                        <button type="button" className={tool} onClick={() => mark("> ", "", true)}>Quote</button>
                                        <button type="button" className={tool} onClick={link}>Link</button>
                                        <label className={`${tool} cursor-pointer`}>Picture<input type="file" accept="image/*" className="sr-only" onChange={(e) => { void upload(e.target.files?.[0], addPic); e.target.value = ""; }} /></label>
                                    </div>
                                    <textarea ref={area} aria-label="Post text" value={form.body} rows={24} onChange={(e) => set("body", e.target.value)} placeholder={"Write or paste your post here.\n\nLeave an empty line between paragraphs."} className="w-full rounded-b-2xl border-t border-navy/10 bg-white px-6 py-5 text-[17px] leading-relaxed outline-none" />
                                </div>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <p className={label}>4. Cover picture</p>
                                    <label
                                        onDragOver={(e: DragEvent) => e.preventDefault()}
                                        onDrop={(e: DragEvent) => { e.preventDefault(); void upload(e.dataTransfer.files[0], (s) => set("cover", s)); }}
                                        className="mt-2 grid aspect-[16/10] cursor-pointer place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-navy/20 bg-white text-center text-sm hover:border-navy"
                                    >
                                        {form.cover ? <Thumb key={form.cover} src={form.cover} /> : <span className="p-6">Drop a picture here<br />or click to choose one</span>}
                                        <input type="file" accept="image/*" className="sr-only" onChange={(e) => { void upload(e.target.files?.[0], (s) => set("cover", s)); e.target.value = ""; }} />
                                    </label>
                                    {form.cover && <button type="button" onClick={() => set("cover", "")} className="mt-2 text-sm font-semibold underline underline-offset-4">Remove picture</button>}
                                </div>
                                <label className="block"><span className={label}>Describe the picture (for Google and screen readers)</span><input value={form.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} className={field} /></label>
                                <div className="grid grid-cols-2 gap-3">
                                    <label className="block"><span className={label}>Topic</span><select value={form.category} onChange={(e) => set("category", e.target.value)} className={field}>{[...new Set([...CATEGORIES, form.category])].map((c) => <option key={c}>{c}</option>)}</select></label>
                                    <label className="block"><span className={label}>Date</span><input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className={field} /></label>
                                </div>
                                <label className="block"><span className={label}>Author</span><input value={form.author} onChange={(e) => set("author", e.target.value)} className={field} /></label>
                                <label className="block"><span className={label}>Service this post leads to</span><select value={form.service} onChange={(e) => set("service", e.target.value)} className={field}><option value="">None</option>{SERVICES.map((s) => <option key={s.slug} value={s.slug}>{s.short}</option>)}</select></label>
                                <label className="block"><span className={label}>“In short” points (one per line)</span><textarea rows={4} value={form.takeaways} onChange={(e) => set("takeaways", e.target.value)} className={field} /></label>
                                <label className="flex items-center gap-3 text-[15px] font-medium"><input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="h-5 w-5 accent-[#0a1f44]" />Show first on the blog</label>
                                <label className="block"><span className={label}>Web address</span><span className="mt-2 flex items-center rounded-2xl border border-navy/10 bg-white px-5 text-base"><span className="text-navy-2">/blog/</span><input aria-label="Web address" value={form.editing || form.slug} disabled={!!form.editing} placeholder={slug || "from-the-title"} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} className="min-w-0 flex-1 bg-transparent py-3.5 outline-none disabled:text-navy-2" /></span></label>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-8 space-y-12">
                            <div className="max-w-[440px]"><p className={`${label} mb-3`}>On the blog</p><div inert><PostCard post={post} /></div></div>
                            <div className="max-w-[760px]"><p className={`${label} mb-3`}>The article</p><h2 className="mb-8 text-[clamp(36px,4.4vw,72px)] font-light leading-none tracking-[-0.05em]">{post.title}</h2><Markdown blocks={blocks} /></div>
                        </div>
                    )}
                </div>
            </div>

            <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-navy/10 bg-off/95 py-4 backdrop-blur">
                <div className="wrap flex flex-wrap items-center justify-between gap-4">
                    <p className="min-h-[1.5em] max-w-[60ch] text-[15px] font-medium" role="status">{error ? <span className="text-red-700">{error}</span> : msg ? <>✓ {msg} {form.editing && <a className="underline underline-offset-4" href={`/blog/${form.editing}`}>See the post</a>}</> : `${post.minutes} min read`}</p>
                    <div className="flex gap-3">
                        <button type="button" disabled={busy} onClick={() => void save(true)} className="rounded-full px-6 py-3 text-sm font-semibold shadow-[inset_0_0_0_1.5px_currentColor] disabled:opacity-50">Save as draft</button>
                        <button type="button" disabled={busy} onClick={() => void save(false)} className="rounded-full bg-lemon px-7 py-3 text-sm font-semibold disabled:opacity-50">{busy ? "Saving…" : "Save post"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
