import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { VisualShowcase } from "@/components/VisualShowcase";

export const metadata: Metadata = {
  title: "About Us | Koncept Infratech",
  description:
    "Learn about Koncept Infratech Private Limited — an infrastructure and industrial safety firm specializing in Safety, Electrical, Mechanical, and Civil works.",
};

const VALUES = [
  {
    title: "Trust",
    description:
      "Strive to build long term relationships and provide quality advice in all situations.",
  },
  {
    title: "Value Creation",
    description:
      "Design solutions which are innovative, practical and create value which exceed client expectations.",
  },
  {
    title: "Integrity",
    description:
      "Deliver advisory services by following transparent processes and keep client interests at the forefront.",
  },
  {
    title: "Passion",
    description:
      "What sets us apart is our passion for excellence, our drive to be the best, to work with the best people.",
  },
] as const;

const COMPANY_DETAILS = [
  { label: "Legal Name", value: "Koncept Infratech Private Limited" },
  { label: "Established", value: "24 June 2021" },
  { label: "Registration No.", value: "3230371" },
  { label: "CIN", value: "U45202BR2021PTC0052546" },
  { label: "PAN", value: "AAICK8507H" },
  { label: "TAN", value: "PTNK03064F" },
  { label: "GSTIN (Bihar)", value: "10AAICK8507H1ZP" },
] as const;

const OBJECTIVES = [
  "Provide comprehensive safety, electrical, mechanical, and civil engineering solutions to infrastructure and industrial clients.",
  "Promote a strong safety culture through audits, training, EHS systems, and compliance support.",
  "Deliver projects on time with quality as committed, backed by domain expertise and continuous support.",
  "Create sustainable value for clients through innovative, practical, and cost-effective approaches.",
] as const;

const EXPERT_PILLARS = [
  {
    title: "Safety & Compliance Experts",
    description:
      "Professionals experienced in hazard identification, risk assessment, EHS systems, safety culture assessment, and statutory compliance for factories, mines, and infrastructure projects.",
  },
  {
    title: "Engineering & Technical Team",
    description:
      "Electrical, mechanical, and civil engineers who design, install, and maintain systems — from power distribution and HVAC to structural design and infrastructure development.",
  },
  {
    title: "Inspection & Audit Capability",
    description:
      "Audit teams supported by in-house testing equipment including ultrasonic flaw detectors, hardness testers, radiography cameras, and temperature control instruments.",
  },
] as const;

const EQUIPMENT_HIGHLIGHTS = [
  "Radiography Camera",
  "Ultrasonic Flaw Detector",
  "Digital Hardness Tester",
  "Ultrasonic Thickness Gauge",
  "Magnetic Particle Tester",
  "Leak Tester",
] as const;

