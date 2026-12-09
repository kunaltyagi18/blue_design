"use client";

import { useEffect, useRef } from "react";
import { consultationUrl, demoEnquiryHref, demoNavigation, estimates, navigation } from "../content";
import { Action, Brand } from "./ui";

function CalculatorMenu({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const active = estimates.some(([, href]) => href === path);

  return (
    <details className="calculator-menu" ref={menu} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }} onKeyDown={(event) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      event.preventDefault();
      event.stopPropagation();
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    }}>
      <summary className={active ? "calculator-active" : undefined}>Estimates</summary>
      <div className="calculator-links">
        {estimates.map(([name, href]) => (
          <a key={href} href={href} aria-current={href === path ? "page" : undefined} onClick={onNavigate}>{name}</a>
        ))}
      </div>
    </details>
  );
}

function Navigation({ path, mobile, demo, onNavigate }: { path: string; mobile?: boolean; demo: boolean; onNavigate?: () => void }) {
  const links = demo ? demoNavigation : navigation;
  const current = demo ? "#top" : path;
  return (
    <nav className={mobile ? undefined : "desktop-nav"} aria-label={mobile ? "Mobile navigation" : "Main navigation"}>
      {links.map(([name, href]) => (
        <a key={href} href={href} aria-current={href === current ? "page" : undefined} onClick={onNavigate}>{name}</a>
      ))}
      {!demo && <CalculatorMenu path={path} onNavigate={onNavigate} />}
    </nav>
  );
}

export default function SiteHeader({ path = "/", insideHero = false }: { path?: string; insideHero?: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const consultationHref = insideHero ? demoEnquiryHref : consultationUrl;
  const homeHref = insideHero ? "#top" : "/";

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className={insideHero ? "hero-header" : "hero-header page-header"}>
      <div className="shell header-inner">
        <Brand href={homeHref} />
        <Navigation path={path} demo={insideHero} />
        <div className="header-cta"><Action href={consultationHref} direction="diagonal">Book Free Consultation</Action></div>
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => menu.current?.showModal()}><span /><span /><span /></button>
        <dialog id="site-menu" className="mobile-menu" ref={menu} aria-label="Site menu" data-lenis-prevent onClick={event => {
          if (event.target === event.currentTarget) close();
        }}>
          <button type="button" className="menu-close" aria-label="Close menu" autoFocus onClick={close} />
          <div className="mobile-menu-panel">
            <Navigation path={path} mobile demo={insideHero} onNavigate={close} />
            <Action href={consultationHref} direction="diagonal" onClick={close}>Book Free Consultation</Action>
          </div>
        </dialog>
      </div>
    </header>
  );
}

