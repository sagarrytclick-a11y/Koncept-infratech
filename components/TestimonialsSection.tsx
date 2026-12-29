const TESTIMONIALS = [
  {
    name: "Vikram Mehta",
    project: "Independent Villa · G+2",
    city: "Bengaluru",
    quote:
      "Every stage from soil testing to final painting stayed on schedule. Clear weekly progress updates meant we never had to worry about site surprises.",
  },
  {
    name: "Priya Nair",
    project: "Duplex Home · 3,200 Sqft",
    city: "Hyderabad",
    quote:
      "Their engineers caught small alignment issues before casting and explained every material brand in our BOQ transparently.",
  },
  {
    name: "Rohan Sharma",
    project: "Commercial Office · 12,000 Sqft",
    city: "Delhi NCR",
    quote:
      "Single-point accountability saved us months of vendor coordination. Our workspace was handed over clean, compliant, and ready to occupy.",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="testimonials-heading"
            data-reveal
            className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            What Our Clients Say
          </h2>
          <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            Homeowners and business leaders who trusted Koncept Infratech with
            their build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              data-reveal
              className="flex flex-col justify-between rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-7 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)]"
            >
              <div>
                {/* 5-Star Rating */}
                <div
                  className="flex items-center gap-1 text-[#F5B700] mb-4"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className="h-4 w-4 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#2A2520]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#EAE0D6] pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#152849] text-sm font-bold text-white">
                  {item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#152849]">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] text-[#6B645E]">
                    {item.project} &middot; {item.city}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
