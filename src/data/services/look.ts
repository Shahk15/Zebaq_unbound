// Copy for the new-look service pages: one entry per service.
// The rest (demo, benefits, scenes, proof, FAQ, pricing) comes from pages-a / pages-b.

export type Mock = "site" | "chat" | "inbox" | "ads" | "feed" | "edit" | "flow" | "team" | "test" | "desk" | "app";
type Step = { t: string; d: string; i: string };

export type ServiceLook = {
    hero: { small: string; big: string; hot: string; mock: Mock; props: string[]; url: string };
    statement: { tag: string; pre: string; hot: string; text: string };
    icons: string[]; // one 3D object per benefit card
    diff: { pre: string; hot: string; usual: string[]; ours: string[] };
    steps: { pre: string; hot: string; items: Step[] };
    cloud: { pre: string; hot: string; text: string };
    quote: number;
    topic: string;
    closing: { pre: string; hot: string; post: string; sub: string };
};

export const LOOKS: Record<string, ServiceLook> = {
    "ai-search-visibility": {
        hero: { small: "Customers ask AI first", big: "Be the answer.", hot: "answer", mock: "chat", props: ["brain", "magnifying-glass-tilted-left", "speech-balloon", "sparkles"], url: "ask.ai" },
        statement: { tag: "AI search", pre: "Recommended, not just", hot: "ranked", text: "People no longer scroll ten blue links. They ask ChatGPT, Gemini or Google's AI, and take the first name they hear. We make your business clear, trusted and easy to quote, so that name can be yours." },
        icons: ["magnifying-glass-tilted-left", "brain", "speech-balloon", "chart-increasing"],
        diff: {
            pre: "Old SEO stops at the", hot: "click",
            usual: ["Keywords stuffed into pages", "Ranks, but never gets quoted", "Business details differ everywhere", "No idea what AI says about you", "A report full of jargon"],
            ours: ["Answer-first pages people and AI understand", "Structured data machines can read", "One consistent story across the web", "Monthly checks on what assistants say", "Plain-language reporting"],
        },
        steps: {
            pre: "From invisible to", hot: "quoted",
            items: [
                { t: "Audit", d: "What AI assistants say about you and your rivals today.", i: "magnifying-glass-tilted-left" },
                { t: "Fix the facts", d: "Name, services, hours and reviews, consistent everywhere.", i: "key" },
                { t: "Answer content", d: "Pages written to be quoted, with schema in place.", i: "memo" },
                { t: "Track and grow", d: "Monthly checks across assistants, and what we do next.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "Seen by every", hot: "assistant", text: "ChatGPT, Gemini, Perplexity, Copilot and Google, measured with the tools search teams trust." },
        quote: 2,
        topic: "your AI visibility",
        closing: { pre: "Ready to be the", hot: "answer", post: "?", sub: "A free check of what AI says about your business today." },
    },
    "lead-acquisition-system": {
        hero: { small: "Stop chasing lists", big: "Meet buyers.", hot: "buyers", mock: "inbox", props: ["handshake", "envelope", "spiral-calendar", "briefcase"], url: "inbox.zebaq" },
        statement: { tag: "Lead acquisition system", pre: "Conversations, not", hot: "cold lists", text: "We find the people who sign, write to them like a person, follow up on time and hand you the replies. You show up to calls with buyers who asked to talk." },
        icons: ["bullseye", "speech-balloon", "alarm-clock", "chart-increasing"],
        diff: {
            pre: "Spray and pray is", hot: "over",
            usual: ["Bought lists, wrong contacts", "One template sent to thousands", "No follow-up after day one", "Replies lost in an inbox", "Domain burned, reputation hit"],
            ours: ["Every contact researched by a person", "Messages written for each account", "Polite, timed follow-up", "Every reply logged in your CRM", "Sending that protects your domain"],
        },
        steps: {
            pre: "From cold list to", hot: "calendar",
            items: [
                { t: "Ideal client", d: "Who buys, who signs and why they would care.", i: "bullseye" },
                { t: "Research", d: "Accounts and decision-makers, checked by hand.", i: "magnifying-glass-tilted-left" },
                { t: "Outreach", d: "LinkedIn and email, written and followed up.", i: "envelope" },
                { t: "Meetings", d: "Interested replies booked straight into your diary.", i: "spiral-calendar" },
            ],
        },
        cloud: { pre: "Plugged into your", hot: "pipeline", text: "LinkedIn, email, your CRM and your calendar, connected so nothing slips." },
        quote: 0,
        topic: "your pipeline",
        closing: { pre: "Ready to meet your next", hot: "client", post: "?", sub: "Tell us who you want to meet. We'll show you how we'd reach them." },
    },
    "web-development": {
        hero: { small: "Websites built to look good", big: "And sell.", hot: "sell", mock: "site", props: ["laptop", "artist-palette", "shopping-cart", "gear"], url: "yourstore.com" },
        statement: { tag: "Design-first development", pre: "Digital experiences that", hot: "perform", text: "Beautiful design without performance is just art. Working code without design is just software. We do both: websites, stores and landing pages that look exceptional, load fast and turn visitors into enquiries." },
        icons: ["rocket", "shopping-cart", "shield", "magnifying-glass-tilted-left"],
        diff: {
            pre: "Built to look good. Engineered to", hot: "perform",
            usual: ["A template with a new logo", "Slow on phones", "No plan for search or AI", "Designer and developer never meet", "Gone after launch day"],
            ours: ["Designed around your goal", "Built from scratch for your brand", "Fast on every phone", "Ready for search and AI", "Design, build and launch in one team"],
        },
        steps: {
            pre: "No surprises. No scope creep.", hot: "No delays",
            items: [
                { t: "Discovery & brief", d: "Goals, audience and scope agreed before design starts.", i: "magnifying-glass-tilted-left" },
                { t: "UX & wireframes", d: "Structure, flows and wireframes for every screen.", i: "link" },
                { t: "Visual design", d: "Brand-true, high-fidelity designs you approve.", i: "artist-palette" },
                { t: "Build & launch", d: "Fast, responsive, search-ready and tested.", i: "hammer-and-wrench" },
            ],
        },
        cloud: { pre: "Industry-standard tools.", hot: "Production-ready", text: "From React and Next.js to WordPress and Shopify, payments, analytics and security. The right technology for your team." },
        quote: 1,
        topic: "your website",
        closing: { pre: "Got a project in mind? Let's", hot: "build it", post: ".", sub: "Free consultation, a clear proposal and an honest timeline." },
    },
    "performance-marketing": {
        hero: { small: "Ad spend that pays you back", big: "More leads.", hot: "leads", mock: "ads", props: ["money-bag", "bullseye", "chart-increasing", "megaphone"], url: "ads.manager" },
        statement: { tag: "Performance marketing", pre: "Every dollar,", hot: "accounted for", text: "Likes do not pay rent. We run Meta, Google and TikTok campaigns built around one number: what a customer costs you. Then we move budget towards what works, every week." },
        icons: ["bullseye", "money-bag", "chart-increasing", "eyes"],
        diff: {
            pre: "Stop boosting. Start", hot: "selling",
            usual: ["Boosted posts and hope", "Clicks reported, sales unknown", "Same ad running for months", "Budget split evenly, forever", "Monthly PDF nobody reads"],
            ours: ["Campaigns built around your offer", "Tracking from ad to sale", "Fresh creative tested every month", "Budget moved to what converts", "A live dashboard and a weekly note"],
        },
        steps: {
            pre: "Built to", hot: "scale",
            items: [
                { t: "Tracking first", d: "Pixels, events and goals set up properly.", i: "key" },
                { t: "Offer & audience", d: "Who to reach and why they should act now.", i: "bullseye" },
                { t: "Creative tests", d: "Several angles live, the winners kept.", i: "clapper-board" },
                { t: "Scale", d: "More budget behind what brings customers.", i: "rocket" },
            ],
        },
        cloud: { pre: "On every channel that", hot: "converts", text: "Meta, Google, TikTok and LinkedIn ads, measured in GA4 and tag manager." },
        quote: 2,
        topic: "your ad spend",
        closing: { pre: "Ready to make ads", hot: "pay", post: "?", sub: "Free review of your current campaigns and tracking." },
    },
    "social-media-marketing": {
        hero: { small: "From scrolling", big: "Get booked.", hot: "booked", mock: "feed", props: ["camera-with-flash", "red-heart", "megaphone", "speech-balloon"], url: "instagram" },
        statement: { tag: "Always on", pre: "Show up. Stand out.", hot: "Get booked", text: "Most brands post. Few get chosen. We build social presences that make people stop, trust what they see and send a message. Strategy, shooting, editing, captions, replies and reporting all sit with one team." },
        icons: ["spiral-calendar", "camera-with-flash", "speech-balloon", "chart-increasing"],
        diff: {
            pre: "Posting is not a", hot: "strategy",
            usual: ["Posting when someone remembers", "Stock photos and generic captions", "Comments left unanswered", "Chasing followers, not customers", "No idea what worked"],
            ours: ["A month planned and approved ahead", "Real shoots of your place and people", "Replies in your voice, quickly", "Content built to bring bookings", "Monthly report in plain language"],
        },
        steps: {
            pre: "Built for", hot: "consistency",
            items: [
                { t: "Discover", d: "Audit, competitors and audience research.", i: "magnifying-glass-tilted-left" },
                { t: "Plan", d: "Pillars, platforms and tone of voice.", i: "spiral-calendar" },
                { t: "Create", d: "Shoot, edit and design, in house.", i: "camera-with-flash" },
                { t: "Publish & improve", d: "Posts, replies, trends and a monthly report.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "Wherever they", hot: "scroll", text: "Instagram, TikTok, Facebook, YouTube, LinkedIn and more, planned and published from one calendar." },
        quote: 0,
        topic: "your social",
        closing: { pre: "Ready to own your", hot: "social", post: "?", sub: "Let's build a presence your customers can't scroll past." },
    },
    "creative-video": {
        hero: { small: "One shoot, a month of content", big: "Make it move.", hot: "move", mock: "edit", props: ["movie-camera", "clapper-board", "studio-microphone", "sparkles"], url: "edit.zebaq" },
        statement: { tag: "Creative & video", pre: "Stop the scroll in", hot: "one second", text: "Attention is won in the first second and kept by a story. We plan, shoot and edit short films, reels and ads that look like your brand and work on every platform." },
        icons: ["movie-camera", "clapper-board", "artist-palette", "loudspeaker"],
        diff: {
            pre: "Pretty is not", hot: "enough",
            usual: ["One long video nobody finishes", "Footage left on a hard drive", "Same cut for every platform", "No hook in the first second", "Weeks for one edit"],
            ours: ["Short cuts built around a hook", "One shoot, many pieces", "Sized for Reels, TikTok, YouTube and ads", "Captions, sound and motion done", "A steady monthly delivery"],
        },
        steps: {
            pre: "From idea to", hot: "on air",
            items: [
                { t: "Concept", d: "Hooks, scripts and a shot list you approve.", i: "light-bulb" },
                { t: "Shoot", d: "Crew, kit and direction on the day.", i: "movie-camera" },
                { t: "Edit", d: "Cuts, captions, colour and sound.", i: "clapper-board" },
                { t: "Deliver", d: "Every format, ready to post or run as ads.", i: "rocket" },
            ],
        },
        cloud: { pre: "Made for every", hot: "screen", text: "Edited in pro tools, delivered for Instagram, TikTok, YouTube and your ads." },
        quote: 0,
        topic: "your next shoot",
        closing: { pre: "Got a story? Let's", hot: "shoot it", post: ".", sub: "Tell us what you want people to feel. We'll plan the rest." },
    },
    "automation-ai-agents": {
        hero: { small: "Busywork, handled", big: "Work smarter.", hot: "smarter", mock: "flow", props: ["robot", "gear", "speech-balloon", "crescent-moon"], url: "agents.zebaq" },
        statement: { tag: "Automation & AI agents", pre: "Your business never", hot: "misses a message", text: "Enquiries arrive at midnight, during service and on Sundays. We build AI agents and automations that answer, book and update your systems, and hand the tricky ones to your team." },
        icons: ["robot", "speech-balloon", "gear", "hourglass-done"],
        diff: {
            pre: "Not another", hot: "chatbot",
            usual: ["A bot that only says 'Sorry?'", "Copying data between apps by hand", "Missed calls go to competitors", "Leads wait until Monday", "Tools that do not talk to each other"],
            ours: ["Agents trained on your business", "Systems that update themselves", "Every enquiry answered, any hour", "Bookings and leads logged instantly", "A clean hand-off to your team"],
        },
        steps: {
            pre: "Live in", hot: "weeks",
            items: [
                { t: "Map", d: "Where time and leads leak today.", i: "magnifying-glass-tilted-left" },
                { t: "Design", d: "Which tasks an agent takes, and which a person keeps.", i: "light-bulb" },
                { t: "Build & train", d: "Connected to your tools and your answers.", i: "robot" },
                { t: "Watch & improve", d: "Conversations reviewed, answers sharpened.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "Connected to the tools you", hot: "already use", text: "WhatsApp, Gmail, HubSpot, Slack, Zapier and more, wired together." },
        quote: 2,
        topic: "automating your business",
        closing: { pre: "Ready to stop doing it", hot: "by hand", post: "?", sub: "Show us one task you hate. We'll show you how to automate it." },
    },
    "dedicated-talent": {
        hero: { small: "Your team, without the hiring", big: "Hire ready.", hot: "ready", mock: "team", props: ["busts-in-silhouette", "briefcase", "laptop", "star"], url: "team.zebaq" },
        statement: { tag: "Dedicated talent", pre: "A full-time expert,", hot: "without the hiring", text: "Designers, developers, marketers and assistants who work as part of your team, on your tools and your hours, managed by us. Start in days, scale up or down as you need." },
        icons: ["busts-in-silhouette", "laptop", "alarm-clock", "handshake"],
        diff: {
            pre: "Hiring is slow.", hot: "This isn't",
            usual: ["Months to find one hire", "Freelancers who disappear", "Training from scratch", "Locked into a long contract", "No backup when someone is away"],
            ours: ["Matched to your needs in days", "Dedicated to your account", "Experienced in your tools", "Flexible monthly terms", "Cover and management included"],
        },
        steps: {
            pre: "Your next hire in", hot: "days",
            items: [
                { t: "Brief", d: "The role, tools, hours and goals.", i: "memo" },
                { t: "Match", d: "Shortlisted people you can meet.", i: "busts-in-silhouette" },
                { t: "Onboard", d: "Set up in your tools and channels.", i: "key" },
                { t: "Grow", d: "Monthly check-ins, scale when ready.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "Fluent in your", hot: "stack", text: "Figma, WordPress, Shopify, Meta, Google, Slack and the tools your team already works in." },
        quote: 0,
        topic: "your next hire",
        closing: { pre: "Need a hand you can", hot: "count on", post: "?", sub: "Tell us the role. We'll show you who could start." },
    },
    "conversion-optimization": {
        hero: { small: "Same traffic, more customers", big: "Convert more.", hot: "more", mock: "test", props: ["bullseye", "magnifying-glass-tilted-left", "trophy", "chart-increasing"], url: "yourstore.com" },
        statement: { tag: "Conversion optimisation", pre: "You have the traffic.", hot: "Keep more of it", text: "Buying more visitors is the expensive fix. We find where people hesitate and leave, test better pages, forms and checkouts, and keep what wins." },
        icons: ["eyes", "bullseye", "credit-card", "trophy"],
        diff: {
            pre: "Opinions don't", hot: "convert",
            usual: ["Redesigns based on taste", "More ad spend to fix low sales", "Long forms only the patient finish", "Checkout that loses trust", "Changes nobody measures"],
            ours: ["Changes based on real behaviour", "More from the visitors you have", "Short, friendly forms", "A calm, trusted checkout", "A/B tests with clear winners"],
        },
        steps: {
            pre: "Test, learn,", hot: "keep",
            items: [
                { t: "Research", d: "Analytics, heatmaps and recordings.", i: "eyes" },
                { t: "Ideas", d: "Ranked by impact and effort.", i: "light-bulb" },
                { t: "Test", d: "A/B tests on the pages that matter.", i: "bullseye" },
                { t: "Roll out", d: "Winners shipped, the next test lined up.", i: "trophy" },
            ],
        },
        cloud: { pre: "Measured with the", hot: "right tools", text: "Analytics, tag manager, heatmaps and testing, on Shopify, WordPress and custom sites." },
        quote: 1,
        topic: "your conversion rate",
        closing: { pre: "Ready to keep more", hot: "visitors", post: "?", sub: "Free review of the page that should be selling more." },
    },
    "managed-operations": {
        hero: { small: "A full front desk, around the clock", big: "Run smooth.", hot: "smooth", mock: "desk", props: ["telephone-receiver", "headphone", "crescent-moon", "envelope"], url: "desk.zebaq" },
        statement: { tag: "Managed operations", pre: "Answered in", hot: "your voice", text: "Guests and customers message on WhatsApp, Instagram, email and phone, at all hours. Our trained team replies in your voice, books, follows up and keeps your systems tidy." },
        icons: ["headphone", "speech-balloon", "crescent-moon", "memo"],
        diff: {
            pre: "No more", hot: "missed messages",
            usual: ["Messages answered when someone is free", "Night enquiries wait until morning", "Each channel checked separately", "Owners stuck doing admin", "No record of what was said"],
            ours: ["Replies within your agreed times", "Cover through the night and weekends", "One desk for every channel", "Admin and bookings handled", "Every conversation logged"],
        },
        steps: {
            pre: "Up and running in", hot: "days",
            items: [
                { t: "Playbook", d: "Your tone, answers and escalation rules.", i: "memo" },
                { t: "Set up", d: "Access to your inboxes and booking tools.", i: "key" },
                { t: "Go live", d: "Shifts covering the hours you choose.", i: "headphone" },
                { t: "Review", d: "Weekly notes on volumes and questions.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "On every channel they", hot: "message", text: "WhatsApp, Instagram, Gmail, phone, your booking system and help desk." },
        quote: 0,
        topic: "your front desk",
        closing: { pre: "Ready for a desk that never", hot: "sleeps", post: "?", sub: "Tell us your hours and channels. We'll show you the cover." },
    },
    "micro-saas-development": {
        hero: { small: "Software made for your industry", big: "Subscribe & grow.", hot: "grow", mock: "app", props: ["laptop", "gear", "credit-card", "rocket"], url: "app.zebaq" },
        statement: { tag: "Micro-SaaS development", pre: "Built once.", hot: "Shared by many", text: "Most businesses in an industry need the same tools. Instead of paying for a custom build alone, you subscribe to software ZEBAQ builds, owns and keeps improving for your trade. Set up for you, updated for you, on a simple monthly plan." },
        icons: ["bullseye", "credit-card", "rocket", "gear"],
        diff: {
            pre: "Custom builds are slow.", hot: "This isn't",
            usual: ["A large upfront project fee", "Months before you can use it", "Updates billed as new work", "Generic tools bent to fit your trade", "Stuck if the developer moves on"],
            ours: ["A simple monthly plan", "Ready to use, set up for you", "Updates and security included", "Made for how your industry works", "A product team that stays with it"],
        },
        steps: {
            pre: "Up and running in", hot: "days",
            items: [
                { t: "Choose", d: "The product for your industry and a plan.", i: "bullseye" },
                { t: "Set up", d: "Your branding, services and team accounts.", i: "gear" },
                { t: "Go live", d: "Training and a first week of support.", i: "rocket" },
                { t: "Keep improving", d: "New features arrive as the product grows.", i: "chart-increasing" },
            ],
        },
        cloud: { pre: "Built on a", hot: "modern stack", text: "React, Next.js, Node and PostgreSQL, hosted on secure cloud, with payments, calendars and WhatsApp connected." },
        quote: 1,
        topic: "software for your industry",
        closing: { pre: "Want software made for your", hot: "industry", post: "?", sub: "Tell us your trade. We'll show you what is ready and what is coming." },
    },
};