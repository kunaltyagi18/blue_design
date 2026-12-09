import type { MetadataRoute } from "next";
import { company } from "./content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", company.url).href }];
}
