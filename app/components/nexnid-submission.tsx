"use client";

import { useRef, useState, type FormEvent } from "react";

type Feedback = { message: string; error?: boolean };

export function useNexnidSubmission(onSuccess?: () => void) {
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const handler = new URL(form.action);
    const host = window.location.hostname;
    if (host !== "nexnid.com" && host !== "www.nexnid.com") return;

    event.preventDefault();
    if (sending.current) return;

    sending.current = true;
    setPending(true);
    setFeedback(null);
    const data = new FormData(form);

    fetch(handler.pathname, {
      method: "POST",
      body: data,
      headers: { "X-Requested-With": "XMLHttpRequest", Accept: "application/json" },
    })
      .then(async (response) => {
        const result = await response.json() as { success?: boolean; message?: string };
        if (!response.ok || result.success !== true) {
          setFeedback({ message: result.message || "Nexnid could not accept the submission. Please check your details and try again.", error: true });
          return;
        }
        form.reset();
        onSuccess?.();
        setFeedback({ message: result.message || "Nexnid received your submission." });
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

