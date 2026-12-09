"use client";

import { useRef, useState } from "react";
import { demoEnquiryHref, whatsapp } from "../content";
import { homePhotos } from "../home-media";
import { interiorPackages } from "../package-content";
import { Photo } from "./photo";
import { Action, Arrow, Heading } from "./ui";

const homePackageImages: Partial<Record<string, string>> = { essentia: homePhotos.kitchen, elgenza: homePhotos.wardrobe };

export default function InteriorPackages({ featured = false }: { featured?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof interiorPackages)[number]>(interiorPackages[0]);

  return (
    <section className="studio-section studio-journal" id="packages" aria-label="Interior packages" tabIndex={-1}>
      <div className="studio-shell">
        {featured && <div className="studio-split">
          <Heading label="Interior Packages">Finishes and details <em>for your home.</em></Heading>
          <p data-rise="0.2">Compare the Essentia, Elgenza and Luxuria scopes. Nexnid provides pricing through a personalized estimate.</p>
        </div>}
        <div className="studio-journal-grid">
          {interiorPackages.map((tier, index) => {
            const concept = featured ? homePackageImages[tier.slug] : undefined;
            return (
              <article className="studio-post" key={tier.slug} data-rise={index * .15}>
                <Photo src={concept ?? tier.image} alt="" sizes="(min-width: 992px) 31vw, (min-width: 576px) 50vw, 100vw" />
                <h3>{tier.name}</h3>
                <p>{tier.tagline}</p>
                <p className="package-warranty">{tier.years}-year manufacturing-defect warranty</p>
                {!featured && <ul className="package-summary">{tier.summary.map(item => <li key={item}>{item}</li>)}</ul>}
                <button type="button" aria-haspopup="dialog" aria-label={`View ${tier.name} inclusions`} onClick={() => {
                  setSelected(tier);
                  dialog.current?.showModal();
                }}>View Full Inclusions <Arrow /></button>
              </article>
            );
          })}
        </div>
        {featured ? <div className="studio-center-action"><Action href={demoEnquiryHref}>Request a Quote</Action></div> : (
          <div className="package-comparison">
            <h2 className="section-title">Compare packages</h2>
            <div className="comparison-scroll" role="region" aria-label="Package comparison table" tabIndex={0}>
              <table>
                <thead><tr><th scope="col">Feature</th>{interiorPackages.map(tier => <th scope="col" key={tier.slug}>{tier.name}</th>)}</tr></thead>
                <tbody>
                  {(["kitchen", "wardrobes", "lighting", "design", "installation", "years"] as const).map((key, index) => (
                    <tr key={key}><th scope="row">{["Kitchen", "Wardrobes", "Ceiling and lighting", "Design", "Production and installation", "Warranty"][index]}</th>{interiorPackages.map(tier => <td key={tier.slug}>{key === "years" ? `${tier.years} years` : tier[key]}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="studio-center-action"><Action href="/estimate/">Request a Quote</Action> <Action href={whatsapp("Hi, I would like to know more about customizing my package")} light>Customize Your Package</Action></div>
          </div>
        )}
      </div>
      <dialog ref={dialog} className="studio-article-dialog package-dialog" aria-labelledby="package-dialog-title" data-lenis-prevent>
        <div className="studio-article-header"><p>Interior Packages</p><button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button></div>
        <h2 id="package-dialog-title">{selected.name} inclusions</h2>
        <h3>Scope</h3>
        <ul>{selected.scope.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Materials and finishes</h3>
        <ul>{selected.materials.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Timeline</h3>
        <p>Design takes {selected.design}. Production and installation take {selected.installation}{selected.slug === "luxuria" ? ", phased for large homes" : ""}.</p>
        <h3>Warranty and service</h3><p>{selected.warranty}</p>
        <h3>Upgrade options</h3><p>{selected.upgrade}</p>
        <Action href={whatsapp(`Hi, I would like to know more about your ${selected.name} package services`)}>Discuss {selected.name}</Action>
      </dialog>
    </section>
  );
}

