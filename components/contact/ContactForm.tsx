"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CheckIcon } from "@/components/icons";
import { FORM_SERVICES } from "@/lib/services";
import { useInquiryForm } from "@/lib/use-inquiry-form";

const FIELD_CLASS =
  "h-12 w-full rounded-[12px] border border-[#DDD6CE] px-4 text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[14.5px]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Safety Solutions");
  const [message, setMessage] = useState("");
  const { submitting, error, submitted, submit, reset } = useInquiryForm();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({
      name,
      phone: `+91 ${phone}`,
      email,
      projectType: service,
      message,
      source: "Contact Page Form",
    });
  };

  const handleReset = () => {
    reset();
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#FFF5EE] p-5 text-center sm:p-7">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-white">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-semibold text-[#152849]">Message Sent!</h3>
        <p className="mt-2 text-sm text-[#5B5550]">
          Thank you, {name || "there"}. Our team will contact you shortly
          regarding{" "}
          <span className="font-semibold text-[#152849]">{service}</span>.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-5 h-10 cursor-pointer rounded-full bg-[#152849] px-6 text-sm font-semibold text-white hover:bg-[#1e3761]"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name *"
          className={FIELD_CLASS}
        />
        <div className="flex h-12 items-center rounded-[12px] border border-[#DDD6CE] px-3.5 focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/15">
          <span className="shrink-0 border-r border-[#EAE0D6] pr-2.5 text-[14px] font-medium text-[#152849]">
            +91
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number *"
            className="h-full min-w-0 flex-1 bg-transparent pl-3 text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:outline-none sm:text-[14.5px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address *"
          className={FIELD_CLASS}
        />
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${FIELD_CLASS} bg-white`}
        >
          {FORM_SERVICES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <textarea
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us about your facility, project scope, or compliance requirement..."
        className="w-full resize-none rounded-[12px] border border-[#DDD6CE] p-4 text-[16px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[14.5px]"
      />

      {error && (
        <p role="alert" className="text-[12.5px] font-medium text-red-600">
          {error}
        </p>
      )}

      <div className="flex flex-col items-stretch justify-between gap-4 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-brand-orange px-8 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          <span>{submitting ? "Sending..." : "Submit Inquiry"}</span>
          {!submitting && <span aria-hidden="true">&rsaquo;</span>}
        </button>
        <p className="text-[12px] text-[#6E6760]">
          Protected under our{" "}
          <Link
            href="/privacy"
            className="link-underline font-medium text-brand-orange"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
