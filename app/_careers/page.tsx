import type { Metadata } from "next";
import InnerPage from "../components/inner-page";
import EnquiryForm from "../components/enquiry-forms";
import { Heading } from "../components/ui";
import { innerPageMedia } from "../inner-page-media";

export const metadata: Metadata = { title: "Careers", description: "Explore Nexnid’s team and submit an application." };

export default function CareersPage() {
  return <InnerPage path="/careers/" label="Careers at Nexnid" title={<>Build your career <em>in interiors.</em></>}
    introduction="Join the team that designs and delivers interiors across India."
    image={innerPageMedia.studio} action={{ href: "#application", text: "Apply to Nexnid" }}>
    <section className="studio-section" id="application" tabIndex={-1}><div className="studio-shell contact-layout">
      <div>
        <Heading label="Life at Nexnid">Grow with <em>the team.</em></Heading>
        <ul className="program-steps">
          <li><strong>Career growth.</strong> Nexnid describes career paths, promotions and skill development opportunities.</li>
          <li><strong>Learning and development.</strong> Its careers page lists training, workshops and certifications.</li>
          <li><strong>Collaboration.</strong> Work alongside design and execution teams in a creative environment.</li>
          <li><strong>Benefits.</strong> Nexnid lists health insurance and performance incentives.</li>
        </ul>
      </div>
      <div><div className="form-heading"><Heading label="Applications">Submit <em>your application.</em></Heading></div><EnquiryForm kind="career" /></div>
    </div></section>
  </InnerPage>;
}

