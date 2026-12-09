import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage, { InnerPageCta } from "../../components/inner-page";
import { Photo } from "../../components/photo";
import { Heading } from "../../components/ui";
import { enquiryUrl } from "../../content";
import { serviceGroups } from "../../service-groups";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceGroups.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = serviceGroups.find(service => service.slug === slug);
  if (!group) notFound();
  return { title: group.name, description: group.introduction };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const group = serviceGroups.find(service => service.slug === slug);
  if (!group) notFound();

  return <InnerPage path="/services/" label="Interior Services" title={group.name} introduction={group.introduction}
    image={{ src: group.image, alt: `${group.name} from Nexnid’s service gallery`, edge: "stepped" }} action={{ href: "#scope", text: "Explore the Scope" }}>
    <section className="studio-section" id="scope" tabIndex={-1}>
      <div className="studio-shell">
        <Heading label={group.name}>What Nexnid <em>can help with.</em></Heading>
        <div className="service-scope-grid">
          {group.services.map(service => <article className="content-card" key={service.slug} id={service.slug}>
            {service.image && <Photo src={service.image} alt="" sizes="(min-width: 1000px) 28vw, (min-width: 576px) 46vw, 100vw" />}
            <div><h3>{service.name}</h3>{service.description && <p>{service.description}</p>}</div>
          </article>)}
        </div>
        <ul className="inner-link-list"><li><a href="/services/#services">Explore all services</a></li></ul>
      </div>
    </section>
    <InnerPageCta title={<>Tell us about <em>your space.</em></>} href={enquiryUrl} action="Send an Enquiry" />
  </InnerPage>;
}
