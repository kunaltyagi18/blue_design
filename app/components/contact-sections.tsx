import EnquiryForm from "./enquiry-forms";
import type { PageIntroProps } from "./page-intro";
import { Photo } from "./photo";
import { Action, Arrow, Heading } from "./ui";
import { company, consultationUrl, whatsapp } from "../content";
import { innerPageMedia } from "../inner-page-media";

export const contactIntro = {
  label: "Contact",
  title: <>Let’s talk about <em>your home.</em></>,
  introduction: "Call, WhatsApp or send your brief to Nexnid to request a free consultation.",
  image: innerPageMedia.consultation,
  action: { href: "#enquiry", text: "Send an Enquiry" },
} satisfies PageIntroProps;

const mapArea = encodeURIComponent("Thane, Maharashtra");
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapArea}`;
const contactIcons = {
  phone: "M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-2 3a12 12 0 0 1-7-7l3-2-2-5Z",
  email: "M3 5h18v14H3zM3 6l9 7 9-7",
  pin: "M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
};

function ContactIcon({ name }: { name: keyof typeof contactIcons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={contactIcons[name]} /></svg>;
}

export default function ContactSections({ demo = false }: { demo?: boolean }) {
  const enquiry = (
    <section className={`studio-section contact-enquiry${demo ? " inner-page contact-compact" : ""}`} id={demo ? "contact" : "enquiry"} aria-label="Contact Nexnid" tabIndex={-1}>
      <div className="studio-shell contact-enquiry-grid">
        <div className="contact-channels">
          <Heading label={demo ? "Contact" : "Reach Us"}>{demo ? <>Let’s talk about <em>your home.</em></> : <>Contact <em>details.</em></>}</Heading>
          {demo && <p className="studio-lead">Share your plans for a free consultation.</p>}
          <address><dl className="inner-contact-details">
            <div><dt><span className="contact-icon"><ContactIcon name="phone" /></span>{demo ? "Phone" : "Phone and WhatsApp"}</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
            <div><dt><span className="contact-icon"><ContactIcon name="email" /></span>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt><span className="contact-icon"><ContactIcon name="pin" /></span>Location</dt><dd>{demo ? <a href={mapLink}>{company.location} <Arrow direction="diagonal" /></a> : company.location}</dd></div>
          </dl></address>
          <div className="contact-text-links">
            <a href={whatsapp("Hi Nexnid, I have a question about my interiors.")}>Chat on WhatsApp <Arrow direction="diagonal" /></a>
            {!demo && <a href={consultationUrl}>Book a Free Consultation <Arrow direction="diagonal" /></a>}
          </div>
        </div>
        <div id={demo ? "enquiry" : undefined} tabIndex={demo ? -1 : undefined}>
          {demo ? <h3 className="compact-enquiry-title">Send an enquiry</h3> : (
            <div className="form-heading"><Heading label="Send an Enquiry">Tell us about <em>your project.</em></Heading></div>
          )}
          <EnquiryForm kind="contact" showHostedForm={!demo} compact={demo} />
        </div>
      </div>
    </section>
  );

  if (demo) return enquiry;

  return (
    <>
      {enquiry}
      <section className="studio-section contact-location" id="studio" tabIndex={-1}>
        <div className="studio-shell contact-location-grid">
          <div>
            <Heading label="Our Location">Find Nexnid <em>in Thane.</em></Heading>
            <p className="studio-lead">Call or message us to arrange a consultation and confirm where to meet.</p>
            <address className="contact-location-address"><span className="contact-icon"><ContactIcon name="pin" /></span><span><strong>{company.name}</strong>{company.location}</span></address>
            <Action href={consultationUrl} direction="diagonal">Arrange a Consultation</Action>
            <div className="contact-text-links"><a href={company.phoneHref}>Call Nexnid <Arrow direction="diagonal" /></a></div>
          </div>
          <div className="contact-location-card">
            <div className="contact-location-image">
              <Photo src="/nexnid/services/service-projects/modular_kitchen.jpg" alt="Modular kitchen from Nexnid’s interior gallery" sizes="(max-width: 767px) 100vw, 55vw" />
              <span className="page-photo-caption">From our interior gallery</span>
            </div>
            <a className="contact-map" href={mapLink}>
              <span className="contact-map-pin"><ContactIcon name="pin" /></span>
              <strong>Thane, Maharashtra</strong>
              <span className="contact-map-action">Open in Google Maps <Arrow direction="diagonal" /></span>
            </a>
          </div>
        </div>
      </section>
      <section className="contact-project-cta">
        <div className="studio-shell">
          <div className="contact-project-panel">
            <h2 className="section-title">Ready to plan <em>your interiors?</em></h2>
            <p>Share your space, ideas and priorities to start planning with Nexnid.</p>
            <Action href="#enquiry" direction="diagonal" light>Start an Enquiry</Action>
          </div>
        </div>
      </section>
    </>
  );
}
