import type { Metadata } from "next";
import InnerPage, { InnerPageCta } from "../components/inner-page";
import ProjectGallery from "../components/project-gallery";
import { enquiryUrl } from "../content";
import { innerPageMedia } from "../inner-page-media";

export const metadata: Metadata = { title: "Projects", description: "Explore Nexnid’s published project gallery across Mumbai, Thane and Navi Mumbai." };

export default function ProjectsPage() {
  return <InnerPage path="/projects/" label="Our Projects" title={<>A closer look at <em>our work.</em></>}
    introduction="Browse Nexnid’s published interior and design projects across Mumbai, Thane and Navi Mumbai."
    image={{ ...innerPageMedia.portfolio, edge: "asymmetric" }} action={{ href: "#projects", text: "View Projects" }}>
    <ProjectGallery />
    <InnerPageCta title={<>Have a space <em>of your own in mind?</em></>} href={enquiryUrl} action="Discuss a Project" />
  </InnerPage>;
}

