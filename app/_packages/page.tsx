import type { Metadata } from "next";
import InnerPage from "../components/inner-page";
import InteriorPackages from "../components/interior-packages";
import { innerPageMedia } from "../inner-page-media";

export const metadata: Metadata = { title: "Interior Packages", description: "Compare Nexnid’s Essentia, Elgenza and Luxuria interior packages, including materials, timelines and warranty terms." };

export default function PackagesPage() {
  return <InnerPage path="/packages/" label="Interior Packages" title={<>Choose the details <em>that feel like home.</em></>}
    introduction="Explore Essentia, Elgenza and Luxuria. Nexnid provides a tailored quote based on the space, materials and scope."
    image={{ ...innerPageMedia.wardrobe, edge: "rounded" }} action={{ href: "#packages", text: "Explore Packages" }}>
    <InteriorPackages />
  </InnerPage>;
}

