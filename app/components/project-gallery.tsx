"use client";

import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, projects, type Category } from "../content";
import { homeProjectImages } from "../home-media";
import { Photo } from "./photo";
import { Arrow, Heading } from "./ui";

type Project = (typeof projects)[number];

function projectPreview(project: Project) {
  return homeProjectImages[project.slug] ?? project.image;
}

function ProjectCarousel({ collection, onOpen, paused, onToggle, dialogOpen }: {
  collection: Project[];
  onOpen: (project: Project) => void;
  paused: boolean;
  onToggle: () => void;
  dialogOpen: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">();
  const [announcement, setAnnouncement] = useState("");
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const count = collection.length;
  const multi = count > 1;
  const featured = collection[index];
  const previous = collection[(index + count - 1) % count];
  const next = collection[(index + 1) % count];

  useEffect(() => {
    if (!multi || !carousel.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.5), { threshold: 0.5 });
    observer.observe(carousel.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, [multi]);

  useEffect(() => {
    if (!multi || !inView || paused || reducedMotion || dialogOpen) return;
    const timer = window.setInterval(() => {
      const hovered = window.matchMedia("(hover: hover)").matches && stage.current?.matches(":hover");
      if (document.hidden || hovered || stage.current?.matches(":focus-within")) return;
      setDirection("next");
      setIndex(current => (current + 1) % count);
    }, 5400);
    return () => window.clearInterval(timer);
  }, [count, dialogOpen, index, inView, multi, paused, reducedMotion]);

  function select(position: number, movement: "next" | "previous") {
    setDirection(movement);
    setIndex(position);
    setAnnouncement(`${collection[position].name}. Project ${position + 1} of ${count}.`);
  }

  function move(step: 1 | -1) {
    if (multi) select((index + count + step) % count, step === 1 ? "next" : "previous");
  }

  if (!featured) return <p className="studio-shell studio-center-action">No projects to display in this category.</p>;
  const featureImage = projectPreview(featured);
  const previousImage = projectPreview(previous);
  const nextImage = projectPreview(next);

  return (
    <div className="portfolio-carousel" ref={carousel} role="group" aria-label="Featured projects" onKeyDown={event => {
      if (!multi || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
      <div className="portfolio-stage" ref={stage} onPointerDown={event => {
        swiped.current = false;
        touchStart.current = event.pointerType === "touch" ? event.clientX : null;
      }} onPointerUp={event => {
        const start = touchStart.current;
        touchStart.current = null;
        if (start === null || !multi || Math.abs(event.clientX - start) < 42) return;
        swiped.current = true;
        move(event.clientX < start ? 1 : -1);
      }} onPointerCancel={() => { touchStart.current = null; }} onClickCapture={event => {
        if (event.detail && swiped.current) {
          swiped.current = false;
          event.stopPropagation();
        }
      }}>
        {multi && <div className="portfolio-preview portfolio-preview-previous" aria-hidden="true">
          {previousImage && <Image fill src={previousImage} alt="" sizes="20vw" />}
        </div>}
        <button className="portfolio-feature" type="button" aria-haspopup="dialog" aria-label={`View ${featured.name}`} onClick={() => onOpen(featured)}>
          <span className="portfolio-feature-content" data-direction={direction} key={featured.slug}>
            <span className="portfolio-feature-image">
              {featureImage && <Image fill src={featureImage} alt="" sizes="(max-width: 767px) 83vw, (max-width: 1611px) 72vw, 1160px" />}
            </span>
            <span className="portfolio-feature-copy">
              <span className="portfolio-feature-category">{featured.category}</span>
              <strong>{featured.name}</strong>
              <span>{featured.location}</span>
              <span className="portfolio-feature-link">View Project <Arrow direction="diagonal" /></span>
            </span>
          </span>
        </button>
        {multi && <div className="portfolio-preview portfolio-preview-next" aria-hidden="true">
          {nextImage && <Image fill src={nextImage} alt="" sizes="20vw" />}
        </div>}
        {multi && <>
          <button type="button" className="portfolio-arrow portfolio-arrow-previous" aria-label="Previous project" onClick={() => move(-1)}><Arrow direction="left" /></button>
          <button type="button" className="portfolio-arrow portfolio-arrow-next" aria-label="Next project" onClick={() => move(1)}><Arrow /></button>
        </>}
      </div>
      {multi && <div className="portfolio-pagination" role="group" aria-label="Choose a project">
        {collection.map((project, position) => <button className="portfolio-dot" type="button" key={project.slug} aria-current={position === index || undefined}
          aria-label={`Show ${project.name}`} onClick={() => select(position, position < index ? "previous" : "next")} />)}
        {!reducedMotion && <button type="button" className="portfolio-play" aria-label={paused ? "Play portfolio slideshow" : "Pause portfolio slideshow"} onClick={onToggle}>
          <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
        </button>}
      </div>}
      <p role="status" className="sr-only">{announcement}</p>
    </div>
  );
}

export default function ProjectGallery({ featured = false }: { featured?: boolean }) {
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState<Category>("All");
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const selectedConcept = selected && featured ? homeProjectImages[selected.slug] : undefined;
  const collection = featured ? projects.filter((project) => project.image) : projects;
  const matching = category === "All" ? collection : collection.filter((project) => project.category === category);
  const visible = new Set(matching.map((project) => project.slug));

  function selectCategory(next: Category) {
    if (category === next) return;
    const cards = grid.current?.querySelectorAll<HTMLElement>(".studio-project-card");
    if (featured || !cards || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCategory(next);
      return;
    }
    gsap.registerPlugin(Flip, ScrollTrigger);
    const state = Flip.getState(cards);
    flushSync(() => setCategory(next));
    Flip.from(state, {
      duration: .44, ease: "power2.inOut", scale: true, prune: true,
      onEnter: (items) => gsap.fromTo(items, { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .36, clearProps: "opacity,transform" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }

  function openProject(project: Project) {
    setSelected(project);
    dialog.current?.showModal();
  }

  const filters = <div className="studio-project-filters" role="group" aria-label="Filter projects">
    {categories.map(choice => <button type="button" aria-pressed={category === choice} key={choice} onClick={() => selectCategory(choice)}>{choice}</button>)}
  </div>;

  return (
    <section className={`studio-section studio-projects${featured ? " portfolio-showcase" : ""}`} id="projects" aria-label="Projects" tabIndex={-1}>
      {featured ? <>
        <div className="studio-shell portfolio-heading">
          <Heading label="Portfolio">Gallery of <em>Excellence</em></Heading>
          <div>
            <p>Explore illustrative previews of Nexnid’s projects across Mumbai, Thane and Navi Mumbai. Original photos are available in each project’s details.</p>
            {filters}
          </div>
        </div>
        <ProjectCarousel key={category} collection={matching} onOpen={openProject} paused={paused} onToggle={() => setPaused(value => !value)} dialogOpen={Boolean(selected)} />
      </> : <div className="studio-shell">
        {filters}
        <div className="studio-project-grid" ref={grid}>
          {collection.map((project) => (
            <button type="button" className={`studio-card studio-project-card${project.image ? "" : " project-text-card"}`} hidden={!visible.has(project.slug)} key={project.slug} aria-haspopup="dialog" onClick={() => openProject(project)}>
              {project.image && <Photo inline src={project.image} alt="" sizes="(min-width: 768px) 48vw, 100vw" />}
              <span className="studio-card-arrow"><Arrow direction="diagonal" /></span>
              <span className="studio-card-copy"><span className="project-location">{project.location}</span><strong className="project-name">{project.name}</strong></span>
            </button>
          ))}
        </div>
        {!visible.size && <p className="studio-center-action">No projects to display in this category.</p>}
      </div>}
      <dialog ref={dialog} className="studio-article-dialog" aria-labelledby="project-dialog-title" data-lenis-prevent onClose={() => setSelected(null)}>
        <div className="studio-article-header"><p>{selected?.category}</p><button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button></div>
        <h2 id="project-dialog-title">{selected?.name}</h2>
        <p>{selected?.location}</p>
        {selectedConcept && <figure className="project-dialog-concept">
          <Image src={selectedConcept} alt="AI-generated interior design concept" width={1536} height={1024} />
          <figcaption>Illustrative preview</figcaption>
        </figure>}
        {selected?.image && (selectedConcept ? <details className="project-dialog-original">
          <summary>View Original Project Photo</summary>
          <Image className="project-dialog-image" src={selected.image} alt={selected.name} width={366} height={467} />
        </details> : <Image className="project-dialog-image" src={selected.image} alt={selected.name} width={366} height={467} />)}
      </dialog>
    </section>
  );
}

