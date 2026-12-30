"use client";

import { useState } from "react";

export interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  projectType: string;
  message?: string;
  source: string;
}

interface ApiResponse {
  ok?: boolean;
  error?: string;
}

export function useInquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const submit = async (payload: InquiryPayload): Promise<boolean> => {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ApiResponse;

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to send inquiry. Please try again.");
        return false;
      }

      setSubmitted(true);
      return true;
    } catch {
      setError("Network error. Please try again or call us directly.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSubmitted(false);
    setError(null);
    setSubmitting(false);
  };

  return { submitting, error, submitted, submit, reset };
}