const WORK_STEPS = [
  {
    step: "01",
    title: "Understand & Assess",
    description:
      "We start with your facility, project scope, and compliance requirements, then carry out site surveys and risk assessments to establish the actual baseline.",
  },
  {
    step: "02",
    title: "Plan & Propose",
    description:
      "You receive a clear scope of work, prioritised recommendations, and a cost-effective execution plan aligned to your timelines and statutory obligations.",
  },
  {
    step: "03",
    title: "Execute & Supervise",
    description:
      "Our engineers and site teams deliver the agreed works — safety systems, fire protection, electrical, mechanical, or civil — with disciplined supervision and quality checks.",
  },
  {
    step: "04",
    title: "Audit, Handover & Support",
    description:
      "We verify the outcome through inspection and documentation, hand over complete records, and stay available for ongoing maintenance, audits, and ancillary support.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Who We Are */}
      <section
        id="who-we-are"
        className="w-full scroll-mt-24 border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-3">
              Who We Are
            </p>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
              Safety, Electrical, Mechanical &amp; Civil Solutions for
              Infrastructure
            </h1>
            <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.68] text-[#5B5550]">
              Koncept Infratech Private Limited is a dynamic and innovative firm
              specializing in Safety, Electrical, Mechanical, and Civil works.
              Established in 2021, we deliver comprehensive solutions with a
              commitment to excellence, safety, and sustainability across
              infrastructure and industrial projects.
            </p>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.68] text-[#5B5550]">
              Our primary focus remains on infrastructure projects and
              industrial safety — including audits, training, fire safety
              management, and end-to-end engineering services — supported by a
              dedicated in-house equipment suite.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Safety Program Management",
                "Audits & Inspection",
                "Fire Safety Management",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E2D6CB] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#152849]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.25)] transition-all hover:bg-brand-orange-hover"
              >
                <span>Talk to Our Team</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
              <Link
                href="/industries"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <span>Industries We Serve</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <Image
                  src="/quality-poster.jpg"
                  alt="Koncept Infratech industrial safety and infrastructure works"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#152849] mb-6">
            Vision &amp; Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                Our Vision
              </p>
              <h3 className="mt-3 text-[21px] sm:text-[23px] font-semibold leading-snug text-[#152849]">
                To be a trusted one-stop partner for safety, engineering, and
                infrastructure solutions across India.
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#5B5550]">
                We aim to build long-term relationships by adding measurable
                value to every client&apos;s operations — helping industries and
                infrastructure projects achieve the highest standards of safety,
                compliance, quality, and sustainability.
              </p>
            </article>

            <article className="rounded-[20px] border border-[#E7D8CB] bg-gradient-to-br from-[#152849] via-[#1b3a66] to-[#0d1b33] p-6 sm:p-8 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-gold">
                Our Mission
              </p>
              <h3 className="mt-3 text-[21px] sm:text-[23px] font-semibold leading-snug">
                To deliver practical, cost-effective, and compliant solutions
                through domain expertise and unwavering commitment.
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-white/80">
                We work to understand each client&apos;s specific risks and
                objectives, then design and execute safety, fire safety,
                electrical, mechanical, and civil solutions that protect people,
                assets, and continuity of operations.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        id="core-values"
        className="w-full scroll-mt-24 bg-white py-10 sm:pb-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#152849] mb-2">
            Core Values
          </h2>
          <p className="mb-6 max-w-[640px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            Our values guide how we advise clients, deliver projects, and build
            relationships.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6"
              >
                <span className="text-[12px] font-bold tracking-[0.14em] text-brand-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-2.5 text-[19px] font-semibold text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B5550]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[20px] border border-[#E7D8CB] bg-white p-6 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
              Our Philosophy
            </p>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
              {[
                "We firmly believe that we need to add value to be of value.",
                "We are resolute to uphold the highest professional standards, integrity and transparency.",
                "For us, the client's interest is supreme.",
                "We endeavor to excel across all aspects of our business at all times.",
                "Our innovative ideas and pragmatic approach aim to create sustainable value for our clients.",
                "We epitomize perpetual enthusiasm and energy in whatever we pursue.",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#5B5550]"
                >
                  <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <VisualShowcase
        eyebrow="On the Ground"
        heading="Practical Engineering for Real-World Operations"
        description="Our teams support industrial facilities, public institutions, and commercial developments with safety-first execution and dependable engineering."
      />

      {/* Our Experts */}
      <section
        id="our-experts"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] border border-[#EDE1D5] bg-[#FFF9F4] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  Our Experts
                </p>
                <h2 className="mt-3 text-[26px] sm:text-[32px] font-semibold leading-tight tracking-[-0.02em] text-[#152849]">
                  An energetic team with quality, knowledge, and client servicing
                  skills
                </h2>
                <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#5B5550]">
                  Our multidisciplinary team brings together safety
                  professionals, engineers, and inspection specialists. We also
                  collaborate through a tie-up with UFS Safety Security
                  Protection to strengthen our service capability.
                </p>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A736C]">
                    In-house inspection equipment
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {EQUIPMENT_HIGHLIGHTS.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E2D6CB] bg-white px-3 py-1 text-[12px] font-medium text-[#152849]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                {EXPERT_PILLARS.map((pillar) => (
                  <article
                    key={pillar.title}
                    className="rounded-[18px] border border-[#EDE1D5] bg-white p-5 sm:p-6"
                  >
                    <h3 className="text-[17px] font-semibold text-[#152849]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#5B5550]">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section
        id="how-we-work"
        className="w-full scroll-mt-24 bg-white py-10 sm:pb-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#152849] mb-2">
            How We Work
          </h2>
          <p className="mb-6 max-w-[640px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            A clear, collaborative process keeps every engagement focused on
            safety, compliance, and measurable outcomes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORK_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col rounded-[20px] border border-[#EDE1D5] bg-white p-6 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)]"
              >
                <span className="text-[13px] font-bold tracking-[0.12em] text-brand-orange">
                  {item.step}
                </span>
                <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5B5550]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Details & Objectives */}
      <section className="w-full bg-white pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] border border-[#EDE1D5] bg-[#FFF9F4] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  Company Details
                </p>
                <h2 className="mt-3 text-[24px] sm:text-[28px] font-semibold leading-tight text-[#152849]">
                  Registered Identity
                </h2>
                <dl className="mt-5 space-y-3">
                  {COMPANY_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-0.5 border-b border-[#EADCD0] pb-2.5 last:border-b-0"
                    >
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#7A736C]">
                        {detail.label}
                      </dt>
                      <dd className="text-[14.5px] font-medium text-[#152849] break-words">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#EADCD0]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  Business Objectives
                </p>
                <h2 className="mt-3 text-[24px] sm:text-[28px] font-semibold leading-tight text-[#152849]">
                  What Drives Us
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {OBJECTIVES.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#5B5550]"
                    >
                      <span className="mt-[8px] h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] bg-[#152849] px-7 py-10 sm:px-12 sm:py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-[24px] sm:text-[30px] font-semibold leading-tight">
                Looking for a safety or infrastructure partner?
              </h2>
              <p className="mt-2 text-[15px] text-white/75">
                Talk to us about audits, fire safety, electrical, mechanical, or
                civil works requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white hover:bg-brand-orange-hover transition-colors"
            >
              <span>Contact Us</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
