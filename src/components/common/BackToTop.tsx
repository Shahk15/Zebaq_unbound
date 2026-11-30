import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 500);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-20 right-6 z-[65] grid h-12 w-12 place-items-center rounded-full border border-navy/10 bg-off text-navy shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-lemon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:bottom-12 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp size={19} aria-hidden="true" />
    </a>
  );
}
