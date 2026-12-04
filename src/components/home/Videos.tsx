import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { VIDEOS } from "../../data/shared/videos";
import type { VideoItem } from "../../data/shared/videos";

type YouTubePlayer = {
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
  getPlayerState: () => number;
};
type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      playerVars: Record<string, number>;
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number }) => void;
        onError: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: { ENDED: number; PLAYING: number; PAUSED: number };
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise<YouTubeApi>((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("YouTube player API did not initialize."));
    };

    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    ) ?? document.createElement("script");
    if (!script.src) {
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("Unable to load YouTube player API."));
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    youtubeApiPromise = null;
    throw error;
  });

  return youtubeApiPromise;
}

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
      className="w-[78vw] max-w-[300px] shrink-0 md:w-[240px] lg:max-w-none lg:w-[calc((100%_-_96px)/5)]"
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
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const scrollerRef = useRef<HTMLDivElement>(null);
  const loopResetTimerRef = useRef<number | null>(null);
  const setVideoPlaybackActive = useCallback((active: boolean) => setPaused(active), []);
  const closeVideo = useCallback(() => {
    setPlaying(null);
    setPaused(false);
  }, []);

  const getCardStep = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    const card = scroller.querySelector<HTMLElement>("[data-video-id]");
    const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap) || 0;
    return card ? card.getBoundingClientRect().width + gap : 0;
  };

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(motionQuery.matches);
    motionQuery.addEventListener("change", updateMotionPreference);
    return () => motionQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const alignToOriginalVideos = () => {
      const step = getCardStep();
      if (step) scroller.scrollLeft = step * VIDEOS.length;
    };
    alignToOriginalVideos();
    window.addEventListener("resize", alignToOriginalVideos);
    return () => window.removeEventListener("resize", alignToOriginalVideos);
  }, []);

  useEffect(() => {
    if (paused || hovered || reducedMotion) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

    let frame = 0;
    let previousTime = 0;
    const pixelsPerSecond = 32;
    const animate = (time: number) => {
      if (!previousTime) previousTime = time;
      const elapsed = Math.min(time - previousTime, 64);
      previousTime = time;

      const cycleWidth = getCardStep() * VIDEOS.length;
      if (cycleWidth) {
        let nextScrollLeft = scroller.scrollLeft + (pixelsPerSecond * elapsed) / 1000;
        if (nextScrollLeft < cycleWidth) nextScrollLeft += cycleWidth;
        else if (nextScrollLeft >= cycleWidth * 2) nextScrollLeft -= cycleWidth;
        scroller.scrollLeft = nextScrollLeft;
      }

      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [paused, hovered, reducedMotion]);

  useEffect(() => () => {
    if (loopResetTimerRef.current !== null) window.clearTimeout(loopResetTimerRef.current);
  }, []);

  return (
    <section
      data-dark
      data-index="10"
      data-label="Video Testimonials"
      className="grain relative overflow-hidden bg-ink text-off"
      onPointerEnter={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="section">
        <div
          ref={scrollerRef}
          role="region"
          aria-label="Six video testimonials"
          tabIndex={0}
          className="flex w-full max-w-full gap-4 overflow-x-auto pb-2 md:gap-6"
          style={{ scrollbarWidth: "none" }}
          onScroll={(event) => {
            const scroller = event.currentTarget;
            if (loopResetTimerRef.current !== null) window.clearTimeout(loopResetTimerRef.current);
            loopResetTimerRef.current = window.setTimeout(() => {
              const cycleWidth = getCardStep() * VIDEOS.length;
              if (!cycleWidth || scrollerRef.current !== scroller) return;
              if (scroller.scrollLeft < cycleWidth) scroller.scrollLeft += cycleWidth;
              else if (scroller.scrollLeft >= cycleWidth * 2) scroller.scrollLeft -= cycleWidth;
            }, 140);
          }}
        >
          {[...VIDEOS, ...VIDEOS, ...VIDEOS].map((video, index) => (
            <VideoCard
              key={`${video.youtube}-${index}`}
              video={video}
              index={index % VIDEOS.length}
              isDuplicate={index < VIDEOS.length || index >= VIDEOS.length * 2}
              onOpen={() => {
                setPlaying(video);
                setPaused(true);
              }}
            />
          ))}
        </div>
      </div>
      {playing && (
        <Lightbox
          video={playing}
          onPlaybackActive={setVideoPlaybackActive}
          onClose={closeVideo}
        />
      )}
    </section>
  );
}

function Lightbox({
  video,
  onPlaybackActive,
  onClose,
}: {
  video: VideoItem;
  onPlaybackActive: (active: boolean) => void;
  onClose: () => void;
}) {
  const id = youtubeId(video.youtube ?? "");
  const playerContainerRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    let player: YouTubePlayer | undefined;
    let cancelled = false;

    loadYouTubeApi()
      .then((youtube) => {
        if (cancelled || !playerContainerRef.current) return;
        player = new youtube.Player(playerContainerRef.current, {
          host: "https://www.youtube-nocookie.com",
          videoId: id,
          playerVars: {
            autoplay: 1,
            controls: 1,
            playsinline: 1,
            rel: 0,
            cc_load_policy: 1,
          },
          events: {
            onReady: ({ target }) => {
              const iframe = target.getIframe();
              iframe.title = "Video testimonial";
              iframe.style.width = "100%";
              iframe.style.height = "100%";
              iframe.style.display = "block";
              onPlaybackActive(
                target.getPlayerState() !== youtube.PlayerState.PAUSED &&
                  target.getPlayerState() !== youtube.PlayerState.ENDED,
              );
            },
            onStateChange: ({ data }) => {
              onPlaybackActive(data !== youtube.PlayerState.PAUSED && data !== youtube.PlayerState.ENDED);
            },
            onError: (event) => {
              console.error(`YouTube player error (${event.data}) for testimonial video.`);
              onPlaybackActive(false);
            },
          },
        });
      })
      .catch((error: unknown) => {
        console.error("Unable to initialize the testimonial video player.", error);
        onPlaybackActive(false);
      });

    return () => {
      cancelled = true;
      player?.destroy();
    };
  }, [id, onPlaybackActive]);

  return createPortal(
    <div
      className="fixed inset-0 z-[110] grid place-items-center bg-ink/90 p-4 backdrop-blur"
      role="dialog"
      aria-modal="true"
      aria-label="Video testimonial"
      onClick={onClose}
    >
      <div className="relative aspect-[9/16] max-h-[calc(100vh-2rem)] w-full max-w-[420px]" onClick={(event) => event.stopPropagation()}>
        <div ref={playerContainerRef} className="absolute inset-0 overflow-hidden rounded-[20px] bg-navy" />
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
