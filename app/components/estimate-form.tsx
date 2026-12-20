"use client";

import { useRef, useState, type FormEvent } from "react";
import { company } from "../content";
import { interiorPackages } from "../package-content";
import { Arrow } from "./ui";
import { SubmissionFeedback, useNexnidSubmission } from "./nexnid-submission";

const homeTypes = ["1 BHK", "2 BHK", "3 BHK", "4 BHK+"];
const rooms = ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Dining Room"];
const layouts = {
  "L-Shape": ["lshape_side1", "lshape_side2"],
  Straight: ["straight_length"],
  "U-Shape": ["ushape_side1", "ushape_side2", "ushape_side3"],
  Parallel: ["parallel_side1", "parallel_side2"],
} as const;
type Layout = keyof typeof layouts;

function Options({ name, values, multiselect = false }: { name: string; values: readonly string[]; multiselect?: boolean }) {
  return <div className="estimate-options">{values.map(value => (
    <label key={value}><input type={multiselect ? "checkbox" : "radio"} name={name} value={value} required={!multiselect} /><span>{value}</span></label>
  ))}</div>;
}

export default function EstimateForm({ kitchen = false }: { kitchen?: boolean }) {
  const [step, setStep] = useState(0);
  const [layout, setLayout] = useState<Layout | "">("");
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const steps = kitchen ? ["Layout", "Dimensions", "Package", "Your Details"] : ["BHK Type", "Select Rooms", "Package", "Your Details"];
  const path = kitchen ? "/estimate-kitchen" : "/estimate";
  const endpoint = kitchen ? "/form-handler-estimate-kitchen.php" : "/form-handler-estimate.php";
  const submission = useNexnidSubmission(endpoint, () => {
    setLayout("");
    changeStep(0);
  });

  function changeStep(value: number) {
    setError("");
    setStep(value);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function next() {
    const current = form.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("fieldset:not([hidden]) input, fieldset:not([hidden]) select");
    if (Array.from(current || []).some(input => !input.reportValidity())) return;
    if (!kitchen && step === 1 && !form.current?.querySelector('input[name="rooms[]"]:checked')) {
      setError("Select at least one room.");
      return;
    }
    changeStep(step + 1);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    if (step < steps.length - 1) {
      event.preventDefault();
      next();
      return;
    }
    submission.submit(event);
  }

  return (
    <form className="site-form estimate-form" method="post" action={company.url + endpoint}
      encType="multipart/form-data" ref={form} onSubmit={submit}>
      <input type="hidden" name="service_type" value={kitchen ? "Kitchen" : "Full Interior"} />
      <ol className="estimate-steps" aria-label="Estimate progress">
        {steps.map((name, index) => <li key={name} aria-current={index === step ? "step" : undefined}><span>{index + 1}</span>{name}</li>)}
      </ol>
      <h2 className="estimate-step-title" ref={heading} tabIndex={-1}>{steps[step]}</h2>
      <fieldset hidden={step !== 0}>
        <legend className="sr-only">{steps[0]}</legend>
        {kitchen ? (
          <div className="estimate-options">
            {(Object.keys(layouts) as Layout[]).map(value => (
              <label key={value}><input type="radio" name="kitchen_layout" value={value} onChange={() => setLayout(value)} required /><span>{value}</span></label>
            ))}
          </div>
        ) : <Options name="bhk_type" values={homeTypes} />}
      </fieldset>
      <fieldset hidden={step !== 1}>
        <legend className="sr-only">{steps[1]}</legend>
        {kitchen ? (
          <div className="form-grid">{layout && layouts[layout].map((name, index) => (
            <label className="form-field" key={name}><span>{layout === "Straight" ? "Length" : `Side ${index + 1} length`}</span>
              <select name={name} defaultValue="" required>
                <option value="" disabled>Select length</option>
                {[3, 4, 5, 6, 7, 8].map(length => <option value={length} key={length}>{length} feet</option>)}
              </select>
            </label>
          ))}</div>
        ) : <Options name="rooms[]" values={rooms} multiselect />}
      </fieldset>
      <fieldset hidden={step !== 2}>
        <legend className="sr-only">Choose an interior package</legend>
        <div className="estimate-options">
          {interiorPackages.map((tier, index) => (
            <label key={tier.slug}>
              <input type="radio" name="package" value={kitchen ? ["Essentia", "Premium", "Luxury"][index] : tier.name} required />
              <span>{tier.name}<small>{tier.tagline}</small></span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset hidden={step !== 3}>
        <legend className="sr-only">Contact details</legend>
        <div className="form-grid">
          <label className="form-field"><span>Full Name</span><input name="full_name" autoComplete="name" required /></label>
          <label className="form-field"><span>Contact Number</span><input type="tel" name="contact_number" autoComplete="tel-national" pattern="[0-9]{10}" title="Enter a 10-digit mobile number" required /></label>
          <label className="form-field"><span>Email</span><input type="email" name="email" autoComplete="email" required /></label>
          <label className="form-field"><span>Project Location</span><input name="project_location" autoComplete="address-level2" required /></label>
        </div>
      </fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        {step > 0 && <button type="button" className="action action-light" onClick={() => changeStep(step - 1)}><Arrow direction="left" /> Previous</button>}
        {step < steps.length - 1 ? <button type="button" className="action" onClick={next}>Next <Arrow /></button> : <button type="submit" className="action" disabled={submission.pending}>{submission.pending ? "Sending…" : "Request Estimate"} <Arrow /></button>}
      </div>
      <SubmissionFeedback feedback={submission.feedback} />
      <p className="form-alternate"><a href={company.url + path}>Use Nexnid’s hosted estimate form</a></p>
    </form>
  );
}

