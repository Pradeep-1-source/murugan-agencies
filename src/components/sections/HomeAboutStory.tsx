"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import NextImage from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { STEEL_NAIL_FRAMES } from "@/lib/steel-nail-frames";
import { COMPANY_INFO } from "@/lib/company";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";

const PRELOAD_CONCURRENCY = 8;

// Source frame landmarks across the 300-frame sequence (1920x1080 JPG):
// 001-205: Molten steel -> Steel rod -> Manufacturing -> Single polished silver nail
// 206-265: Single nail cascades into the silver steel nail group
// 266-300: Complete steel nail pile & hardware line showcase
const SOLO_NAIL_SOURCE_INDEX = 204;
const DROP_END_SOURCE_INDEX = 264;
const PILE_END_SOURCE_INDEX = 299;

export const STORY_ABOUT_SETTLE_PROGRESS = 0.72;

type StoryFrameSet = {
  frames: string[];
  soloIndex: number;
  dropEndIndex: number;
  pileEndIndex: number;
};

function buildStoryFrames(isMobile: boolean): StoryFrameSet {
  const full = STEEL_NAIL_FRAMES.slice(0, PILE_END_SOURCE_INDEX + 1);
  if (!isMobile) {
    return {
      frames: full,
      soloIndex: SOLO_NAIL_SOURCE_INDEX,
      dropEndIndex: DROP_END_SOURCE_INDEX,
      pileEndIndex: full.length - 1,
    };
  }

  // Mobile sampled timeline: sample molten->solo (1/3 step), preserve dense drop/pile cadence (1/2 step)
  const sampled: string[] = [];
  for (let i = 0; i < SOLO_NAIL_SOURCE_INDEX; i += 3) {
    sampled.push(full[i]);
  }
  const soloIndex = sampled.length;
  sampled.push(full[SOLO_NAIL_SOURCE_INDEX]);

  for (let i = SOLO_NAIL_SOURCE_INDEX + 2; i < DROP_END_SOURCE_INDEX; i += 2) {
    sampled.push(full[i]);
  }
  const dropEndIndex = sampled.length;
  sampled.push(full[DROP_END_SOURCE_INDEX]);

  for (let i = DROP_END_SOURCE_INDEX + 2; i < PILE_END_SOURCE_INDEX; i += 2) {
    sampled.push(full[i]);
  }
  const pileEndIndex = sampled.length;
  sampled.push(full[PILE_END_SOURCE_INDEX]);

  return {
    frames: sampled,
    soloIndex,
    dropEndIndex,
    pileEndIndex,
  };
}

function buildPriorityIndices(total: number, soloIndex: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(0);
  push(soloIndex);
  push(total - 1);
  for (let i = 0; i < total; i += 8) push(i);
  for (let i = 0; i < total; i += 2) push(i);
  for (let i = 0; i < total; i += 1) push(i);
  return order;
}

