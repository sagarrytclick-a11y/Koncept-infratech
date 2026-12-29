"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { CITIES, type City } from "./Header";

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  selectedCity: City;
  onSelectCity: (city: City) => void;
  projectType: string;
  onChangeProjectType: (projectType: string) => void;
}

export function ConsultationModal({
  open,
  onClose,
  selectedCity,
  onSelectCity,
  projectType,
}: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: `+91 ${phone}`,
          city: selectedCity,
          projectType,
          source: "Get in Touch Modal",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to send request. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setSubmitting(false);
    setName("");
    setPhone("");
    onClose();
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-fade-in relative grid w-full max-w-[820px] grid-cols-1 md:grid-cols-12 overflow-hidden overflow-y-auto max-h-[calc(100svh-2rem)] rounded-[24px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Full-Bleed Architectural Photo With Curved Top-Right Corner */}
        <div className="relative hidden md:block md:col-span-6 min-h-[470px] overflow-hidden bg-white">
          <div className="relative h-full w-full overflow-hidden rounded-tr-[120px]">
            <Image
              src="/modal-showcase.jpg"
              alt="Modern residential home and commercial building"
              fill
              sizes="410px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Right: Clean Form Panel */}
        <div className="relative md:col-span-6 flex flex-col justify-center bg-white px-7 py-9 sm:px-10 sm:py-11">
          {/* Close Button */}
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-[#2A2520] transition-colors hover:bg-neutral-100 hover:text-brand-orange cursor-pointer"
          >
            <svg
              className="h-5 w-5 stroke-[1.8]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {submitted ? (
            <div className="rounded-2xl bg-[#FFF5EE] p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-white">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#152849]">
                Request Received!
              </h3>
              <p className="mt-2 text-sm text-[#5B5550]">
                Thank you, {name || "there"}. Our {selectedCity} team will
                contact you shortly about{" "}
                <span className="font-semibold text-[#152849]">
                  {projectType}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-5 h-10 rounded-full bg-[#152849] px-7 text-sm font-semibold text-white hover:bg-[#1e3761] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <h2
                id="consultation-modal-title"
                className="pr-8 text-[22px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#1F1B18] mb-7"
              >
                The Construction Company
                <br />
                for Homes &amp; Commercial Projects
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Name"
                  className="h-12 w-full rounded-[12px] border border-[#DDD6CE] bg-white px-4 text-[15px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15"
                />

                <div className="flex h-12 w-full items-center rounded-[12px] border border-[#DDD6CE] bg-white px-3.5 focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/15">
                  <span className="flex items-center gap-1.5 pr-3 text-[14.5px] font-medium text-[#1F1B18] shrink-0">
                    <span aria-hidden="true">🇮🇳</span>
                    <svg
                      className="h-3 w-3 text-[#6E6760]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M7 10l5 5 5-5z" />
                    </svg>
                    <span className="ml-0.5">+91</span>
                  </span>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="h-full w-full bg-transparent text-[15px] text-[#152849] placeholder:text-[#7E766E] focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <select
                    id="inquiry-city"
                    value={selectedCity}
                    onChange={(e) => onSelectCity(e.target.value as City)}
                    aria-label="City"
                    className="h-12 w-full appearance-none rounded-[12px] border border-[#DDD6CE] bg-white pl-4 pr-10 text-[15px] text-[#1F1B18] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5550]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>

                {error && (
                  <p role="alert" className="text-[12.5px] font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(252,101,3,0.3)] transition-all hover:bg-brand-orange-hover active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>
                      {submitting ? "Sending..." : "Let's Get Started"}
                    </span>
                    {!submitting && (
                      <svg
                        className="h-3.5 w-3.5 stroke-[2.5]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    )}
                  </button>
                </div>

                <p className="pt-1 text-[12px] text-[#6E6760]">
                  By submitting, you agree to our{" "}
                  <Link
                    href="/privacy"
                    onClick={handleResetAndClose}
                    className="font-medium text-brand-orange link-underline"
                  >
                    privacy policy.
                  </Link>
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
