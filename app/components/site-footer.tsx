import { company, companyLinks, consultationUrl, demoEnquiryHref, demoNavigation, estimates, navigation } from "../content";
import { Action, Arrow, Brand } from "./ui";

export default function SiteFooter({ demo = false }: { demo?: boolean }) {
  const links = demo ? demoNavigation : navigation;
  return (
    <footer className="studio-footer" id={demo ? undefined : "contact"} tabIndex={-1}>
      <div className="studio-shell">
        <div className="studio-footer-top"><Brand href={demo ? "#top" : "/"} /><p>Interior design and execution</p></div>
        <div className="studio-footer-grid">
          <div>
            <h2>Explore Nexnid</h2>
            <ul>{links.slice(1).map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
          </div>
          <div>
            <h2>Helpful links</h2>
            {demo ? <ul><li><a href="#process">Our Process</a></li><li><a href="#faqs">FAQs</a></li></ul> : <ul>
              {estimates.map(([name, href]) => <li key={href}><a href={href}>{name} Estimate</a></li>)}
              {companyLinks.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}
            </ul>}
          </div>
          <div>
            <h2>Contact Us</h2>
            <p>{company.location}</p>
            <p><a href={company.phoneHref}>{company.phone}</a></p>
            <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
          </div>
          <div>
            <h2>Start a Project</h2>
            <p>Share your space and requirements for a personalized estimate.</p>
            <Action href={demo ? demoEnquiryHref : "/estimate/"} light>Get Free Estimate</Action>
            <p className="footer-consult"><a href={demo ? demoEnquiryHref : consultationUrl}>Free consultation <Arrow /></a></p>
          </div>
        </div>
        <p className="studio-footer-bottom">© {new Date().getFullYear()} Nexnid. All rights reserved.</p>
      </div>
    </footer>
  );
}

