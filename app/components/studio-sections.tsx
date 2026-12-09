"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { approach, company, demoEnquiryHref, process, serviceScope, statistics, testimonials } from "../content";
import { homePhotos } from "../home-media";
import ContactSections from "./contact-sections";
import { DecorIcon, Photo } from "./photo";
import { Action, Arrow, Heading } from "./ui";
import FaqList from "./faq-list";
import InteriorPackages from "./interior-packages";
import ProjectGallery from "./project-gallery";
import ServiceShowcase from "./service-showcase";
import SiteFooter from "./site-footer";

function StatisticValue({ value, suffix }: { value: number; suffix?: string }) {
  return (
    <strong className="studio-stat-value">
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true"><span data-count>{value}</span>{suffix}</span>
    </strong>
  );
}

export function AboutSection() {
  const homes = statistics[0];
  return (
    <section className="studio-section studio-about" id="about" aria-label="About Us" tabIndex={-1}>
      <div className="studio-shell studio-about-grid">
        <div className="studio-about-images">
          <Photo src={homePhotos.living} alt="Living room concept with warm walnut and natural linen" sizes="(min-width: 992px) 36vw, 85vw" className="studio-about-primary" />
          <div className="studio-about-overlap">
            <Photo src="/nexnid/services/service-projects/foyer_design.jpg" alt="Foyer design from Nexnid’s gallery" sizes="(min-width: 992px) 30vw, 65vw" />
            <p className="studio-era" data-rise><StatisticValue {...homes} /><span>{homes.label}</span></p>
          </div>
          <div className="studio-about-side" data-rise><span>Built for daily life</span><span className="studio-about-side-icon"><Arrow direction="diagonal" /></span></div>
        </div>
        <div className="studio-about-copy">
          <Heading label="About Nexnid">End-to-end interiors <em>made simple.</em></Heading>
          <p className="studio-lead" data-rise="0.2">{company.description} The team manages design, material selection and execution through final styling.</p>
          <div className="studio-about-details">
            <div>
              <ul className="studio-checks" data-rise="0.3"><li>Full-home design and renovation</li><li>Modular interiors and custom furniture</li></ul>
              <div data-rise="0.4"><Action href="#process">See Our Process</Action></div>
            </div>
            <div className="studio-about-contact" data-rise="0.3">
              <a href={demoEnquiryHref}><span className="studio-contact-icon"><Arrow direction="diagonal" /></span><span>Have a room in mind?<strong>Start a project</strong></span></a>
              <a href={company.phoneHref}><span className="studio-contact-icon"><Arrow direction="diagonal" /></span><span>Call Nexnid<strong>{company.phone}</strong></span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="studio-section studio-pale" id="why-choose-us" aria-label="Why Choose Nexnid" tabIndex={-1}>
      <div className="studio-shell studio-why-grid">
        <div>
          <Heading label="Why Choose Nexnid">One team, <em>from design to handover.</em></Heading>
          <p className="studio-lead" data-rise="0.2">The studio brings planning, design and execution together, with a clear scope and scheduled milestones.</p>
          <ul className="studio-why-features">
            {approach.slice(0, 3).map(({ title, text }, index) => (
              <li key={title} data-rise={index * 0.15}>
                <span className="studio-feature-icon"><DecorIcon name={"icon-why-choose-" + (index + 1)} size={24} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="studio-mosaic">
          <div>
            <Photo src="/nexnid/services/service-projects/false_celing.jpg" alt="Nexnid ceiling design" sizes="(min-width: 992px) 29vw, 53vw" />
            <Photo src={homePhotos.bathroom} alt="Bathroom concept with oak cabinetry and pale stone" sizes="(min-width: 992px) 23vw, 40vw" />
          </div>
          <div>
            <Photo src="/nexnid/services/service-projects/stair_design.jpg" alt="Nexnid stair design" sizes="(min-width: 992px) 34vw, 63vw" />
            <Photo src={homePhotos.balcony} alt="Balcony concept with timber decking and leafy planters" sizes="(min-width: 992px) 18vw, 32vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <div className="studio-process-band">
      <section className="studio-process studio-shell" id="process" aria-label="How We Work" tabIndex={-1}>
        <div className="studio-split">
          <Heading label="Our Process">Transform your home <em>the Nexnid way.</em></Heading>
          <p data-rise="0.2">Work with Nexnid from the first design conversation through factory production, installation and handover.</p>
        </div>
        <ol className="studio-process-grid">
          {process.map(([name, text], index) => (
            <li key={name} data-rise={index * 0.12}>
              <DecorIcon name={"icon-how-we-work-" + (index % 4 + 1)} size={60} />
              <h3>0{index + 1}. {name}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="studio-sourcing studio-shell" aria-label="Design and execution services">
        <h2 className="sr-only">Design and execution services</h2>
        <ul className="sr-only">{serviceScope.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="studio-sourcing-window" aria-hidden="true">
          <div className="studio-sourcing-track">
            {[0, 1].map((pass) => (
              <div className="studio-sourcing-group" key={pass}>
                {serviceScope.map((item, index) => <div className="studio-sourcing-item" key={item}><span className={"studio-sourcing-mark mark-" + index} />{item}</div>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const expertise = [
  { icon: "planning", label: ["Space", "Planning"] },
  { icon: "materials", label: ["Material", "Selection"] },
  { icon: "furniture", label: ["Custom", "Furniture"] },
  { icon: "lighting", label: ["Lighting", "Design"] },
] as const;

function ExpertiseIcon({ name }: { name: (typeof expertise)[number]["icon"] }) {
  const paths = {
    planning: <><path d="m2 8 10-5 10 5-10 5L2 8Z" /><path d="m4.8 10.5-2.8 1.4 10 5 10-5-2.8-1.4M4.8 14.5 2 15.9l10 5 10-5-2.8-1.4" /></>,
    materials: <><path d="M21 11.5a9.3 9.3 0 1 0-9.3 9.3h1a1.6 1.6 0 0 0 1.1-2.8 1.7 1.7 0 0 1 1.2-2.9h2.2a3.8 3.8 0 0 0 3.8-3.6Z" /><circle cx="7.1" cy="9" r="1.15" /><circle cx="11" cy="6.5" r="1.15" /><circle cx="15.5" cy="7.9" r="1.15" /><circle cx="6.5" cy="13.5" r="1.15" /></>,
    furniture: <><path d="M6.8 12 5.9 3.7A1.5 1.5 0 0 1 7.4 2h9.2a1.5 1.5 0 0 1 1.5 1.7l-.9 8.3M6.7 16l-1.1 5h2l1.2-5m6.4 0 1.2 5h2l-1.1-5" /><rect x="5.1" y="12" width="13.8" height="4" rx="1.8" /></>,
    lighting: <><path d="M3 16.8h18M4 16.8l.6-2.9A7.3 7.3 0 0 1 12 8a7.3 7.3 0 0 1 7.4 5.9l.6 2.9M10.6 8V5.4h2.8V8M12 5.4V2M9.7 18.1a2.3 2.3 0 0 0 4.6 0" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function ApproachSection() {
  return (
    <section className="studio-section studio-skills" id="skills" aria-label="Our Approach" tabIndex={-1}>
      <div className="studio-shell studio-skills-grid">
        <div className="studio-approach-copy">
          <Heading label="Our Approach">From the floor plan <em>to the finishing details.</em></Heading>
          <p className="studio-lead" data-rise="0.2">Nexnid combines functional space planning, material selection, construction and final styling. A defined scope and staged approvals guide the work.</p>
          <ul className="studio-expertise">
            {expertise.map(({ icon, label: [first, second] }, index) => (
              <li key={icon} data-rise={index * 0.11}>
                <span className="studio-expertise-icon"><ExpertiseIcon name={icon} /></span>
                <span>{first} <br />{second}</span>
              </li>
            ))}
          </ul>
          <div className="studio-expertise-action" data-rise="0.2"><Action href="#services">Explore Our Services</Action></div>
        </div>
        <div className="studio-skill-images">
          <Photo src={homePhotos.wardrobe} alt="Wardrobe concept with built-in shelves and timber finishes" sizes="(min-width: 992px) 24vw, 57vw" className="studio-skill-primary" />
          <Photo src={homePhotos.samples} alt="Interior material samples and drawings on a worktable" sizes="(min-width: 992px) 15vw, 38vw" className="studio-skill-upper" />
          <Photo src="/nexnid/services/service-projects/tv_unit.jpg" alt="TV unit design by Nexnid" sizes="(min-width: 992px) 26vw, 60vw" className="studio-skill-lower" />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const section = useRef<HTMLElement>(null);
  const quote = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const direction = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const slide = testimonials[active];

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      direction.current = 1;
      setActive((index) => (index + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  useEffect(() => {
    if (!quote.current || direction.current === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(quote.current, { x: direction.current * 14 }, {
      x: 0, duration: 0.46, ease: "power2.out", clearProps: "transform",
    });
    return () => { tween.revert(); };
  }, [active]);

  function change(step: number) {
    direction.current = step;
    setActive((index) => (index + step + testimonials.length) % testimonials.length);
  }

  return (
    <section className="studio-testimonials studio-pale" id="testimonials" aria-label="Client Testimonials" tabIndex={-1} ref={section}>
      <Photo src={homePhotos.mediaWall} alt="Living room concept with a built-in oak media wall" sizes="(min-width: 992px) 50vw, 100vw" className="studio-testimonial-photo" />
      <div className="studio-testimonial-content">
        <div className="studio-testimonial-heading"><Heading label="Client Testimonials">Working with <em>Nexnid.</em></Heading></div>
        <div className="studio-testimonial-slider" onPointerEnter={() => setPaused(true)}
          onPointerLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setPaused(false); }}
          onFocus={() => setPaused(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setPaused(false); }}>
          <div aria-live={paused ? "polite" : "off"} onPointerDown={(event) => { dragStart.current = event.clientX; }}
            onPointerUp={(event) => {
              if (dragStart.current === null) return;
              const delta = event.clientX - dragStart.current;
              dragStart.current = null;
              if (Math.abs(delta) > 35) change(delta < 0 ? 1 : -1);
            }} onPointerCancel={() => { dragStart.current = null; }}>
            <div ref={quote}>
              <blockquote>{slide.quote}</blockquote>
              <div className="studio-testimonial-author">
                <span className="testimonial-monogram" aria-hidden="true">N</span>
                <p><strong>{slide.name}</strong>{slide.project}</p>
              </div>
            </div>
          </div>
          <div className="studio-testimonial-bottom">
            <p>{active + 1} of {testimonials.length}</p>
            <div className="studio-slider-buttons">
              <button type="button" onClick={() => change(-1)} aria-label="Previous testimonial"><Arrow direction="left" /></button>
              <button type="button" onClick={() => change(1)} aria-label="Next testimonial"><Arrow /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Statistics() {
  return (
    <section className="studio-shell studio-statistics" aria-label="Nexnid’s published project statistics">
      {statistics.map(statistic => <p key={statistic.label}><StatisticValue {...statistic} /><span>{statistic.label}</span></p>)}
    </section>
  );
}

export default function StudioSections() {
  return (
    <>
      <main className="studio-content" id="main" tabIndex={-1}>
        <AboutSection />
        <WhyChooseUs />
        <ServiceShowcase />
        <ProjectGallery featured />
        <ProcessSection />
        <ApproachSection />
        <Statistics />
        <Testimonials />
        <InteriorPackages featured />
        <FaqList featured />
        <ContactSections demo />
      </main>
      <SiteFooter demo />
    </>
  );
}
