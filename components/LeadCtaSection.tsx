"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ChevronRightIcon } from "@/components/icons";
import { FORM_SERVICES } from "@/lib/services";
import { useInquiryForm } from "@/lib/use-inquiry-form";

const CTA_STATS = [
  { value: "4", label: "Core Service Verticals" },
  { value: "2021", label: "Serving Since" },
  { value: "3", label: "Offices in India" },
] as const;

export function LeadCtaSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>("Safety Solutions");
  const { submitting, error, submitted, submit, reset } = useInquiryForm();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({
      name,
      phone: `+91 ${phone}`,
      projectType: service,
      source: "Home Page Inline CTA",
    });
  };

  const handleReset = () => {
    reset();
    setName("");
    setPhone("");
  };

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="rounded-[24px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Metrics */}
            <div className="flex h-full flex-col justify-between lg:col-span-7">
              <h2
                id="cta-heading"
                data-reveal
                className="max-w-[560px] text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px] sm:leading-[1.12] lg:text-[46px]"
              >
                Ready to Build Safer, Stronger Infrastructure?
              </h2>
              <p className="mt-4 max-w-[520px] text-[15px] leading-[1.65] text-[#5B5550]">
                Talk to our team about safety audits, electrical and mechanical
                systems, civil works, or fire safety management for your
                facility or project.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-10 sm:flex sm:flex-wrap sm:items-center lg:mt-16">
                {CTA_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`${
                      idx > 0
                        ? "sm:border-l sm:border-[#E4D5C7] sm:pl-9"
                        : ""
                    } sm:pr-9`}
                  >
                    <p className="text-[28px] font-semibold leading-none text-brand-orange sm:text-[32px]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[13px] text-[#5B5550] sm:text-[14px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-5">
              <div
                data-reveal
                className="rounded-[20px] border border-[#EAE0D6] bg-white p-5 shadow-[0_10px_30px_rgba(21,40,73,0.05)] sm:p-7"
              >
                <h3 className="text-[19px] font-semibold text-[#152849] mb-5">
                  Talk to Our Expert
                </h3>

                {submitted ? (
                  <div className="rounded-xl bg-[#FFF5EE] p-5 text-center">
                    <p className="text-base font-semibold text-[#152849]">
                      Thank you, {name || "there"}!
                    </p>
                    <p className="mt-1.5 text-sm text-[#5B5550]">
                      Our team will contact you shortly regarding{" "}
                      <span className="font-semibold text-[#152849]">
                        {service}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 text-xs font-semibold text-brand-orange link-underline cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      aria-label="Full Name"
                      className="h-12 w-full rounded-xl border border-[#E2D6CB] px-4 text-[16px] text-[#152849] placeholder:text-[#8E867E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[14.5px]"
                    />

                    <div className="flex h-12 items-center rounded-xl border border-[#E2D6CB] px-3.5 focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/15">
                      <span className="flex items-center gap-1.5 pr-2.5 text-[14px] font-medium text-[#152849] shrink-0 border-r border-[#EAE0D6]">
                        <span aria-hidden="true">🇮🇳</span>
                        <span>+91</span>
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        aria-label="Phone Number"
                        className="h-full min-w-0 flex-1 bg-transparent pl-3 text-[16px] text-[#152849] placeholder:text-[#8E867E] focus:outline-none sm:text-[14.5px]"
                      />
                    </div>

                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      aria-label="Service"
                      className="h-12 w-full rounded-xl border border-[#E2D6CB] bg-white px-4 text-[16px] text-[#152849] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 sm:text-[14.5px]"
                    >
                      {FORM_SERVICES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {error && (
                      <p role="alert" className="text-[12.5px] font-medium text-red-600">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      <span>{submitting ? "Sending..." : "Get in Touch"}</span>
                      {!submitting && (
                        <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.4]" />
                      )}
                    </button>

                    <p className="pt-1 text-[11.5px] leading-relaxed text-[#7A736C]">
                      By submitting this form, you accept Koncept
                      Infratech&apos;s{" "}
                      <Link
                        href="/privacy"
                        className="text-brand-orange font-medium link-underline"
                      >
                        privacy policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
