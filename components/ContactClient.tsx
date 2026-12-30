"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { FORM_SERVICES } from "@/lib/services";

const CONTACT_CHANNELS = [
  {
    title: "Project Consultation",
    detail:
      "Safety audits, electrical & mechanical systems, civil works, and fire safety solutions",
    meta: "Mon – Sat · 9:30 AM – 6:30 PM",
  },
  {
    title: "Email Inquiries",
    detail: "Send project briefs, tender documents, or audit requirements",
    meta: CONTACT_CONFIG.email,
  },
  {
    title: "Phone Support",
    detail: "Speak directly with Mr. Rajeev Ranjan",
    meta: CONTACT_CONFIG.phoneDisplay,
  },
] as const;

const OFFICES = [
  {
    title: "Registered Office",
    address:
      "Pandey Niwas, Near Bablu Petroleum, Banjari, Gopalganj, Bihar – 841428",
  },
  {
    title: "Branch Office — Kolkata",
    address:
      "14th Floor, 22 Module, Bengal Eco, Intelligent Park, Sector V, Salt Lake, Kolkata – 700091",
  },
  {
    title: "Branch Office — Noida",
    address:
      "Wave One, Office No. 20 & 21, Silver Wing, 24th Floor, Sector 18, Noida – 201301",
  },
] as const;

export function ContactClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>("Safety Solutions");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
          email,
          projectType: service,
          message,
          source: "Contact Page Form",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to send message. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
              Contact Us
            </p>
            <h1 className="text-[32px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
              Let&apos;s Discuss Your Next Project
            </h1>
            <p className="mt-3 max-w-[640px] text-[15.5px] leading-[1.65] text-[#5B5550]">
              Share your audit requirements, project scope, or infrastructure
              needs and our team will get back to you.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Safety Audits",
                "Fire Safety Management",
                "Electrical & Mechanical",
                "Civil Works",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E2D6CB] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#152849]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <Image
                  src="https://i.pinimg.com/736x/f1/54/2b/f1542b651427c02bbf031658a2c3cc46.jpg"
                  alt="Infrastructure and industrial project site"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            {CONTACT_CHANNELS.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6"
              >
                <h2 className="text-[17px] font-semibold text-[#152849]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[14px] text-[#5B5550]">
                  {item.detail}
                </p>
                <p className="mt-3 text-[13.5px] font-semibold text-brand-orange break-words">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-[#E7DCD2] bg-white p-6 sm:p-9 shadow-[0_12px_34px_rgba(21,40,73,0.06)]">
              <h2 className="text-[22px] font-semibold text-[#152849] mb-6">
                Request a Callback
              </h2>

              {submitted ? (
                <div className="rounded-2xl bg-[#FFF5EE] p-7 text-center">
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
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-sm text-[#5B5550]">
                    Thank you, {name || "there"}. Our team will contact you
                    shortly regarding{" "}
                    <span className="font-semibold text-[#152849]">
                      {service}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setError(null);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-5 h-10 rounded-full bg-[#152849] px-6 text-sm font-semibold text-white hover:bg-[#1e3761] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="h-12 w-full rounded-[12px] border border-[#DDD6CE] px-4 text-[14.5px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15"
                    />
                    <div className="flex h-12 items-center rounded-[12px] border border-[#DDD6CE] px-3.5 focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/15">
                      <span className="pr-2.5 text-[14px] font-medium text-[#152849] border-r border-[#EAE0D6] shrink-0">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="h-full w-full bg-transparent pl-3 text-[14.5px] text-[#152849] placeholder:text-[#7E766E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="h-12 w-full rounded-[12px] border border-[#DDD6CE] px-4 text-[14.5px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15"
                    />
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-12 w-full rounded-[12px] border border-[#DDD6CE] bg-white px-4 text-[14.5px] text-[#152849] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15"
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
                    className="w-full rounded-[12px] border border-[#DDD6CE] p-4 text-[14.5px] text-[#152849] placeholder:text-[#7E766E] focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/15 resize-none"
                  />

                  {error && (
                    <p
                      role="alert"
                      className="text-[12.5px] font-medium text-red-600"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-orange px-8 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>
                        {submitting ? "Sending..." : "Submit Inquiry"}
                      </span>
                      {!submitting && <span aria-hidden="true">&rsaquo;</span>}
                    </button>
                    <p className="text-[12px] text-[#6E6760]">
                      Protected under our{" "}
                      <Link
                        href="/privacy"
                        className="font-medium text-brand-orange link-underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Offices Card */}
            <div className="lg:col-span-5 rounded-[22px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                Our Offices
              </p>
              <h2 className="mt-2 text-[22px] sm:text-[26px] font-semibold leading-tight text-[#152849]">
                Registered &amp; Branch Offices
              </h2>
              <div className="mt-6 space-y-5">
                {OFFICES.map((office) => (
                  <div key={office.title}>
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand-orange">
                      {office.title}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5B5550]">
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Card */}
            <div className="lg:col-span-7">
              <div className="h-full min-h-[340px] overflow-hidden rounded-[22px] border border-[#E7DCD2] bg-[#FFF9F4] p-2 shadow-[0_12px_34px_rgba(21,40,73,0.06)]">
                <iframe
                  title="Koncept Infratech registered office location map"
                  src="https://www.google.com/maps?q=Pandey%20Niwas%2C%20Near%20Bablu%20Petroleum%2C%20Banjari%2C%20Gopalganj%2C%20Bihar%20841428&output=embed"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full min-h-[324px] w-full rounded-[16px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
