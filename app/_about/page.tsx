import type { Metadata } from "next";
import InnerPage, { InnerPageCta } from "../components/inner-page";
import { Statistics } from "../components/studio-sections";
import { Photo } from "../components/photo";
import { Action, Heading } from "../components/ui";
import { approach, enquiryUrl, planningProcess } from "../content";
import { innerPageMedia } from "../inner-page-media";

export const metadata: Metadata = { title: "About Us", description: "Meet Nexnid, a Mumbai-based interior design and execution studio." };

export default function AboutPage() {
  return <InnerPage path="/about/" label="About Nexnid" title={<>Thoughtful design. <em>One team from start to finish.</em></>}
    introduction="A Mumbai-based interior studio focused on practical layouts, thoughtful materials and accountable execution."
    image={{ ...innerPageMedia.studio, edge: "diagonal" }} action={{ href: "#our-story", text: "Our Story" }}>
    <section className="studio-section" id="our-story" tabIndex={-1}>
      <div className="studio-shell studio-about-grid inner-story">
        <Photo src="/nexnid/about_us-transformed.png" alt="Interior from Nexnid’s studio gallery" sizes="(min-width: 992px) 48vw, 100vw" className="about-page-photo" />
        <div>
          <Heading label="Who We Are">The team <em>behind your interiors.</em></Heading>
          <p className="studio-lead" data-rise>Nexnid plans and executes interiors from the first layout through material selection, build and final styling. The studio’s philosophy emphasizes clarity, usability and precision in the details.</p>
          <div className="page-inline-action"><Action href={enquiryUrl}>Talk to Nexnid</Action></div>
        </div>
      </div>
    </section>
    <section className="studio-section inner-principles studio-pale">
      <div className="studio-shell">
        <Heading label="What Sets Us Apart">One team, <em>a clear scope.</em></Heading>
        <div className="content-card-grid planning-grid">{approach.map(item => <article className="content-card" data-rise key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
      </div>
    </section>
    <section className="studio-section studio-pale">
      <div className="studio-shell">
        <Heading label="How We Work">Discovery to <em>handover.</em></Heading>
        <div className="content-card-grid planning-grid">
          {planningProcess.map(item => <article className="content-card" data-rise key={item.title}>
            <Photo src={item.image} alt="" sizes="(min-width: 992px) 25vw, (min-width: 600px) 50vw, 100vw" />
            <div><h3>{item.title}</h3><p>{item.text}</p></div>
          </article>)}
        </div>
        <div className="page-inline-action"><Action href="/about/process/" direction="diagonal">See the Full Process</Action></div>
      </div>
    </section>
    <Statistics />
    <InnerPageCta title={<>Let’s plan <em>your interiors.</em></>} href={enquiryUrl} action="Discuss a Project" />
  </InnerPage>;
}

