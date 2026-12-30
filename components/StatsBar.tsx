import { CountUp } from "@/components/CountUp";

const STATS = [
  { value: "4", label: "Core Service Verticals" },
  { value: "2021", label: "Established Since" },
  { value: "6+", label: "Leading Corporate Clients" },
  { value: "360°", label: "End-to-End Solutions" },
] as const;

// Splits a stat value like "3000+" into the numeric target (3000)
// and the non-numeric suffix ("+").
function StatNumber({ value }: { value: string }) {
  const match = /^(\d+)(.*)$/.exec(value);
  if (!match) return <>{value}</>;
  return <CountUp target={parseInt(match[1], 10)} suffix={match[2]} />;
}

export function StatsBar() {
  return (
    <section
      aria-label="Key Company Metrics"
      className="w-full bg-white border-y border-[#E6DFD8]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => {
            const borderClasses = [
              // Mobile 2x2 internal hairlines
              index % 2 === 1 ? "border-l border-[#E6DFD8]" : "",
              index >= 2 ? "border-t border-[#E6DFD8]" : "",
              // Desktop 4-column single row hairlines
              index > 0
                ? "lg:border-l lg:border-t-0 lg:border-[#E6DFD8]"
                : "lg:border-l-0 lg:border-t-0",
            ].join(" ");

            return (
              <div
                key={stat.label}
                data-reveal
                className={`flex flex-col items-center justify-center px-4 py-6 sm:py-7 lg:py-8 text-center transition-all duration-300 hover:-translate-y-1 ${borderClasses}`}
              >
                <span className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#152849]">
                  <StatNumber value={stat.value} />
                </span>
                <span className="mt-2.5 text-[14px] sm:text-[15px] font-normal text-[#5A534E]">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
