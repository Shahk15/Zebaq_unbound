import { SITE } from "./src/data/home/site.ts";
import { SERVICES } from "./src/data/shared/services.ts";
import { WORK_ITEMS } from "./src/data/work/index.ts";
import { CASE_INFO } from "./src/data/case-studies.ts";

// Every page of the site, so the build can write a real HTML file for each address.
// That makes direct links work on any host, and gives search engines a title and text per page.
// Add a line here when you add a page (blog posts are added on their own).
export type StaticPage = { path: string; title: string; description: string; image?: string; body?: string[] };

const p = (path: string, title: string, description: string, extra: Partial<StaticPage> = {}): StaticPage => ({ path, title: `${title} | ${SITE.name}`, description, ...extra });

export const STATIC_PAGES: StaticPage[] = [
    p("/services", "Services", "Eleven services, one growth system: AI search, lead acquisition, web, ads, social, video, automation, talent, conversion, operations and micro-SaaS."),
    ...SERVICES.map((s) => p(`/services/${s.slug}`, s.name, s.outcome, { body: s.bullets })),
    p("/work", "Our Work", "Real projects from ZEBAQ: websites and stores for restaurants, retailers, clinics and service businesses."),
    p("/case-studies", "Case Studies", "See how ZEBAQ helps businesses like yours get found, chosen and booked online."),
    ...WORK_ITEMS.map((w) => {
        const c = CASE_INFO[w.slug];
        return p(`/case-studies/${w.slug}`, `${w.title} case study`, c ? `${c.headline}. ${c.need}` : w.title, { image: w.image, body: c ? [c.sector, ...c.built] : undefined });
    }),
    p("/about", "About", "One accountable team for strategy, technology and growth, built in Bhubaneswar for businesses around the world."),
    p("/team", "Our Team", "Meet the strategists, builders and growth specialists behind ZEBAQ."),
    p("/careers", "Careers", "Join a curious team building useful work for companies around the world. See open roles at ZEBAQ."),
    p("/career", "Careers", "Join a curious team building useful work for companies around the world. See open roles at ZEBAQ."),
    p("/insights", "Digital Marketing & AI Search Insights", "Read practical guides on SEO and AI search, B2B outreach, social media management and AI automation."),
    p("/white-label", "White-Label Digital Marketing Services for Agencies", "White-label digital marketing delivery for agencies: SEO, outreach, social, web and automation, delivered under your brand."),
    p("/privacy-policy", "Privacy Policy", "How ZEBAQ collects, uses and protects your information."),
    p("/terms-and-conditions", "Terms & Conditions", "The terms that apply when you use ZEBAQ's website and services."),
    p("/refund-policy", "Refund Policy", "When and how refunds apply to ZEBAQ services."),
];
