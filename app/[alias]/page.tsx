import { notFound } from "next/navigation";
import { demoNavigation } from "../content";

// The static demo has one homepage. Old bookmarks may only select a known
// section, never a destination supplied through the query string or hash.
const sections = new Map<string, string>([
  ...demoNavigation.slice(1).map(([, hash]) => [hash.slice(1), hash] as const),
  ["faq", "#faqs"],
  ["estimate", "#enquiry"],
  ["estimate-kitchen", "#enquiry"],
  ["process", "#process"],
]);

export const dynamicParams = false;
export const metadata = { robots: { index: false } };

export function generateStaticParams() {
  return Array.from(sections.keys(), alias => ({ alias }));
}

export default async function SectionRedirect({ params }: { params: Promise<{ alias: string }> }) {
  const hash = sections.get((await params).alias);
  if (!hash) notFound();
  const href = "/" + hash;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <a href={href}>Continue to Nexnid</a>
    </>
  );
}
