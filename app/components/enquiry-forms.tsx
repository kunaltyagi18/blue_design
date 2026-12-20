"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { contactError, contactRules } from "./contact-validation";
import { company } from "../content";
import { serviceGroups } from "../service-groups";
import { Arrow } from "./ui";
import { SubmissionFeedback, useNexnidSubmission } from "./nexnid-submission";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "file" | "textarea";
  optional?: boolean;
  choices?: readonly string[];
  pattern?: string;
  autoComplete?: string;
  wide?: boolean;
  brief?: boolean;
};
const mobile = "[6-9][0-9]{9}";
const contactFields: Field[] = [
  { name: "username", label: "Name", autoComplete: "name" },
  { name: "phone", label: "Mobile Number", type: "tel", pattern: mobile, autoComplete: "tel-national" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", wide: true },
  { name: "service", label: "Service of Interest", choices: ["Full-home interiors", ...serviceGroups.map(({ name }) => name), "Help choosing a service"], optional: true, wide: true, brief: true },
  { name: "project_location", label: "Project Location", autoComplete: "address-level2" },
  { name: "target_start", label: "Preferred Start", choices: ["Ready to start", "Within the next few months", "Still planning"], optional: true, brief: true },
  { name: "message", label: "Message", type: "textarea" },
  { name: "budget", label: "Budget in ₹", optional: true, brief: true },
  { name: "contact_preference", label: "Preferred Contact Method", choices: ["Phone call", "WhatsApp", "Email"], optional: true, brief: true },
];
const contactBriefFields = contactFields.filter(field => field.brief);
const essentialContactFields = contactFields.filter(field => !field.optional).map(field => ({ ...field, wide: false }));
const referralFields: Field[] = [
  { name: "referrer_name", label: "Your Name", autoComplete: "name" },
  { name: "referrer_email", label: "Your Email", type: "email", autoComplete: "email" },
  { name: "referrer_phone", label: "Your Phone", type: "tel", autoComplete: "tel" },
  { name: "friend_name", label: "Friend’s Name" },
  { name: "friend_phone", label: "Friend’s Phone", type: "tel" },
  { name: "friend_email", label: "Friend’s Email", type: "email" },
  { name: "message", label: "Additional Message", type: "textarea", optional: true },
];
const careerFields: Field[] = [
  { name: "full_name", label: "Full Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
  { name: "location", label: "Current Location", autoComplete: "address-level2" },
  { name: "position", label: "Position", choices: ["Interior Designer", "Project Manager", "3D Visualizer", "Sales Executive", "Other"] },
  { name: "experience", label: "Experience", choices: ["0-1 Years", "1-3 Years", "3-5 Years", "5-8 Years", "8+ Years"] },
  { name: "current_ctc", label: "Current CTC" },
  { name: "expected_ctc", label: "Expected CTC" },
  { name: "notice_period", label: "Notice Period", choices: ["Immediate", "15 Days", "1 Month", "2 Months", "3 Months"] },
  { name: "portfolio_url", label: "Portfolio URL", type: "url", optional: true },
  { name: "resume", label: "Résumé", type: "file" },
  { name: "cover_letter", label: "Cover Letter", type: "textarea" },
];

const forms = {
  contact: { fields: contactFields, endpoint: "/form-handler.php", route: "/contact", submit: "Send Message" },
  referral: { fields: referralFields, endpoint: "/form-handler.php", route: "/refer-us", submit: "Submit Referral" },
  career: { fields: careerFields, endpoint: "/form-handler-career.php", route: "/careers", submit: "Submit Application" },
} as const;

function FieldControl({ field, contact = false, error }: { field: Field; contact?: boolean; error?: string }) {
  const rule = contact ? contactRules[field.name] : undefined;
  const errorId = `contact-${field.name}-error`;
  const props = {
    name: field.name, required: !field.optional, autoComplete: field.autoComplete,
    "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId : undefined,
  };
  const limits = { minLength: rule?.min, maxLength: rule?.max };
  return (
    <label className={`form-field${field.wide || field.type === "textarea" ? " form-field-wide" : ""}`}>
      <span>{field.label}{field.optional && <small> (optional)</small>}</span>
      {field.choices ? (
        <select {...props} defaultValue="">
          <option value="" disabled={!field.optional}>Select {field.label.toLowerCase()}</option>
          {field.choices.map(option => <option key={option}>{option}</option>)}
        </select>
      ) : field.type === "textarea" ? <textarea rows={4} {...props} {...limits} /> : (
        <input {...props} {...limits} type={field.type || "text"} pattern={field.pattern}
          inputMode={field.type === "tel" ? "numeric" : undefined} title={rule?.hint}
          accept={field.type === "file" ? ".pdf,.doc,.docx" : undefined} />
      )}
      {field.type === "file" && <small>PDF, DOC or DOCX</small>}
      {error && <small className="field-error" id={errorId} role="alert">{error}</small>}
    </label>
  );
}

export default function EnquiryForm({ kind, showHostedForm = true, compact = false }: { kind: keyof typeof forms; showHostedForm?: boolean; compact?: boolean }) {
  const form = forms[kind];
  const fields = kind === "contact" && compact ? essentialContactFields : form.fields;
  const formElement = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { submit, pending, feedback } = useNexnidSubmission(form.endpoint);

  function validateField(event: FormEvent<HTMLFormElement>) {
    const input = event.target;
    if (kind !== "contact" || !(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
    const invalidPhone = input.name === "phone" && /[^0-9]|^[0-5]/.test(input.value);
    if (event.type === "input" && !errors[input.name] && !invalidPhone) return;
    const error = contactError(input.name, input.value);
    input.setCustomValidity(error);
    if (error !== (errors[input.name] || "")) setErrors(previous => ({ ...previous, [input.name]: error }));
  }

  function checkPaste(event: ClipboardEvent<HTMLFormElement>) {
    const input = event.target;
    if (kind !== "contact" || !(input instanceof HTMLInputElement) || input.name !== "phone") return;
    // Avoid silently submitting the first ten digits of a longer pasted number.
    const selected = (input.selectionEnd ?? 0) - (input.selectionStart ?? 0);
    if (input.value.length - selected + event.clipboardData.getData("text").length > input.maxLength) {
      event.preventDefault();
      setErrors(previous => ({ ...previous, phone: contactRules.phone.hint }));
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    const element = event.currentTarget;
    if (kind === "contact") {
      const invalid: Record<string, string> = {};
      for (const field of fields) {
        const control = element.elements.namedItem(field.name);
        if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement)) {
          invalid[field.name] = "Reload the form and try again.";
          continue;
        }
        const value = control.value.trim().normalize("NFC");
        const error = field.choices
          ? (value && !field.choices.includes(value) ? "Choose a listed option." : "")
          : contactError(field.name, control.value);
        control.setCustomValidity(error);
        if (error) invalid[field.name] = error;
        else control.value = value;
      }
      setErrors(invalid);
      const first = Object.keys(invalid)[0];
      if (first) {
        event.preventDefault();
        const input = element.elements.namedItem(first);
        if (input instanceof HTMLElement) input.focus();
        return;
      }
    }
    submit(event);
  }

  useEffect(() => {
    const element = formElement.current;
    if (kind !== "contact" || !element) return;
    // Keep native constraints until the accessible inline validation is hydrated.
    element.noValidate = true;
    if (compact) return;

    function includeBrief({ formData }: FormDataEvent) {
      const details = contactBriefFields.flatMap(({ name, label }) => {
        const value = String(formData.get(name) ?? "").trim();
        formData.delete(name);
        return value ? [`${label}: ${value}`] : [];
      });
      if (details.length) formData.set("message", [formData.get("message"), "", ...details].join("\n"));
    }

    element.addEventListener("formdata", includeBrief);
    return () => element.removeEventListener("formdata", includeBrief);
  }, [kind, compact]);

  return (
    <form ref={formElement} className="site-form" action={company.url + form.endpoint} method="post" encType="multipart/form-data"
      onSubmit={send} onBlur={validateField} onInput={validateField} onPaste={checkPaste}>
      <input type="hidden" name="form_type" value={kind} />
      {kind === "referral" ? (
        <>
          <fieldset><legend>Your information</legend><div className="form-grid">{form.fields.slice(0, 3).map(field => <FieldControl field={field} key={field.name} />)}</div></fieldset>
          <fieldset><legend>Friend’s information</legend><div className="form-grid">{form.fields.slice(3).map(field => <FieldControl field={field} key={field.name} />)}</div></fieldset>
        </>
      ) : <div className="form-grid">{fields.map(field => <FieldControl field={field} key={field.name} contact={kind === "contact"} error={errors[field.name]} />)}</div>}
      <div className="form-actions">
        <button type="submit" className="action" disabled={pending}>{pending ? "Sending…" : form.submit} <Arrow /></button>
        {(showHostedForm || feedback?.error) && <a href={company.url + form.route}>Use Nexnid’s hosted form</a>}
      </div>
      <SubmissionFeedback feedback={feedback} />
    </form>
  );
}

