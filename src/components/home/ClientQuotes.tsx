import { useEffect, useState } from "react";
import { CLIENT_QUOTES } from "../../data/home/client-quotes";
import { Arrow, Split, Verify } from "../common/ui";

export default function ClientQuotes() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = CLIENT_QUOTES.length;
  const quote = CLIENT_QUOTES[index];

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), 7000);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  return (
    <section
      data-index="09"
      data-label="What Our Clients Say"
      className="on-light section bg-glacier"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>Client stories</p>
            <h2 className="t-heading mt-8"><Split text="What our clients say" dot /></h2>
          </div>
          <div className="flex items-center gap-4" data-reveal>
            <span className="tabular-nums text-navy-2" aria-live="polite">
              0{index + 1} / 0{count}
            </span>
            <button
              type="button"
              onClick={() => setIndex((current) => (current - 1 + count) % count)}
              aria-label="Previous client testimonial"
              className="grid h-14 w-14 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgba(10,31,68,.25)] transition-colors duration-300 hover:bg-navy hover:text-off"
            >
              <span className="block rotate-[-135deg]"><Arrow /></span>
            </button>
            <button
              type="button"
              onClick={() => setIndex((current) => (current + 1) % count)}
              aria-label="Next client testimonial"
              className="grid h-14 w-14 place-items-center rounded-full bg-navy text-off transition-colors duration-300 hover:bg-lemon hover:text-navy"
            >
              <span className="block rotate-45"><Arrow /></span>
            </button>
          </div>
        </div>

        <figure
          className="relative mt-16 overflow-hidden rounded-[32px] bg-off p-8 md:p-16"
          data-zoom
          aria-label="Client testimonial"
        >
          <span
            className="pointer-events-none absolute -right-6 -top-16 select-none text-[340px] leading-none text-glacier-2"
            style={{ fontFamily: "var(--font-display)" }}
            aria-hidden="true"
          >
            ”
          </span>
          <div
            className="relative flex gap-1 text-lemon-deep"
            aria-label={`${quote.rating ?? 5} out of 5 stars`}
          >
            {"★".repeat(quote.rating ?? 5)}{"☆".repeat(5 - (quote.rating ?? 5))}
          </div>
          <p className="relative mt-6 max-w-3xl text-lg leading-relaxed text-navy-2">
            {quote.summary}
          </p>
          <blockquote
            key={index}
            className="relative mt-5 max-w-[28ch] animate-[fadein_.6s_ease] text-[clamp(28px,3.7vw,60px)] font-medium leading-[1.08] tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            “{quote.quote}”
          </blockquote>
          <figcaption className="relative mt-12 flex flex-wrap items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-lg font-semibold text-off">
              {quote.name[0]}
            </span>
            <span>
              <span className="block text-lg font-semibold">
                {quote.name}<Verify on={quote.verify} />
              </span>
              <span className="block text-sm text-navy-2">
                {[quote.company, quote.service].filter(Boolean).join(" · ")}
              </span>
            </span>
          </figcaption>
          <div className="relative mt-10 flex gap-2" aria-label="Choose a client testimonial">
            {CLIENT_QUOTES.map((item, dotIndex) => (
              <button
                type="button"
                key={item.name}
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show testimonial ${dotIndex + 1}`}
                aria-current={dotIndex === index ? "true" : undefined}
                className="h-1 flex-1 overflow-hidden rounded-full bg-navy/10"
              >
                <span
                  className="block h-full origin-left bg-navy"
                  style={{
                    transform: dotIndex < index ? "scaleX(1)" : "scaleX(0)",
                    animation: dotIndex === index && !paused ? "grow 7s linear forwards" : undefined,
                  }}
                />
              </button>
            ))}
          </div>
        </figure>
      </div>
      <style>{`@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}