export function HomeAboutStory() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgTransitionRef = useRef<HTMLDivElement>(null);
  const forgeTextureRef = useRef<HTMLDivElement>(null);
  const nailLayerRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Act overlays
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const act3Ref = useRef<HTMLDivElement>(null);
  const aboutPanelRef = useRef<HTMLDivElement>(null);
  const aboutStaggerRef = useRef<HTMLDivElement>(null);
  const actDropRef = useRef<HTMLDivElement>(null);
  const actPileRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { frames, soloIndex, dropEndIndex, pileEndIndex } = useMemo(
    () => buildStoryFrames(isMobileViewport),
    [isMobileViewport]
  );
  const totalFrames = frames.length;

  // Progressive frame loader + high-DPI cover-fit HTML Canvas renderer
  useEffect(() => {
    if (prefersReducedMotion || totalFrames === 0) return;

    let cancelled = false;
    imagesRef.current = new Array(totalFrames).fill(null);
    loadedRef.current = new Array(totalFrames).fill(false);

    const findNearestReadyFrame = (desired: number): HTMLImageElement | null => {
      if (loadedRef.current[desired] && imagesRef.current[desired]) {
        return imagesRef.current[desired];
      }
      for (let offset = 1; offset < totalFrames; offset++) {
        const back = desired - offset;
        if (back >= 0 && loadedRef.current[back] && imagesRef.current[back]) {
          return imagesRef.current[back];
        }
        const ahead = desired + offset;
        if (
          ahead < totalFrames &&
          loadedRef.current[ahead] &&
          imagesRef.current[ahead]
        ) {
          return imagesRef.current[ahead];
        }
      }
      return null;
    };

    const drawCurrentFrame = (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const target = targetFrameRef.current;
      if (!force && lastDrawnFrameRef.current === target) return;

      const img = findNearestReadyFrame(target);
      if (!img || !img.naturalWidth || !img.naturalHeight) return;

      const logicalW = canvas.clientWidth;
      const logicalH = canvas.clientHeight;
      if (logicalW === 0 || logicalH === 0) return;

      ctx.fillStyle = "#040507";
      ctx.fillRect(0, 0, logicalW, logicalH);

      // Full-bleed cover centered (equivalent to background-size: cover; background-position: center center)
      // Covers complete 100vw x 100svh viewport across 1920x1080, laptop, tablet, and mobile without gaps or distortion
      const scale = Math.max(
        logicalW / img.naturalWidth,
        logicalH / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (logicalW - drawW) / 2;
      const offsetY = (logicalH - drawH) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnFrameRef.current = target;
    };

    const scheduleDraw = (force = false) => {
      if (force) lastDrawnFrameRef.current = -1;
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        drawCurrentFrame(force);
      });
    };

    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const logicalW = canvas.clientWidth;
      const logicalH = canvas.clientHeight;
      if (logicalW === 0 || logicalH === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.round(logicalW * dpr);
      const nextH = Math.round(logicalH * dpr);

      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }

      const ctx = canvas.getContext("2d", { alpha: false });
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      scheduleDraw(true);
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(() => syncCanvasSize());
    if (canvasRef.current) {
      resizeObserver.observe(canvasRef.current);
    }

    const queue = buildPriorityIndices(totalFrames, soloIndex);
    let queueCursor = 0;

    const loadFrame = (index: number) =>
      new Promise<void>((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";

        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[index] = img;
          loadedRef.current[index] = true;

          if (index === 0 || Math.abs(index - targetFrameRef.current) <= 2) {
            scheduleDraw(true);
          }
          resolve();
        };

        img.onerror = () => {
          resolve();
        };

        img.src = frames[index];
      });

    const worker = async () => {
      while (!cancelled && queueCursor < queue.length) {
        const idx = queue[queueCursor++];
        await loadFrame(idx);
      }
    };

    void Promise.all(
      Array.from({ length: PRELOAD_CONCURRENCY }, () => worker())
    );

    const canvasEl = canvasRef.current;
    const onFrameSync = () => scheduleDraw(false);
    canvasEl?.addEventListener("story-frame-sync", onFrameSync);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      canvasEl?.removeEventListener("story-frame-sync", onFrameSync);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      imagesRef.current = [];
      loadedRef.current = [];
    };
  }, [frames, prefersReducedMotion, soloIndex, totalFrames]);

  // Unified GSAP ScrollTrigger Choreography:
  // Molten Steel -> Precision Forming -> Solo Nail Reveal -> About ->
  // Nail Falls Into Group -> Complete Nail Pile & Hardware Showcase
  useEffect(() => {
    if (prefersReducedMotion || totalFrames === 0) return;

    ensureGsapRegistered();

    const outerEl = outerRef.current;
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    if (!outerEl || !stageEl) return;

    const frameSyncEvent = new Event("story-frame-sync");
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
        };

        const scrollDistance = isDesktop ? "+=500%" : "+=340%";

        gsap.set(act1Ref.current, { autoAlpha: 1, y: 0, scale: 1 });
        gsap.set(act2Ref.current, { autoAlpha: 0, y: 28, scale: 0.96 });
        gsap.set(act3Ref.current, { autoAlpha: 0, y: 24, scale: 0.97 });
        gsap.set(aboutPanelRef.current, { autoAlpha: 0, y: 24 });
        gsap.set(aboutStaggerRef.current?.children ?? [], {
          opacity: 0,
          y: 24,
        });
        gsap.set(actDropRef.current, { autoAlpha: 0, y: 20 });
        gsap.set(actPileRef.current, { autoAlpha: 0, y: 20 });

        gsap.set(bgTransitionRef.current, { opacity: 0 });
        gsap.set(forgeTextureRef.current, { opacity: 0 });
        gsap.set(nailLayerRef.current, {
          autoAlpha: 1,
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          rotation: 0,
        });

        const frameState = { progress: 0 };

        const mapProgressToFrame = (p: number): number => {
          // 0.00 -> 0.42 : Molten steel through single polished nail (frames 0..soloIndex)
          if (p <= 0.42) {
            const ratio = Math.min(1, Math.max(0, p / 0.42));
            return Math.round(ratio * soloIndex);
          }
          // 0.42 -> 0.74 : Single nail floating center & sliding into About
          if (p <= 0.74) {
            return soloIndex;
          }
          // 0.74 -> 0.88 : Nail falls forward & down into the pile (frames soloIndex..dropEndIndex)
          if (p <= 0.88) {
            const ratio = (p - 0.74) / 0.14;
            return Math.round(soloIndex + ratio * (dropEndIndex - soloIndex));
          }
          // 0.88 -> 1.00 : Steel nail pile & Murugan Agencies hardware product showcase (frames dropEndIndex..pileEndIndex)
          const ratio = Math.min(1, Math.max(0, (p - 0.88) / 0.12));
          return Math.round(dropEndIndex + ratio * (pileEndIndex - dropEndIndex));
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            id: "home-about-story",
            trigger: outerEl,
            start: "top top",
            end: scrollDistance,
            pin: stageEl,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextFrame = Math.min(
                totalFrames - 1,
                Math.max(0, mapProgressToFrame(self.progress))
              );

              if (nextFrame !== targetFrameRef.current) {
                targetFrameRef.current = nextFrame;
                canvasEl?.dispatchEvent(frameSyncEvent);
              }
            },
          },
        });

        tl.to(frameState, { progress: 1, duration: 1, ease: "none" }, 0);

        // ------------------------------------------------------------------
        // Molten Steel -> Precision Forming -> Solo Nail
        // ------------------------------------------------------------------
        tl.to(
          act1Ref.current,
          { autoAlpha: 0, y: -24, scale: 1.03, duration: 0.07, ease: "power2.inOut" },
          0.13
        )
          .to(
            act2Ref.current,
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
            0.18
          )
          .to(
            act2Ref.current,
            { autoAlpha: 0, y: -24, scale: 1.03, duration: 0.07, ease: "power2.in" },
            0.32
          );

        // SCENE 1 — Single Polished Nail Reveal
        tl.to(
          bgTransitionRef.current,
          { opacity: 1, duration: 0.09, ease: "power1.inOut" },
          0.38
        )
          .to(
            nailLayerRef.current,
            {
              scale: isDesktop ? 1.06 : 1.02,
              rotation: -4,
              duration: 0.11,
              ease: "power2.out",
            },
            0.42
          )
          .to(
            act3Ref.current,
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.06, ease: "power3.out" },
            0.42
          )
          .to(
            act3Ref.current,
            { autoAlpha: 0, y: -18, duration: 0.05, ease: "power2.in" },
            0.53
          );

        // Hero -> About Continuous Nail Travel
        tl.to(
          bgTransitionRef.current,
          { opacity: 0.5, duration: 0.1, ease: "power2.inOut" },
          0.56
        )
          .to(
            forgeTextureRef.current,
            { opacity: 0.09, duration: 0.11, ease: "power2.out" },
            0.57
          )
          .to(
            nailLayerRef.current,
            {
              xPercent: isDesktop ? -22 : 0,
              yPercent: isDesktop ? 0 : -26,
              scale: isDesktop ? 0.72 : 0.74,
              rotation: isDesktop ? 10 : 6,
              duration: 0.11,
              ease: "power3.inOut",
            },
            0.56
          )
          .to(
            aboutPanelRef.current,
            { autoAlpha: 1, y: 0, duration: 0.05, ease: "power2.out" },
            0.61
          )
          .to(
            aboutStaggerRef.current?.children ?? [],
            {
              opacity: 1,
              y: 0,
              duration: 0.05,
              stagger: 0.012,
              ease: "power3.out",
            },
            0.62
          );

        // ------------------------------------------------------------------
        // SCENE 2: Nail Moves Forward & Falls Into The Group
        // ------------------------------------------------------------------
        tl.to(
          aboutPanelRef.current,
          { autoAlpha: 0, y: -20, duration: 0.045, ease: "power2.in" },
          0.74
        )
          .to(
            forgeTextureRef.current,
            { opacity: 0, duration: 0.045, ease: "power2.inOut" },
            0.74
          )
          .to(
            bgTransitionRef.current,
            { opacity: 1, duration: 0.06, ease: "power2.inOut" },
            0.74
          )
          .to(
            nailLayerRef.current,
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              rotation: 0,
              duration: 0.045,
              ease: "power2.inOut",
            },
            0.745
          )
          // Subtle physical collision settle as the single nail touches the pile
          .to(
            nailLayerRef.current,
            {
              yPercent: 1.1,
              scale: 1.02,
              duration: 0.016,
              ease: "power2.in",
            },
            0.855
          )
          .to(
            nailLayerRef.current,
            {
              yPercent: 0,
              scale: 1,
              duration: 0.024,
              ease: "power2.out",
            },
            0.871
          )
          .to(
            actDropRef.current,
            { autoAlpha: 1, y: 0, duration: 0.04, ease: "power2.out" },
            0.77
          )
          .to(
            actDropRef.current,
            { autoAlpha: 0, y: -14, duration: 0.035, ease: "power2.in" },
            0.855
          );

        // ------------------------------------------------------------------
        // SCENE 3: Group of Steel Nails & Hardware Lineup -> Product Showcase Transition
        // ------------------------------------------------------------------
        tl.to(
          nailLayerRef.current,
          {
            scale: 1.045,
            duration: 0.1,
            ease: "sine.inOut",
          },
          0.89
        )
          .to(
            actPileRef.current,
            { autoAlpha: 1, y: 0, duration: 0.045, ease: "power2.out" },
            0.895
          );
      }
    );

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
    };
  }, [dropEndIndex, pileEndIndex, prefersReducedMotion, soloIndex, totalFrames]);

  // Accessible Reduced-Motion Static Fallback (Full-Screen Hero + About)
  if (prefersReducedMotion) {
    const soloNail =
      frames[soloIndex] ?? "/frames/steel-nail/ezgif-frame-205.jpg";

    return (
      <div className="w-[100vw] max-w-full bg-graphite-950">
        <section
          id="home"
          className="relative flex h-[100svh] min-h-[600px] w-[100vw] max-w-full items-center justify-center overflow-hidden border-b border-steel-border bg-graphite-950"
        >
          <NextImage
            src="/frames/steel-nail/ezgif-frame-001.jpg"
            alt="Molten steel flowing in furnace"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70"
          />
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <p className="font-mono text-[11px] tracking-[0.26em] text-accent uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Murugan Agencies • Steel Nails
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[0.94] font-bold tracking-[-0.03em] text-silver-100 uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] sm:text-6xl lg:text-8xl">
              FROM MOLTEN STEEL
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-silver-200 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-base">
              Raw industrial steel forged into everyday holding power.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ShinyButton href="#products" size="lg" tone="orange">
                <span>Explore Steel Nails</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
              <ShinyButton href="#contact" size="lg" tone="charcoal">
                <span>Request a Quote</span>
              </ShinyButton>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-steel-border py-20 sm:py-28">
          <Container>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-video overflow-hidden bg-[#040507]">
                  <NextImage
                    src={soloNail}
                    alt="Polished silver steel nail"
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-6 lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
                  About Murugan Agencies
                </p>
                <h2 className="font-display text-3xl font-semibold text-silver-100 uppercase sm:text-5xl">
                  STRENGTH BEGINS WITH THE RIGHT MATERIAL.
                </h2>
                <p className="text-base leading-relaxed text-silver-300">
                  Murugan Agencies is an industrial manufacturing and sales
                  business offering steel nails and hardware products for
                  construction and industrial requirements.
                </p>
                <p className="text-sm text-silver-400">
                  GST: {COMPANY_INFO.gstNumber} • {COMPANY_INFO.address}
                </p>
              </div>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div
      id="home"
      ref={outerRef}
      className="relative w-[100vw] max-w-full overflow-x-clip bg-graphite-950"
    >
      {/* Full-Bleed Pinned Cinematic Stage — 100vw x 100svh edge-to-edge */}
      <div
        ref={stageRef}
        className="relative flex h-[100svh] min-h-screen w-[100vw] max-w-full flex-col justify-center overflow-hidden bg-graphite-950"
      >
        {/* Background Layer: Industrial Graphite -> Deep Obsidian Black */}
        <div
          ref={bgTransitionRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#040507] opacity-0"
        />

        {/* Subtle Industrial Facility Texture Revealed in About */}
        <div
          ref={forgeTextureRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          <NextImage
            src="/frames/steel-nail/ezgif-frame-150.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover blur-[2px] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950/92 via-graphite-950/88 to-graphite-950/96" />
        </div>

        {/* ONE Full-Screen Continuous Nail Canvas Layer (Frames 001 -> 300) */}
        <div
          ref={nailLayerRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <div
            ref={canvasWrapRef}
            className="relative h-full w-full overflow-hidden bg-cover bg-center bg-no-repeat mix-blend-lighten"
            style={{
              backgroundImage: "url('/frames/steel-nail/ezgif-frame-001.jpg')",
            }}
          >
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Subtle Dark Overlay Scrim for Centered Text Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/25 to-black/65"
        />

        {/* ACT 1 Overlay: Molten Steel Opening */}
        <div
          ref={act1Ref}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
        >
          <p className="font-mono text-[11px] tracking-[0.26em] text-accent uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Murugan Agencies • Steel Nails
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[0.94] font-bold tracking-[-0.03em] text-silver-100 uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] sm:text-6xl lg:text-8xl">
            FROM MOLTEN STEEL
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-silver-200 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-base">
            Raw industrial steel forged into everyday holding power.
          </p>
        </div>

        {/* ACT 1B Overlay: Precision Forming */}
        <div
          ref={act2Ref}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <p className="font-mono text-[11px] tracking-[0.26em] text-accent uppercase">
            Precision Forming
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[0.96] font-bold tracking-[-0.03em] text-silver-100 uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] sm:text-6xl lg:text-7xl">
            ENGINEERED WITH PRECISION
          </h2>
        </div>

        {/* SCENE 1 Overlay: Signature Solo Nail Reveal */}
        <div
          ref={act3Ref}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between pt-24 pb-10 opacity-0 sm:pt-28 sm:pb-14"
        >
          <div className="px-6 text-center">
            <p className="font-mono text-[11px] tracking-[0.26em] text-accent uppercase">
              Signature Industrial Line • MS Wire Nails
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] font-bold tracking-[-0.03em] text-silver-100 uppercase sm:text-6xl lg:text-7xl">
              BUILT TO HOLD.
            </h2>
          </div>

          <div className="pointer-events-auto flex flex-col items-center gap-4 px-6 text-center">
            <p className="max-w-lg text-sm text-silver-300 sm:text-base">
              From Steel to Strength. Every Nail Has a Purpose.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ShinyButton href="#products" size="md" tone="orange">
                <span>Explore Steel Nails</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
              <ShinyButton href="#contact" size="md" tone="charcoal">
                <span>Request a Quote</span>
              </ShinyButton>
            </div>
          </div>
        </div>

        {/* ABOUT Overlay: Architectural Editorial (Beside Travelled Nail) */}
        <section
          id="about"
          aria-label="About Murugan Agencies"
          ref={aboutPanelRef}
          className="pointer-events-none absolute inset-0 z-20 flex items-end pb-8 opacity-0 sm:pb-12 lg:items-center lg:pb-0"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="hidden lg:col-span-6 lg:block" />

              <div
                ref={aboutStaggerRef}
                className="pointer-events-auto space-y-5 bg-graphite-950/88 p-5 backdrop-blur-md sm:p-7 lg:col-span-6 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
              >
                <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                  About Murugan Agencies
                </p>

                <h2 className="font-display text-2xl leading-[1.02] font-semibold tracking-[-0.02em] text-silver-100 uppercase sm:text-4xl lg:text-[2.85rem]">
                  STRENGTH BEGINS WITH THE RIGHT MATERIAL.
                </h2>

                <div className="space-y-3 text-sm leading-relaxed text-silver-300 sm:text-base">
                  <p>
                    Murugan Agencies is an industrial manufacturing and sales
                    business offering steel nails and hardware products for
                    construction and industrial requirements.
                  </p>
                  <p className="text-silver-400">
                    With a focus on steel nail supply, the company also offers
                    supporting steel and hardware products for different
                    customer requirements.
                  </p>
                </div>

                {/* Architectural Hairline Data Grid */}
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-steel-border pt-5">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-silver-500 uppercase">
                      GST Registration
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-silver-100">
                      {COMPANY_INFO.gstNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-silver-500 uppercase">
                      Signature Line
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-silver-100">
                      Steel Nails (MS Wire Nails)
                    </dd>
                  </div>
                  <div className="col-span-2 border-t border-steel-border/70 pt-3">
                    <dt className="font-mono text-[10px] tracking-[0.16em] text-silver-500 uppercase">
                      Headquarters
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-silver-300">
                      {COMPANY_INFO.address}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Container>
        </section>

        {/* SCENE 2 Overlay: Nail Joins the Group */}
        <div
          ref={actDropRef}
          className="pointer-events-none absolute inset-x-0 top-24 z-20 flex flex-col items-center px-6 text-center opacity-0 sm:top-28"
        >
          <p className="font-mono text-[11px] tracking-[0.24em] text-accent uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Unified Production
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 uppercase drop-shadow-[0_8px_28px_rgba(0,0,0,0.95)] sm:text-5xl">
            BUILT IN VOLUME.
          </h2>
        </div>

        {/* SCENE 3 Overlay: Close-Up Group & Product Showcase Transition */}
        <div
          ref={actPileRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between pt-24 pb-10 opacity-0 sm:pt-28 sm:pb-14"
        >
          <div className="px-6 text-center">
            <p className="font-mono text-[11px] tracking-[0.24em] text-accent uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              MS Wire Nails • Batch Consistency
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-silver-100 uppercase drop-shadow-[0_8px_28px_rgba(0,0,0,0.95)] sm:text-5xl">
              IDENTICAL PRECISION.
            </h2>
          </div>

          <div className="pointer-events-auto flex flex-col items-center gap-4 px-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ShinyButton href="#products" size="md" tone="orange">
                <span>Explore Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
              <ShinyButton href="#contact" size="md" tone="charcoal">
                <span>Request a Quote</span>
              </ShinyButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
