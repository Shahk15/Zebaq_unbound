import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { VIDEOS } from "../../data/shared/videos";
import type { VideoItem } from "../../data/shared/videos";

const youtubeId = (value: string) => {
  const match = value.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(value) ? value : "";
};

function VideoCard({
  video,
  index,
  isDuplicate,
  onOpen,
}: {
  video: VideoItem;
  index: number;
  isDuplicate?: boolean;
  onOpen: () => void;
}) {
  const id = youtubeId(video.youtube ?? "");
  const poster = video.poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  return (
    <article
      data-video-id={video.youtube}
      data-carousel-copy={isDuplicate || undefined}
      aria-hidden={isDuplicate || undefined}
      className="w-[78vw] max-w-[300px] shrink-0 md:w-[240px]"
    >
      <button
        type="button"
        onClick={() => id && onOpen()}
        aria-label={`Play testimonial video ${index + 1}`}
        tabIndex={isDuplicate ? -1 : undefined}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-navy text-left transition-transform duration-500 hover:-translate-y-1"
      >
        <img
          src={poster}
          alt=""
          draggable={false}
          loading={index === 0 ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-ink/10 transition-colors duration-300 group-hover:bg-ink/20" />
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lemon text-navy shadow-[0_10px_24px_rgba(0,0,0,.28)] transition-transform duration-300 group-hover:scale-110">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
      </button>
    </article>
  );
}

export default function Videos() {
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [paused, setPaused] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-video-id]");
    const amount = card
      ? card.getBoundingClientRect().width + 24
      : scroller.clientWidth * 0.8;
    scroller.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || playing) return;

    let frame = 0;
    let lastTimestamp = 0;
    let cardStep = 0;
    let cycleWidth = 0;
    const measureCarousel = () => {
      const scroller = scrollerRef.current;
      const card = scroller?.querySelector<HTMLElement>("[data-video-id]");
      if (!scroller || !card) return;
      const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap) || 0;
      cardStep = card.getBoundingClientRect().width + gap;
      cycleWidth = cardStep * VIDEOS.length;
    };
    measureCarousel();
    window.addEventListener("resize", measureCarousel);

    const advance = (timestamp: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) {
        frame = window.requestAnimationFrame(advance);
        return;
      }

      if (lastTimestamp) {
        scroller.scrollLeft += (cardStep / 3500) * Math.min(timestamp - lastTimestamp, 50);
        if (cycleWidth > 0 && scroller.scrollLeft >= cycleWidth) {
          scroller.scrollLeft -= cycleWidth;
        }
      }

      lastTimestamp = timestamp;
      frame = window.requestAnimationFrame(advance);
    };

    frame = window.requestAnimationFrame(advance);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measureCarousel);
    };
  }, [paused, playing]);

  return (
    <section data-dark data-index="10" data-label="Video Testimonials" className="grain relative overflow-hidden bg-ink text-off">
      <div className="section">
        <div className="wrap">
          <div
            ref={scrollerRef}
            role="region"
            aria-label="Video testimonials"
            tabIndex={0}
            className="flex max-w-full gap-4 overflow-x-auto pb-2 md:mx-auto md:max-w-[768px] md:gap-6"
            style={{ scrollbarWidth: "none" }}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") scrollCarousel(-1);
              if (event.key === "ArrowRight") scrollCarousel(1);
            }}
          >
            {[...VIDEOS, ...VIDEOS].map((video, index) => (
              <VideoCard
                key={`${video.youtube}-${index}`}
                video={video}
                index={index % VIDEOS.length}
                isDuplicate={index >= VIDEOS.length}
                onOpen={() => setPlaying(video)}
              />
            ))}
          </div>
        </div>
      </div>
      {playing && <Lightbox video={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
}

function Lightbox({
  video,
  onClose,
}: {
  video: VideoItem;
  onClose: () => void;
}) {
  const id = youtubeId(video.youtube ?? "");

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
      aria-label="Video testimonial"
      onClick={onClose}
    >
      <div className="aspect-[9/16] max-h-[calc(100vh-2rem)] w-full max-w-[420px]" onClick={(event) => event.stopPropagation()}>
        <iframe
          key={id}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_load_policy=1`}
          title="Video testimonial"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full rounded-[20px] bg-navy"
        />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-lemon text-navy"
        aria-label="Close video"
      >
        X
      </button>
    </div>,
    document.body,
  );
}
