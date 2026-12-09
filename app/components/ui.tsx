import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import Image from "next/image";
import { company } from "../content";

export function Arrow({ direction = "right" }: { direction?: "right" | "diagonal" | "left" | "down" }) {
  return (
    <span className={`arrow arrow-${direction}`} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h17m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

export function NexnidLogo() {
  return (
    <span className="nexnid-logo" style={{ "--logo-image": `url("${company.logo}")` } as CSSProperties}>
      <Image src={company.logo} width={182} height={50} alt="Nexnid" loading="eager" />
    </span>
  );
}

export function Brand({ href = "/", onClick }: { href?: string; onClick?: MouseEventHandler<HTMLAnchorElement> } = {}) {
  return (
    <a href={href} onClick={onClick} className="brand" aria-label="Nexnid home">
      <NexnidLogo />
    </a>
  );
}

export function Action({ children, href, light = false, direction = "right", onClick }: { children: ReactNode; href: string; light?: boolean; direction?: "right" | "diagonal"; onClick?: MouseEventHandler<HTMLAnchorElement> }) {
  return <a href={href} onClick={onClick} className={`action${light ? " action-light" : ""}`}>{children}<Arrow direction={direction} /></a>;
}

export function Heading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow" data-rise>{label}</p>
      <h2 className="section-title" data-heading>{children}</h2>
    </div>
  );
}
