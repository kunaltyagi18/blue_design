import type { Metadata } from "next";
import EstimatePageContent from "../components/estimate-page";

export const metadata: Metadata = { title: "Full Interior Estimate", description: "Tell Nexnid about your home, selected rooms and preferred interior package to request a free estimate." };

export default function EstimatePage() {
  return <EstimatePageContent />;
}

