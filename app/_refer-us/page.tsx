import type { Metadata } from "next";
import InnerPage from "../components/inner-page";
import EnquiryForm from "../components/enquiry-forms";
import { Heading } from "../components/ui";

export const metadata: Metadata = { title: "Refer a Friend", description: "Read Nexnid’s referral program and share a referral with the team." };

export default function ReferralPage() {
  return <InnerPage path="/refer-us/" label="Referral Program" title={<>Refer <em>a friend.</em></>}
    introduction="Nexnid advertises up to ₹25,000 in cash or gift vouchers once a referred project is confirmed."
    action={{ href: "#referral", text: "Share a Referral" }}>
    <section className="studio-section" id="referral" tabIndex={-1}>
      <div className="studio-shell contact-layout">
        <div>
          <Heading label="Referral Program">How it <em>works.</em></Heading>
          <ol className="program-steps">
            <li><strong>Share their details.</strong> Refer a friend or family member who is considering an interiors project.</li>
            <li><strong>Nexnid gets in touch.</strong> Its client relations team will discuss their requirements.</li>
            <li><strong>Receive the reward.</strong> Nexnid’s published program applies once the referred project is confirmed.</li>
          </ol>
        </div>
        <div><div className="form-heading"><Heading label="Refer a Friend">Share <em>their details.</em></Heading></div><EnquiryForm kind="referral" /></div>
      </div>
    </section>
  </InnerPage>;
}

