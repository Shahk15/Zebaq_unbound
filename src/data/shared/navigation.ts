import { SERVICES } from "./services";
import { SITE } from "../home/site";

export type IconName =
    | "home"
    | "grid"
    | "company"
    | "team"
    | "careers"
    | "blog"
    | "case"
    | "search"
    | "send"
    | "code"
    | "trend"
    | "share"
    | "video"
    | "bot"
    | "funnel"
    | "headset";

export type NavKey = "home" | "services" | "work" | "about" | "resources";

export type NavChild = {
    label: string;
    description: string;
    href: string;
    icon: IconName;
};

export type NavItem = {
    key: NavKey;
    label: string;
    href: string;
    icon: IconName;
    // "link" = plain link, "services" = children come from SERVICES, "links" = children listed below
    kind: "link" | "services" | "links";
    children?: NavChild[];
};

// Every item is a real page link. Dropdowns open on hover, a click opens the page.
export const NAV: NavItem[] = [
    { key: "home", label: "Home", href: "/", icon: "home", kind: "link" },
    { key: "services", label: "Services", href: "/services", icon: "grid", kind: "services" },
    { key: "work", label: "Work", href: "/work", icon: "case", kind: "link" },
    {
        key: "about",
        label: "About",
        href: "/about",
        icon: "company",
        kind: "links",
        children: [
            { label: "Company", description: "Learn more about who we are.", href: "/about", icon: "company" },
            { label: "Our Team", description: "Meet the people behind Zebaq.", href: "/team", icon: "team" },
            { label: "Careers", description: "Join us and grow with us.", href: "/careers", icon: "careers" },
        ],
    },
    {
        key: "resources",
        label: "Resources",
        href: "/blog",
        icon: "blog",
        kind: "links",
        children: [
            { label: "Blogs", description: "Ideas and playbooks on growth, AI and web.", href: "/blog", icon: "blog" },
            { label: "Case Studies", description: "Find a business like yours, and what we built.", href: "/case-studies", icon: "case" },
        ],
    },
];

export const NAV_CTA = "Book a Strategy Call";

export const CONTACT_EMAIL = SITE.email;

export const WHATSAPP_CONTACTS = [
    { label: "North America WhatsApp", phone: "+1 (647) 493-8552", href: "https://wa.me/16474938552" },
    { label: "India WhatsApp", phone: "+91 70089 40803", href: "https://wa.me/917008940803" },
] as const;

export const SOCIALS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/zebaq" },
    { label: "Instagram", href: "https://www.instagram.com/zebaqweb/" },
    { label: "Facebook", href: "https://www.facebook.com/ZebaqWeb" },
    { label: "YouTube", href: "https://www.youtube.com/@zebaqweb5281" },
];

// One icon per service (matched by slug)
const SERVICE_ICONS: Record<string, IconName> = {
    "ai-search-visibility": "search",
    "lead-acquisition-system": "send",
    "web-development": "code",
    "performance-marketing": "trend",
    "social-media-marketing": "share",
    "creative-video": "video",
    "automation-ai-agents": "bot",
    "dedicated-talent": "team",
    "conversion-optimization": "funnel",
    "managed-operations": "headset",
    "micro-saas-development": "code",
};

export type ServiceLink = {
    slug: string;
    label: string;
    description: string;
    href: string;
    icon: IconName;
};

// Every service opens its own page
export const SERVICE_LINKS: ServiceLink[] = SERVICES.map((s) => ({
    slug: s.slug,
    label: s.short,
    description: s.outcome,
    href: `/services/${s.slug}`,
    icon: SERVICE_ICONS[s.slug] ?? "grid",
}));