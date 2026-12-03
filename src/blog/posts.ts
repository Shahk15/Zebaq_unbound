import { parsePost, type Post } from "./markdown";

// Every .md file in src/content/blog is a post. The file name is its address: my-post.md → /blog/my-post
const FILES = import.meta.glob("../content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const ALL_POSTS: Post[] = Object.entries(FILES)
    .map(([path, raw]) => parsePost(path.split("/").pop()!.replace(/\.md$/, ""), raw))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

/** What visitors see. Drafts show only while working on the site. */
export const POSTS = ALL_POSTS.filter((p) => !p.draft || import.meta.env.DEV);

export const USED_CATEGORIES = [...new Set(POSTS.map((p) => p.category))];
