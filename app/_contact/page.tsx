import type { Metadata } from "next";
import ContactSections, { contactIntro } from "../components/contact-sections";
import InnerPage from "../components/inner-page";

export const metadata: Metadata = { title: "Contact Us", description: "Get in touch with Nexnid in Thane, Mumbai for a free interior design consultation." };

export default function ContactPage() {
  return <InnerPage path="/contact/" className="contact-page" {...contactIntro}><ContactSections /></InnerPage>;
}

