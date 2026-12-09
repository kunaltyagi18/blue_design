"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { setupPageMotion } from "./motion";
import PageIntro, { type PageIntroProps } from "./page-intro";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import { Action } from "./ui";

export default function InnerPage({ path, className, children, ...intro }: PageIntroProps & {
  path: string;
  className?: string;
  children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return setupPageMotion(root.current);
  }, []);

  return (
    <div ref={root} className={className ? `inner-page ${className}` : "inner-page"}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader path={path} />
      <main className="studio-content" id="main" tabIndex={-1}>
        <PageIntro {...intro} />
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function InnerPageCta({ title, description, href, action }: { title: ReactNode; description?: string; href: string; action: string }) {
  return (
    <section className="inner-page-cta">
      <div className="studio-shell">
        <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
        <Action href={href} direction="diagonal" light>{action}</Action>
      </div>
    </section>
  );
}

