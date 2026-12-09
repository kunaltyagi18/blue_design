import type { ReactNode } from "react";
import { Photo } from "./photo";
import { Action } from "./ui";

export type PageIntroProps = {
  label: string;
  title: ReactNode;
  introduction?: string;
  image?: { src: string; alt: string; caption?: string; edge?: "stepped" | "asymmetric" | "rounded" | "diagonal" | "straight" };
  action?: { href: string; text: string };
};

export default function PageIntro({ label, title, introduction, image, action, subsection = false }: PageIntroProps & { subsection?: boolean }) {
  const Title = subsection ? "h2" : "h1";
  return (
    <section className={`page-intro${image ? " page-intro-split" : ""}`}>
      <div className="page-intro-copy">
        <p className="page-kicker">{label}</p>
        <Title className="page-intro-title">{title}</Title>
        {introduction && <p className="page-intro-description">{introduction}</p>}
        {action && <Action href={action.href} direction="diagonal">{action.text}</Action>}
      </div>
      {image && <div className="page-intro-media" data-edge={image.edge}>
        <Photo src={image.src} alt={image.alt} sizes="(max-width: 767px) 100vw, 58vw" className="page-intro-photo" eager={!subsection} />
        {image.caption && <span className="page-photo-caption">{image.caption}</span>}
      </div>}
    </section>
  );
}
