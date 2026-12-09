"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { demoEnquiryHref } from "../content";
import HeroLoader from "./hero-loader";
import { setupPageMotion } from "./motion";
import SiteHeader from "./site-header";
import StudioSections from "./studio-sections";
import { Arrow } from "./ui";

type HeroPoster = { src: string; alt: string };

function Hero({ poster }: { poster: HeroPoster }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <HeroLoader />
      <div className="hero-scene">
        <div className="hero-media">
          <Image priority fill src={poster.src} alt={poster.alt} sizes="100vw" />
          <canvas className="hero-canvas" aria-hidden="true" />
        </div>
        <SiteHeader insideHero />
        <div className="hero-inner">
          <p className="hero-detail eyebrow"><span>Mumbai Interior Design Studio</span></p>
          <h1 id="hero-title">
            <span className="hero-line hero-line-first"><span>Transforming</span></span>{" "}
            <span className="hero-line hero-line-accent"><span><em>Spaces.</em></span></span>{" "}
            <span className="hero-line hero-line-final"><span>Elevating Lifestyles.</span></span>
          </h1>
        </div>
        <div className="hero-actions">
          <a href={demoEnquiryHref}>Get Free Estimate <Arrow direction="diagonal" /></a>
        </div>
        <a className="hero-scroll" href="#about" aria-label="Scroll to explore"><Arrow direction="down" /></a>
      </div>
    </section>
  );
}

export default function Landing({ heroPoster }: { heroPoster: HeroPoster }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) return setupPageMotion(root.current);
  }, []);

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Hero poster={heroPoster} />
      <StudioSections />
    </div>
  );
}
