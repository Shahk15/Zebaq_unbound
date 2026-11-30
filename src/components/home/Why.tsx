
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Split } from "../common/ui";
import { WHY_ITEMS, WHY_SIDES } from "../../data/home/why";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Both images need a transparent background (PNG or WebP)
const CRACKED = "/images/why/cracked.png";
const PERFECT = "/images/why/perfect.png";

// Scroll lengths on desktop, in viewport heights
const CHOREO_VH = 240;
const COVER_VH = 100;
const STEP = 0.9;

export default function Why({ copyReady }: { copyReady: boolean }) {
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!copyReady) return;

      const section = root.current;
      const pinEl = pinRef.current;

      if (!section || !pinEl) return;

      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          pinned: "(min-width: 821px) and (min-height: 560px)",
          stepped: "(max-width: 820px) and (min-height: 560px)",
        },
        (ctx) => {
          const { motion, pinned, stepped } = ctx.conditions as {
            motion: boolean;
            pinned: boolean;
            stepped: boolean;
          };

          if (!motion) return;

          const items = q(".why-item") as HTMLElement[];
          const lines = q(".why-line");

          // Starting states
          gsap.set(items, { y: 140, opacity: 0 });
          gsap.set(lines, { scaleX: 0 });

          if (!pinned) {
            gsap.fromTo(
              q(".why-statue-l"),
              { xPercent: -45, opacity: 0 },
              {
                xPercent: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: pinEl,
                  start: "top 80%",
                  once: true,
                },
              }
            );

            gsap.fromTo(
              q(".why-statue-r"),
              { xPercent: 45, opacity: 0 },
              {
                xPercent: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: pinEl,
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          if (stepped) {
            const center = q(".why-center")[0] as HTMLElement;
            const spacer = spacerRef.current;
            const stepCount = items.length - 1;
            let snappedStep = 0;
            let snapDirection = 0;
            let snapLocked = false;
            let snapLockTimer = 0;

            const extendSnapLock = () => {
              if (!snapLocked) return;

              window.clearTimeout(snapLockTimer);
              snapLockTimer = window.setTimeout(() => {
                snapLocked = false;
              }, 500);
            };

            window.addEventListener("wheel", extendSnapLock, { passive: true });
            window.addEventListener("scroll", extendSnapLock, { passive: true });
            window.addEventListener("touchmove", extendSnapLock, { passive: true });
            window.addEventListener("keydown", extendSnapLock);

            if (spacer) {
              spacer.style.height = `${Math.max(stepCount - 1, 0) * 100}svh`;
            }

            gsap.set(items, { y: 24, opacity: 0 });
            gsap.set(items[0], { y: 0, opacity: 1 });

            const stepTl = gsap.timeline({
              scrollTrigger: {
                trigger: center,
                start: "top top",
                end: () => `+=${Math.round(window.innerHeight * stepCount)}`,
                pin: center,
                pinSpacing: false,
                scrub: 0.6,
                snap: {
                  snapTo: (_value, self) => {
                    const direction = self?.direction || 1;

                    if (!snapLocked || direction !== snapDirection) {
                      snappedStep = gsap.utils.clamp(
                        0,
                        stepCount,
                        snappedStep + direction
                      );
                      snapDirection = direction;
                      snapLocked = true;
                    }

                    extendSnapLock();
                    return snappedStep / stepCount;
                  },
                  duration: 0.3,
                  delay: 0.05,
                  ease: "power1.inOut",
                  onComplete: (self) => {
                    snappedStep = Math.round(self.progress * stepCount);
                  },
                },
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            stepTl.to(lines[0], { scaleX: 1, duration: 0.2 }, 0);
            items.forEach((item, i) => {
              if (i === 0) return;

              const stepAt = i - 0.2;
              stepTl
                .to(items[i - 1], { y: -24, opacity: 0, duration: 0.2 }, stepAt)
                .fromTo(item, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2 }, stepAt)
                .to(lines[i], { scaleX: 1, duration: 0.2 }, stepAt);
            });

            return () => {
              window.removeEventListener("wheel", extendSnapLock);
              window.removeEventListener("scroll", extendSnapLock);
              window.removeEventListener("touchmove", extendSnapLock);
              window.removeEventListener("keydown", extendSnapLock);
              window.clearTimeout(snapLockTimer);
              if (spacer) spacer.style.height = "";
            };
          }

          /* ---------- Small screens: no pin, everything plays once ---------- */
          if (!pinned) {

            gsap.to(items, {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: {
                trigger: q(".why-list")[0],
                start: "top 85%",
                once: true,
              },
            });

            gsap.to(lines, {
              scaleX: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: q(".why-list")[0],
                start: "top 85%",
                once: true,
              },
            });

            return;
          }

          // Empty space below the pinned part
          const spacer = spacerRef.current;

          if (spacer) {
            spacer.style.height = `${CHOREO_VH}svh`;
          }

          /* ---------- Desktop 1: statues arrive ---------- */

          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                end: "top top",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              q(".why-statue-l"),
              {
                xPercent: -80,
                rotate: -6,
                scale: 0.92,
                opacity: 0,
                transformOrigin: "0% 100%",
              },
              {
                xPercent: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
                ease: "power3.out",
              },
              0
            )
            .fromTo(
              q(".why-statue-r"),
              {
                xPercent: 80,
                rotate: 6,
                scale: 0.92,
                opacity: 0,
                transformOrigin: "100% 100%",
              },
              {
                xPercent: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
                ease: "power3.out",
              },
              0
            );

          /* ---------- Desktop 2: pinned reasons ---------- */

          const choreoLen = (items.length - 1) * STEP + 1 + 0.6;
          const coverLen = choreoLen * (COVER_VH / CHOREO_VH);

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: () =>
                `+=${Math.round(
                  window.innerHeight * ((CHOREO_VH + COVER_VH) / 100)
                )}`,
              pin: true,
              pinSpacing: false,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Reasons rise one by one
          items.forEach((item, i) => {
            tl.to(
              item,
              {
                y: 0,
                opacity: 1,
                duration: 1,
              },
              i * STEP
            ).to(
              item.querySelector(".why-line"),
              {
                scaleX: 1,
                duration: 0.9,
                ease: "power2.inOut",
              },
              i * STEP
            );
          });

          // Statues slowly rise and lean toward the center
          tl.to(
            q(".why-img-l"),
            {
              xPercent: 3,
              yPercent: -3,
              ease: "none",
              duration: choreoLen,
            },
            0
          ).to(
            q(".why-img-r"),
            {
              xPercent: -3,
              yPercent: -3,
              ease: "none",
              duration: choreoLen,
            },
            0
          );

          // Cover phase
          tl.to(
            pinEl,
            {
              scale: 0.9,
              transformOrigin: "50% 100%",
              ease: "none",
              duration: coverLen,
            },
            choreoLen
          ).to(
            q(".why-shade"),
            {
              opacity: 0.6,
              ease: "none",
              duration: coverLen,
            },
            choreoLen
          );

          return () => {
            if (spacer) spacer.style.height = "";
          };
        }
      );

      return () => mm.revert();
    },
    { scope: root, dependencies: [copyReady], revertOnUpdate: true }
  );

  return (
    <section
      ref={root}
      data-over
      data-dark
      data-index="11"
      data-label="Why Zebaq"
      className="relative bg-ink text-off"
    >
      <div
        ref={pinRef}
        className="why-step-pin relative flex min-h-[100svh] flex-col overflow-hidden bg-ink min-[821px]:h-[100svh] min-[821px]:min-h-[560px]"
      >
        {/* Soft blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_42%,rgba(28,60,120,0.55),transparent_70%)]"
        />

        {/* ===== Statues ===== */}
        <div className="relative z-0 grid grid-cols-2 gap-3 px-[4.4vw] pt-24 min-[821px]:contents">

          {/* Left: cracked statue */}
          <figure
            className="why-statue-l relative m-0 min-[821px]:absolute min-[821px]:inset-y-0 min-[821px]:left-0 min-[821px]:w-[min(44vw,720px)] [@media(min-width:821px)_and_(max-width:1100px)]:w-[35vw]"
          >
            <div className="mb-3 min-[821px]:absolute min-[821px]:left-[4.4vw] min-[821px]:top-[clamp(92px,12vh,128px)] min-[821px]:z-10 min-[821px]:mb-0 min-[821px]:max-w-[min(19vw,340px)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lemon">
                [ {WHY_SIDES.left.tag} ]
              </p>

              <p
                className="t-body mt-2 text-off"

              >
                {WHY_SIDES.left.line}
              </p>
            </div>

            <div className="why-img-l relative mx-auto aspect-[2/3] h-[38svh] min-[821px]:absolute min-[821px]:bottom-[-14%] min-[821px]:left-[-4vw] min-[821px]:mx-0 min-[821px]:h-[min(92%,50vw)]">
              <img
                src={CRACKED}
                alt="A cracked marble statue"
                draggable={false}
                className="h-full w-full select-none object-contain"
              />
            </div>
          </figure>

          {/* Right: perfect statue */}
          <figure
            className="why-statue-r relative m-0 min-[821px]:absolute min-[821px]:inset-y-0 min-[821px]:right-0 min-[821px]:w-[min(44vw,720px)] [@media(min-width:821px)_and_(max-width:1100px)]:w-[35vw]"
          >
            <div className="mb-3 text-right min-[821px]:absolute min-[821px]:right-[4.4vw] min-[821px]:top-[clamp(92px,12vh,128px)] min-[821px]:z-10 min-[821px]:mb-0 min-[821px]:max-w-[min(19vw,340px)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lemon">
                [ {WHY_SIDES.right.tag} ]
              </p>

              <p
                className="t-body mt-2 text-off"

              >
                {WHY_SIDES.right.line}
              </p>
            </div>

            <div className="why-img-r relative mx-auto aspect-[2/3] h-[38svh] min-[821px]:absolute min-[821px]:bottom-[-14%] min-[821px]:right-[-4vw] min-[821px]:mx-0 min-[821px]:h-[min(92%,50vw)]">
              <img
                src={PERFECT}
                alt="A perfect marble statue"
                draggable={false}
                className="h-full w-full select-none object-contain"
              />
            </div>
          </figure>
        </div>

        {/* Bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22%] bg-gradient-to-t from-ink to-transparent"
        />

        {/* ===== Center: heading and four reasons ===== */}
        <div
          className="why-center why-step-center mt-5 relative z-10 mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center px-6 py-14 text-center min-[821px]:py-0 [@media(min-width:821px)_and_(max-height:700px)]:justify-start [@media(min-width:821px)_and_(max-height:700px)]:pt-7"
        >
          <h2 className="sr-only">Why Zebaq</h2>
          <p className="eyebrow text-glacier-3" data-reveal>
            Why Zebaq
          </p>

          <h3 className="t-h3 mt-5 text-off [@media(min-width:821px)_and_(max-height:700px)]:mt-3">
            <Split text="One Team," />
          </h3>
          <h3 className="t-h3 text-off [@media(min-width:821px)_and_(max-height:700px)]:mt-3">
            <Split text="End-To-End" dot />
          </h3>

          <ol className="why-list why-step-list mt-9 w-full [@media(min-width:821px)_and_(max-height:700px)]:mt-4">
            {WHY_ITEMS.map((item, i) => (
              <li
                key={item.title}
                className="why-item why-step-item relative py-5 last:border-b last:border-white/15 [@media(min-width:821px)_and_(max-height:700px)]:py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="why-line absolute inset-x-0 top-0 h-px origin-center bg-white/15"
                />

                <span className="font-mono text-[11px] tracking-[0.1em] text-lemon">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h4 className="t-h4 mt-2 text-off">
                  {item.title}
                </h4>

                <p className="t-body mt-1.5 text-glacier-3">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Darkens section while next section slides over */}
        <div
          aria-hidden="true"
          className="why-shade pointer-events-none absolute inset-0 z-[60] bg-ink opacity-0"
        />
      </div>

      {/* Empty scroll space */}
      <div ref={spacerRef} aria-hidden="true" />
    </section>
  );
}
