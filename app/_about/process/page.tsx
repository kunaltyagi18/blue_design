import type { Metadata } from "next";
import InnerPage, { InnerPageCta } from "../../components/inner-page";
import ProcessTimeline from "../../components/process-timeline";
import { Heading } from "../../components/ui";
import { enquiryUrl } from "../../content";

export const metadata: Metadata = { title: "Our Interior Design Process", description: "Follow Nexnid’s interior design and execution process from your first consultation through installation and handover." };

export default function ProcessPage() {
  return <InnerPage path="/about/" label="Our Process" title={<>From first conversation <em>to move-in.</em></>}
    introduction="See how Nexnid plans, finalizes and installs your interiors, from meeting your designer to the final inspection.">
    <section className="studio-section inner-process">
      <div className="studio-shell">
        <Heading label="Design and Execution">The steps <em>in your project.</em></Heading>
        <ProcessTimeline />
      </div>
    </section>
    <InnerPageCta title={<>Ready to <em>talk interiors?</em></>} href={enquiryUrl} action="Book a Consultation" />
  </InnerPage>;
}
