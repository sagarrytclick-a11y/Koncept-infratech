"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/icons";
import { FORM_SERVICES } from "@/lib/services";
import { useInquiryForm } from "@/lib/use-inquiry-form";

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  projectType: string;
  onChangeProjectType: (projectType: string) => void;
}

export function ConsultationModal({
  open,
  onClose,
  projectType,
  onChangeProjectType,
}: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const { submitting, error, submitted, submit, reset } = useInquiryForm();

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
    await submit({
      name,
      phone: `+91 ${phone}`,
      email,
      projectType,
      source: "Get in Touch Modal",
    });
  };

  const handleResetAndClose = () => {
    reset();
    setName("");
    setEmail("");
    setPhone("");
    onClose();
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-[2px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-fade-in relative grid max-h-[calc(100svh-1.5rem)] w-full max-w-[820px] grid-cols-1 overflow-y-auto overflow-x-hidden overscroll-contain rounded-[20px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.35)] sm:max-h-[calc(100svh-2rem)] sm:rounded-[24px] lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Photo With Curved Top-Right Corner (large screens only) */}
        <div className="relative hidden min-h-[470px] overflow-hidden bg-[#FFF9F4] lg:col-span-6 lg:block">
          <div className="relative h-full w-full overflow-hidden rounded-tr-[120px]">
            <Image
              src="/quality-poster.jpg"
              alt="Koncept Infratech industrial and infrastructure works"
              fill
              sizes="410px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Right: Clean Form Panel */}
        <div className="relative flex min-w-0 flex-col justify-center bg-white px-5 py-8 sm:px-8 sm:py-10 lg:col-span-6 lg:px-10 lg:py-11">
          {/* Close Button */}
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#2A2520] transition-colors hover:bg-neutral-100 hover:text-brand-orange sm:right-5 sm:top-5 sm:h-9 sm:w-9"
          >
            <CloseIcon className="h-5 w-5 stroke-[1.8]" />
          </button>

          {submitted ? (
            <div className="rounded-2xl bg-[#FFF5EE] p-5 text-center sm:p-6">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-white">
                <CheckIcon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-[#152849]">
                Request Received!
              </h3>
              <p className="mt-2 text-sm text-[#5B5550]">
                Thank you, {name || "there"}. Our team will contact you shortly
                about{" "}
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
                className="mb-5 pr-10 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1F1B18] sm:mb-7 sm:pr-8 sm:text-[24px]"
              >
                Safety, Electrical, Mechanical
                <br />
                &amp; Civil Works for Your Project
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Name"
                  className="h-12 w-full rounded-[12px] border border-[#DDD6CE] bg-white px-4 text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[15px]"
                />

                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="h-12 w-full rounded-[12px] border border-[#DDD6CE] bg-white px-4 text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[15px]"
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
                    className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:outline-none sm:text-[15px]"
                  />
                </div>

                <div className="relative">
                  <select
                    id="inquiry-service"
                    value={projectType}
                    onChange={(e) => onChangeProjectType(e.target.value)}
                    aria-label="Service"
                    className="h-12 w-full appearance-none rounded-[12px] border border-[#DDD6CE] bg-white pl-4 pr-10 text-[16px] text-[#1F1B18] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[15px]"
                  >
                    {FORM_SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5550]" />
                </div>

                {error && (
                  <p role="alert" className="text-[12.5px] font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="pt-1 sm:pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(252,101,3,0.3)] transition-all hover:bg-brand-orange-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  >
                    <span>
                      {submitting ? "Sending..." : "Let's Get Started"}
                    </span>
                    {!submitting && (
                      <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.5]" />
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
