"use client";

import { useRef, useState, type FormEvent } from "react";
import { company } from "../content";

type Feedback = { message: string; error?: boolean };
type Handler = "/form-handler.php" | "/form-handler-career.php" | "/form-handler-estimate.php" | "/form-handler-estimate-kitchen.php";

export function useNexnidSubmission(endpoint: Handler, onSuccess?: () => void) {
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const destination = company.url + endpoint;
    if (form.action !== destination || form.method !== "post") {
      setFeedback({ message: "The form destination changed. Reload the page and try again.", error: true });
      return;
    }
    const local = location.origin === company.url || location.origin === "https://www.nexnid.com";

    sending.current = true;
    setPending(true);
    setFeedback(null);
    fetch(local ? endpoint : destination, {
      method: "POST",
      body: new FormData(form),
      redirect: "error",
      credentials: local ? "same-origin" : "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout?.(15000),
      headers: local ? { "X-Requested-With": "XMLHttpRequest", Accept: "application/json" } : { Accept: "application/json" },
    })
      .then(async (response) => {
        const result = await response.json() as { success?: boolean };
        if (!response.ok || result.success !== true) {
          setFeedback({ message: "Nexnid could not accept the submission. Please check your details and try again.", error: true });
          return;
        }
        form.reset();
        onSuccess?.();
        setFeedback({ message: "Nexnid received your submission." });
      })
      .catch(() => setFeedback({ message: "The response could not be confirmed. Contact Nexnid if you need help with your submission.", error: true }))
      .finally(() => {
        sending.current = false;
        setPending(false);
      });
  }

  return { submit, pending, feedback };
}

export function SubmissionFeedback({ feedback }: { feedback: Feedback | null }) {
  return feedback && <p className="submission-feedback" role={feedback.error ? "alert" : "status"}>{feedback.message}</p>;
}

