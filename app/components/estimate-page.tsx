import { innerPageMedia } from "../inner-page-media";
import EstimateForm from "./estimate-form";
import InnerPage from "./inner-page";
import { Arrow, Heading } from "./ui";

export default function EstimatePageContent({ kitchen = false }: { kitchen?: boolean }) {
  const introduction = kitchen
    ? "Share your kitchen layout, dimensions and preferred package for a tailored quote."
    : "Select your home type, rooms and package so Nexnid can prepare a tailored estimate.";
  const image = kitchen ? innerPageMedia.kitchen : innerPageMedia.living;

  return <InnerPage path={kitchen ? "/estimate-kitchen/" : "/estimate/"} label="Free Interior Estimate"
    title={kitchen ? <>Plan your <em>modular kitchen.</em></> : <>Plan your <em>home interiors.</em></>} introduction={introduction}
    image={{ ...image, edge: "straight" }}>
    <section className="studio-section">
      <div className="studio-shell contact-layout estimate-layout">
        <aside>
          <Heading label="Your Project">{kitchen ? <>Kitchen <em>estimate.</em></> : <>Full interior <em>estimate.</em></>}</Heading>
          <p className="studio-lead">{kitchen ? "Choose the layout that matches your kitchen and have your wall lengths ready." : "Choose which rooms you want to design. You can compare package specifications before making a selection."}</p>
          <ul className="inner-link-list">
            <li><a href="/packages/">Compare Interior Packages <Arrow direction="diagonal" /></a></li>
            <li><a href={kitchen ? "/estimate/" : "/estimate-kitchen/"}>{kitchen ? "Get a Full Interior Estimate" : "Get a Kitchen Estimate"} <Arrow direction="diagonal" /></a></li>
          </ul>
        </aside>
        <EstimateForm kitchen={kitchen} />
      </div>
    </section>
  </InnerPage>;
}
