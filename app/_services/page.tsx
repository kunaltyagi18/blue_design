import type { Metadata } from "next";
import InnerPage, { InnerPageCta } from "../components/inner-page";
import { Photo } from "../components/photo";
import ProcessTimeline from "../components/process-timeline";
import { Action, Arrow, Heading } from "../components/ui";
import { enquiryUrl } from "../content";
import { innerPageMedia } from "../inner-page-media";
import { serviceGroups } from "../service-groups";

export const metadata: Metadata = { title: "Interior Design Services", description: "Explore Nexnid’s modular kitchens, wardrobes, furniture, room design and interior finishes." };

export default function ServicesPage() {
  return <InnerPage path="/services/" label="Our Services" title={<>Interior design <em>for the way you live.</em></>}
    introduction="Explore Nexnid’s interior design, custom furniture and execution services."
    image={{ ...innerPageMedia.kitchen, edge: "stepped" }} action={{ href: "#services", text: "Explore Services" }}>
    <section className="studio-section" id="services" tabIndex={-1}>
      <div className="studio-shell">
        <Heading label="Interior Services">Find the right scope <em>for your home.</em></Heading>
        <div className="service-catalogue">
          {serviceGroups.map(group => <article className="service-category" key={group.slug}>
            <Photo src={group.image} alt="" sizes="(min-width: 768px) 29vw, 100vw" />
            <div className="service-category-body">
              <h3><a href={group.href}>{group.name}<Arrow direction="diagonal" /></a></h3>
              <ul>
                {group.services.map(service => <li key={service.slug} id={service.slug}><a href={`${group.href}#${service.slug}`}>{service.name}</a></li>)}
              </ul>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="studio-section inner-process">
      <div className="studio-shell">
        <Heading label="Our Process">From first conversation <em>to handover.</em></Heading>
        <ProcessTimeline />
        <div className="page-inline-action"><Action href="/about/process/" light direction="diagonal">Explore Our Process</Action></div>
      </div>
    </section>
    <InnerPageCta title={<>Planning an <em>interior project?</em></>} description="Share your space and requirements with Nexnid." href={enquiryUrl} action="Discuss a Project" />
  </InnerPage>;
}

