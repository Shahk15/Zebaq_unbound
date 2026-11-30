import { useEffect, type CSSProperties } from "react";

// Constants and hooks shared by the new-style samples (kept apart from components for fast refresh)

export const G = (n: string) => `/images/sample/${n}.webp`;
export const DISPLAY: CSSProperties = { fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.9, textTransform: "uppercase" };

/** Not for search engines: these are design samples */
export function useNoIndex() {
    useEffect(() => {
        const m = document.createElement("meta");
        m.name = "robots";
        m.content = "noindex";
        document.head.append(m);
        return () => m.remove();
    }, []);
}
