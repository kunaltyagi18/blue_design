"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { demoEnquiryHref, services } from "../content";
import { homeServiceImages } from "../home-media";
import { Photo } from "./photo";
import { Action, Arrow, Heading } from "./ui";

const featuredServices = services.slice(0, 3).map(service => ({
  ...service,
  demoImage: homeServiceImages[service.slug],
}));
const cardCount = featuredServices.length;
const batches = ["before", "main", "after"] as const;

function cardStride(track: HTMLDivElement) {
  return track.children[1].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left;
}

function loopPosition(index: number) {
  return index - Math.floor(index / cardCount) * cardCount + cardCount;
}

function shiftCards(track: HTMLDivElement, direction: 1 | -1) {
  const stride = cardStride(track);
  const index = Math.round(track.scrollLeft / stride);
  const inMainBatch = loopPosition(index);
  if (index !== inMainBatch) track.scrollLeft = inMainBatch * stride;
  track.scrollTo({ left: (inMainBatch + direction) * stride, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export default function ServiceShowcase() {
  const track = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;

    let stride = cardStride(element);
    element.scrollLeft = cardCount * stride;

    // Identical neighbors let the track wrap without a visible jump.
    const settle = () => {
      const index = Math.round(element.scrollLeft / stride);
      const centered = loopPosition(index);
      if (index !== centered) element.scrollLeft = centered * stride;
    };

    const observer = new ResizeObserver(() => {
      const nextStride = cardStride(element);
      if (Math.abs(nextStride - stride) < 0.1) return;
      const centered = loopPosition(Math.round(element.scrollLeft / stride));
      stride = nextStride;
      element.scrollLeft = centered * stride;
    });
    observer.observe(element);
    element.addEventListener("scrollend", settle);
    return () => {
      observer.disconnect();
      element.removeEventListener("scrollend", settle);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduceMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.55), { threshold: 0.55 });
    if (track.current) observer.observe(track.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element || !inView || paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !element.matches(":hover, :focus-within")) shiftCards(element, 1);
    }, 5400);
    return () => window.clearInterval(timer);
  }, [inView, paused, reduceMotion]);

  function navigate(direction: 1 | -1) {
    setPaused(true);
    if (track.current) shiftCards(track.current, direction);
  }

  return (
    <section className="studio-section studio-services" id="services" aria-label="Our Services" tabIndex={-1}>
      <div className="studio-shell studio-service-showcase">
        <div>
          <Heading label="Our Services">Interior design for <em>the way you live.</em></Heading>
          <p className="studio-lead" data-rise="0.2">Renovations, full-home design and modular solutions from one team.</p>
          <div className="page-inline-action"><Action href={demoEnquiryHref}>Discuss a Project</Action></div>
        </div>
        <div className="studio-service-carousel" role="group" aria-label="Featured interior services">
          <div id="service-card-track" className="studio-service-track" data-lenis-prevent-horizontal ref={track} onPointerDown={() => setPaused(true)}>
            {batches.flatMap(batch => featuredServices.map(service => (
              <a className="studio-card studio-service-card" key={`${batch}-${service.slug}`} id={batch === "main" ? service.slug : undefined}
                data-service={service.slug} aria-hidden={batch === "main" ? undefined : true} tabIndex={batch === "main" ? undefined : -1} href={demoEnquiryHref}>
                {service.image && <Photo inline src={service.demoImage ?? service.image} alt="" sizes="(min-width: 768px) 320px, 87vw" />}
                <span className="studio-card-arrow"><Arrow direction="diagonal" /></span>
                <div className="studio-card-copy">
                  <h3>{service.name}</h3>
                  {service.description && <div className="studio-service-description"><p>{service.description}</p></div>}
                </div>
              </a>
            )))}
          </div>
          <div className="studio-service-controls">
            <button type="button" aria-label="Previous service" aria-controls="service-card-track" onClick={() => navigate(-1)}><Arrow direction="left" /></button>
            {!reduceMotion && <button type="button" className="studio-service-play" aria-label={paused ? "Play services slideshow" : "Pause services slideshow"} aria-controls="service-card-track" onClick={() => setPaused(!paused)}>
              <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
            </button>}
            <button type="button" aria-label="Next service" aria-controls="service-card-track" onClick={() => navigate(1)}><Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
