import type { Metadata } from "next";
import InnerPage, { InnerPageCta } from "../components/inner-page";
import FaqList from "../components/faq-list";
import { enquiryUrl } from "../content";

export const metadata: Metadata = { title: "FAQs", description: "Answers to common questions about Nexnid’s consultations, projects, timelines, materials and after-sales support." };

export default function FaqPage() {
  return <InnerPage path="/faq/" label="FAQs" title={<>Frequently asked <em>questions.</em></>} introduction="Find out how consultations, design, installation and after-sales support work.">
    <FaqList />
    <InnerPageCta title={<>Still have <em>a question?</em></>} href={enquiryUrl} action="Ask Nexnid" />
  </InnerPage>;
}

