import type { Metadata } from "next";
import EstimatePageContent from "../components/estimate-page";

export const metadata: Metadata = { title: "Kitchen Estimate", description: "Share your kitchen layout, dimensions and package preference for a free Nexnid estimate." };

export default function KitchenEstimatePage() {
  return <EstimatePageContent kitchen />;
}

