import { useEffect } from "react";

// Page title, description and (optionally) structured data for the current route.
// Everything is put back when the visitor leaves the page.
export function usePageMeta(title: string, description: string, jsonLd?: object) {
    const ld = jsonLd ? JSON.stringify(jsonLd) : "";
    useEffect(() => {
        const prevTitle = document.title;
        const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        const prevDesc = tag?.content ?? "";
        document.title = title;
        if (tag) tag.content = description;
        let script: HTMLScriptElement | null = null;
        if (ld) {
            script = document.createElement("script");
            script.type = "application/ld+json";
            script.textContent = ld;
            document.head.append(script);
        }
        return () => {
            document.title = prevTitle;
            if (tag) tag.content = prevDesc;
            script?.remove();
        };
    }, [title, description, ld]);
}
