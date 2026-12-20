"use client";

import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import type { createRoomScene } from "./room-scene";
import styles from "./room-in-motion.module.css";

const stages = [
  { label: "Layout", startsAt: 0 },
  { label: "Finishes", startsAt: .07 },
  { label: "Furniture", startsAt: .42 },
  { label: "Lighting", startsAt: .89 },
];

export default function RoomInMotion({ before, after }: { before: ReactNode; after: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const panel = track?.firstElementChild;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const progressBar = progressRef.current;
    if (!section || !track || !(panel instanceof HTMLElement) || !stage || !canvas || !progressBar) return;

    const labels = [...stage.querySelectorAll("li")];
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let room: ReturnType<typeof createRoomScene> | undefined;
    let frame = 0;
    let near = false;
    let loading = false;
    let failed = false;
    let disposed = false;
    let previousProgress = -1;
    let currentStage = -1;

    function draw() {
      frame = 0;
      if (!room || !section?.hasAttribute("data-animated") || !panel || !track || !progressBar) return;
      // Use the track as the scroll reference even while the panel is viewport-fixed.
      const bounds = track.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - panel.getBoundingClientRect().height);
      const pinTop = parseFloat(getComputedStyle(panel).top);
      const progress = Math.max(0, Math.min(1, (pinTop - bounds.top) / distance));
      if (progress === previousProgress) return;
      track.toggleAttribute("data-pinned", progress > 0 && progress < 1);
      previousProgress = progress;
      room.render(progress);
      progressBar.style.transform = `scaleX(${progress})`;
      const reached = stages.findLastIndex(({ startsAt }) => progress >= startsAt);
      if (reached === currentStage) return;
      labels[currentStage]?.removeAttribute("aria-current");
      labels[reached]?.setAttribute("aria-current", "step");
      currentStage = reached;
    }

    function schedule() {
      if (!frame && near && room && !preference.matches) frame = window.requestAnimationFrame(draw);
    }

    function invalidate() {
      previousProgress = -1;
      schedule();
    }

    // Reserve the exact panel height so pinning and release never shift the page.
    function measurePanel() {
      if (!section || !track || !panel) return;
      track.style.setProperty("--gallery-height", section.offsetTop + "px");
      track.style.setProperty("--panel-height", panel.getBoundingClientRect().height + "px");
      invalidate();
    }
    const layoutObserver = new ResizeObserver(measurePanel);
    layoutObserver.observe(panel);
    if (section.previousElementSibling) layoutObserver.observe(section.previousElementSibling);
    measurePanel();

    const sizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!room || !width || !height) return;
      room.resize(width, height);
      invalidate();
    });

    function usePoster() {
      failed = true;
      sizeObserver.disconnect();
      room?.dispose();
      room = undefined;
      section?.removeAttribute("data-animated");
      track?.removeAttribute("data-pinned");
      track?.setAttribute("data-static", "");
      ScrollTrigger.refresh(true);
    }

    async function start() {
      if (!near || failed || loading || disposed || preference.matches || !stage || !canvas) return;
      if (!room) {
        loading = true;
        try {
          const { createRoomScene } = await import("./room-scene");
          if (disposed || preference.matches || !near) return;
          room = createRoomScene(canvas);
          room.resize(stage.clientWidth, stage.clientHeight);
          sizeObserver.observe(stage);
        } catch {
          usePoster();
        } finally {
          loading = false;
        }
      }
      if (!room) return;
      section?.setAttribute("data-animated", "");
      invalidate();
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) void start();
    }, { rootMargin: "420px 0px" });
    visibilityObserver.observe(section);

    function onPreferenceChange() {
      ScrollTrigger.refresh(true);
      if (preference.matches) {
        track?.removeAttribute("data-pinned");
        section?.removeAttribute("data-animated");
        return;
      }
      void start();
    }

    canvas.addEventListener("webglcontextlost", usePoster);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      layoutObserver.disconnect();
      sizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", usePoster);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      preference.removeEventListener("change", onPreferenceChange);
      room?.dispose();
      section.removeAttribute("data-animated");
      track.removeAttribute("data-pinned");
      track.removeAttribute("data-static");
      track.style.removeProperty("--panel-height");
      track.style.removeProperty("--gallery-height");
    };
  }, []);

  return (
    <div ref={trackRef} className={styles.track}>
      <div className={styles.panel} data-room-pin>
        {before}
        <section className={styles.section} ref={sectionRef} id="room-in-motion" aria-label="Room in Motion">
          <div className={styles.sketch} aria-hidden="true" />
          <div className={`studio-shell ${styles.content}`}>
            <div className={styles.heading}>
              <div>
                <p className="eyebrow">Room in Motion</p>
                <h2 className="section-title">See a living room <em>take shape.</em></h2>
              </div>
              <p className={styles.hint}>Scroll to move around the room as the finishes, furniture and lighting come together.</p>
            </div>
            <div ref={stageRef} className={styles.stage} data-room-stage>
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet="/media/home/room-in-motion-portrait.webp" />
                <Image src="/media/home/room-in-motion.webp" alt="Living room with a navy sectional, marble fireplace, tiered crystal chandelier and city views" fill sizes="(min-width: 1300px) 1270px, 95vw" className={styles.poster} />
              </picture>
              <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label="Scroll-controlled 3D living room assembly" />
              <div className={styles.sequence}>
                <ol aria-label="Room assembly stages">
                  {stages.map(({ label }) => <li key={label}>{label}</li>)}
                </ol>
                <span className={styles.progress} aria-hidden="true"><span ref={progressRef} /></span>
              </div>
            </div>
          </div>
        </section>
        {after}
      </div>
    </div>
  );
}
