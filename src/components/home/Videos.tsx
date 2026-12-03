import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { VIDEOS } from "../../data/shared/videos";
import type { VideoItem } from "../../data/shared/videos";
import { Split } from "../common/ui";

const youtubeId = (value: string) => {
  const match = value.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(value) ? value : "";
};

function VideoCard({
  video,
  index,
  isKeyboardFocusable,
  onOpen,
}: {
  video: VideoItem;
  index: number;
  isKeyboardFocusable: boolean;
  onOpen: (captions: boolean) => void;
}) {
  const id = youtubeId(video.youtube ?? "");
  const title = [video.name, video.company].filter(Boolean).join(", ");
  const poster = video.poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  return (
    <article
      data-video-id={video.youtube}
      className="w-[78vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none"
    >
      <button
        type="button"
        onClick={() => id && onOpen(false)}
        aria-label={`Play video: ${title}`}
        tabIndex={isKeyboardFocusable ? 0 : -1}
        className="group relative block aspect-video w-full overflow-hidden rounded-[24px] bg-navy text-left"
      >
        <img
          src={poster}
          alt=""
          draggable={false}
          loading={index === 0 ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
        <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lemon text-navy transition-transform group-hover:scale-110">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
      </button>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="t-h4 text-off">{title}</h3>
          <p className="t-body mt-1 text-glacier-3">Client video testimonial</p>
        </div>
        <button
          type="button"
          onClick={() => id && onOpen(true)}
          tabIndex={isKeyboardFocusable ? 0 : -1}
          className="shrink-0 rounded-full border border-glacier-3/40 px-3 py-2 text-xs font-medium text-off transition-colors hover:border-lemon hover:text-lemon"
          aria-label={`Play ${title} with captions`}
        >
          CC · Play
        </button>
      </div>
    </article>
  );
}

export default function Videos() {
  const [playing, setPlaying] = useState<{ video: VideoItem; captions: boolean } | null>(null);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );
  const [visibleVideos, setVisibleVideos] = useState<Set<string>>(
    () =>
      new Set(
        (typeof IntersectionObserver === "undefined" ? VIDEOS : VIDEOS.slice(0, 1)).map(
          (video) => video.youtube ?? "",
        ),
      ),
  );
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const updateBreakpoint = () => setIsDesktop(desktopQuery.matches);
    desktopQuery.addEventListener("change", updateBreakpoint);

    if (typeof IntersectionObserver === "undefined") {
      return () => desktopQuery.removeEventListener("change", updateBreakpoint);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleVideos((current) => {
          const next = new Set(current);
          for (const entry of entries) {
            const videoId = entry.target.getAttribute("data-video-id");
            if (!videoId) continue;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) next.add(videoId);
            else next.delete(videoId);
          }
          return next;
        });
      },
      { root: scroller, threshold: [0, 0.5] },
    );

    scroller.querySelectorAll("[data-video-id]").forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      desktopQuery.removeEventListener("change", updateBreakpoint);
    };
  }, []);

  return (
    <section data-dark data-index="10" data-label="Video Testimonials" className="grain relative bg-ink text-off">
      <div className="section">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-glacier-3" data-reveal>Video testimonials</p>
              <h2 className="t-heading mt-8"><Split text="Hear it from them" dot /></h2>
            </div>
            <p className="t-body max-w-sm text-glacier-3" data-reveal>
              Tap a video to play. Choose CC to turn captions on when available.
            </p>
          </div>
          <div
            className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-10 md:overflow-visible md:pb-0"
            role="region"
            aria-label="Video testimonials. Use arrow keys or swipe horizontally on mobile."
            ref={scrollerRef}
            tabIndex={isDesktop ? -1 : 0}
            onKeyDown={(event) => {
              if (isDesktop || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

              const scroller = event.currentTarget;
              const cards = Array.from(scroller.querySelectorAll<HTMLElement>("[data-video-id]"));
              const focusedCard =
                event.target instanceof HTMLElement
                  ? event.target.closest<HTMLElement>("[data-video-id]")
                  : null;
              const currentIndex = focusedCard
                ? cards.indexOf(focusedCard)
                : cards.reduce((nearest, card, index) => {
                    const left =
                      card.getBoundingClientRect().left -
                      scroller.getBoundingClientRect().left +
                      scroller.scrollLeft;
                    const nearestLeft =
                      cards[nearest].getBoundingClientRect().left -
                      scroller.getBoundingClientRect().left +
                      scroller.scrollLeft;
                    return Math.abs(left - scroller.scrollLeft) < Math.abs(nearestLeft - scroller.scrollLeft)
                      ? index
                      : nearest;
                  }, 0);
              const targetIndex = currentIndex + (event.key === "ArrowRight" ? 1 : -1);
              const targetCard = cards[targetIndex];
              if (!targetCard) return;

              event.preventDefault();
              const targetLeft =
                targetCard.getBoundingClientRect().left -
                scroller.getBoundingClientRect().left +
                scroller.scrollLeft;
              scroller.scrollTo({ left: targetLeft, behavior: "auto" });
              targetCard.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
            }}
          >
            {VIDEOS.map((video, index) => (
              <VideoCard
                key={video.youtube}
                video={video}
                index={index}
                isKeyboardFocusable={isDesktop || visibleVideos.has(video.youtube ?? "")}
                onOpen={(captions) => setPlaying({ video, captions })}
              />
            ))}
          </div>
        </div>
      </div>
      {playing && (
        <Lightbox
          video={playing.video}
          captions={playing.captions}
          onClose={() => setPlaying(null)}
        />
      )}
    </section>
  );
}

function Lightbox({
  video,
  captions,
  onClose,
}: {
  video: VideoItem;
  captions: boolean;
  onClose: () => void;
}) {
  const id = youtubeId(video.youtube ?? "");
  const title = [video.name, video.company].filter(Boolean).join(", ");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[110] grid place-items-center bg-ink/90 p-4 backdrop-blur"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} video testimonial`}
      onClick={onClose}
    >
      <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_load_policy=${captions ? 1 : 0}`}
          title={`${title} video testimonial`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="aspect-video w-full rounded-[24px]"
        />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-lemon text-navy"
        aria-label="Close video"
      >
        ✕
      </button>
    </div>,
    document.body,
  );
}
