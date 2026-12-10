"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { STEEL_NAIL_FRAMES } from "@/lib/steel-nail-frames";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface SteelNailSequenceProps {
  frames?: readonly string[];
  scrollLength?: string;
  className?: string;
}

const PRELOAD_CONCURRENCY = 6;

function buildPriorityIndices(total: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(0);
  push(224); // Single polished steel nail frame
  push(total - 1);
  for (let i = 0; i < total; i += 10) push(i);
  for (let i = 0; i < total; i += 2) push(i);
  for (let i = 0; i < total; i += 1) push(i);

  return order;
}

export function SteelNailSequence({
  frames = STEEL_NAIL_FRAMES,
  scrollLength = "+=280%",
  className,
}: SteelNailSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const totalFrames = frames.length;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stageLabelRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const frameCounterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [loadPercent, setLoadPercent] = useState(0);
  const [allBuffered, setAllBuffered] = useState(false);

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
      if (!img) return;

      const logicalW = canvas.clientWidth;
      const logicalH = canvas.clientHeight;
      if (logicalW === 0 || logicalH === 0) return;

      ctx.fillStyle = "#0b0d10";
      ctx.fillRect(0, 0, logicalW, logicalH);
      const scale = Math.min(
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

    const queue = buildPriorityIndices(totalFrames);
    let queueCursor = 0;
    let completedCount = 0;
    let lastReportedPct = 0;

    const loadSingleFrame = (index: number) =>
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
          completedCount++;

          if (index === 0) {
            setFirstFrameReady(true);
            scheduleDraw(true);
          } else if (Math.abs(index - targetFrameRef.current) <= 2) {
            scheduleDraw(true);
          }

          const pct = Math.round((completedCount / totalFrames) * 100);
          if (pct - lastReportedPct >= 4 || completedCount === totalFrames) {
            lastReportedPct = pct;
            setLoadPercent(pct);
          }
          if (completedCount === totalFrames) {
            setAllBuffered(true);
          }
          resolve();
        };

        img.onerror = () => {
          if (cancelled) {
            resolve();
            return;
          }
          completedCount++;
          if (index === 0) {
            setFirstFrameReady(true);
          }
          if (completedCount === totalFrames) {
            setLoadPercent(100);
            setAllBuffered(true);
          }
          resolve();
        };

        img.src = frames[index];
      });

    const runWorker = async () => {
      while (!cancelled && queueCursor < queue.length) {
        const frameIdx = queue[queueCursor++];
        await loadSingleFrame(frameIdx);
      }
    };

    void Promise.all(
      Array.from({ length: PRELOAD_CONCURRENCY }, () => runWorker())
    );

    const canvasEl = canvasRef.current;
    const handleFrameSync = () => scheduleDraw(false);
    canvasEl?.addEventListener("steel-frame-sync", handleFrameSync);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      canvasEl?.removeEventListener("steel-frame-sync", handleFrameSync);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [frames, prefersReducedMotion, totalFrames]);

  useEffect(() => {
    if (prefersReducedMotion || totalFrames === 0) return;

    ensureGsapRegistered();

    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    if (!sectionEl || !stageEl) return;

    const frameSyncEvent = new Event("steel-frame-sync");

    const getStageText = (progress: number): string => {
      if (progress < 0.25) return "01 // Molten Steel";
      if (progress < 0.55) return "02 // Precision Nail Forming";
      if (progress < 0.8) return "03 // Polished Steel Nail";
      return "04 // Finished Steel Nails";
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: scrollLength,
        pin: stageEl,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextFrame = Math.min(
            totalFrames - 1,
            Math.max(0, Math.round(self.progress * (totalFrames - 1)))
          );

          if (nextFrame !== targetFrameRef.current) {
            targetFrameRef.current = nextFrame;
            canvasEl?.dispatchEvent(frameSyncEvent);
            if (frameCounterRef.current) {
              frameCounterRef.current.textContent = String(
                nextFrame + 1
              ).padStart(3, "0");
            }
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }

          if (stageLabelRef.current) {
            stageLabelRef.current.textContent = getStageText(self.progress);
          }

          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity =
              self.progress > 0.08 ? "0.25" : "1";
          }
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion, scrollLength, totalFrames]);

  // Lightweight static fallback for prefers-reduced-motion
  if (prefersReducedMotion) {
    const soloNailFrame =
      frames[204] ?? frames[totalFrames - 1] ?? "/frames/steel-nail/ezgif-frame-205.jpg";

    return (
      <section
        id="home"
        aria-label="Murugan Agencies — Built To Hold"
        className={cn(
          "relative flex min-h-[100svh] items-center border-b border-steel-border bg-graphite-950 pt-24 pb-16",
          className
        )}
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-sm border border-steel-border bg-graphite-900 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Primary Product // Steel Nails</span>
              </div>
              <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-silver-100 uppercase sm:text-6xl">
                BUILT TO HOLD.
              </h1>
              <p className="max-w-lg text-lg text-silver-300">
                From Steel to Strength. Every Nail Has a Purpose.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button href="#products" variant="primary" size="lg">
                  <span>Explore Steel Nails</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="#contact" variant="outline" size="lg">
                  <span>Request a Quote</span>
                </Button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-video overflow-hidden rounded-sm border border-steel-border bg-graphite-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={soloNailFrame}
                  alt="Polished silver steel nail by Murugan Agencies"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Murugan Agencies Steel Nail Manufacturing Sequence"
      className={cn("relative w-full border-b border-steel-border bg-graphite-950", className)}
    >
      <div
        ref={stageRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-graphite-950 pt-20 pb-5 sm:pt-24 sm:pb-7"
      >
        {/* Ambient Industrial Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(232,93,36,0.13)_0%,rgba(11,13,16,0.92)_62%,#0b0d10_100%)]"
        />

        {/* Centered Cinematic Canvas + Hero Copy */}
        <Container className="relative z-20 flex flex-1 items-center">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Identity, Headline & Non-Blocking CTAs */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-sm border border-steel-border bg-graphite-900/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-silver-200 uppercase backdrop-blur-sm sm:text-[11px]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Primary Focus: Steel Nails (MS Wire Nails)</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-[2.6rem] leading-[0.96] font-bold tracking-[-0.03em] text-silver-100 uppercase sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                  BUILT TO HOLD.
                </h1>
                <p className="max-w-md text-base leading-relaxed text-silver-300 sm:text-lg">
                  From Steel to Strength. Every Nail Has a Purpose.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Button href="#products" variant="primary" size="lg">
                  <span>Explore Steel Nails</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="#contact" variant="outline" size="lg">
                  <span>Request a Quote</span>
                </Button>
              </div>

              {/* Active Transformation Stage Indicator */}
              <div className="flex items-center gap-3 border-t border-steel-border/80 pt-4">
                <span
                  ref={stageLabelRef}
                  className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase"
                >
                  01 // Molten Steel
                </span>
              </div>
            </div>

            {/* 16:9 Canvas Stage */}
            <div className="min-w-0 lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-steel-border-strong bg-graphite-950 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
                <canvas
                  ref={canvasRef}
                  className="block h-full w-full"
                  aria-hidden="true"
                />

                {/* Soft Edge Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_rgba(11,13,16,0.72)]"
                />

                {/* Initial Loading Indicator */}
                {!firstFrameReady && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-graphite-950/95"
                  >
                    <div className="h-7 w-7 animate-spin rounded-full border-2 border-steel-border-strong border-t-accent" />
                    <p className="font-mono text-xs tracking-[0.18em] text-silver-300 uppercase">
                      Loading Frames {loadPercent}%
                    </p>
                  </div>
                )}

                {/* Progressive Buffer Status */}
                {!allBuffered && firstFrameReady && (
                  <div
                    aria-live="polite"
                    className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-2 rounded-sm border border-steel-border bg-graphite-950/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-silver-300 backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    <span>BUFFERING {loadPercent}%</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Scrub Progress Rail */}
        <Container className="relative z-20 pt-4">
          <div className="flex items-center justify-between gap-4 border-t border-steel-border/70 pt-3.5">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-silver-400">
              <span ref={frameCounterRef} className="text-silver-100">
                001
              </span>
              <span className="text-silver-500">/</span>
              <span>{String(totalFrames).padStart(3, "0")}</span>
            </div>

            <div className="relative h-[2px] flex-1 max-w-md overflow-hidden bg-steel-border">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="h-full w-full origin-left bg-accent"
              />
            </div>

            <div
              ref={scrollHintRef}
              className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-silver-300 uppercase transition-opacity duration-300 sm:text-[11px]"
            >
              <span className="hidden sm:inline">Scroll Transformation</span>
              <span className="sm:hidden">Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 text-accent" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
