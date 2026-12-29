import Image from "next/image";
import Marquee from "react-fast-marquee";

const TESTIMONIALS = [
  {
    name: "Vikram Mehta",
    project: "Independent Villa · G+2",
    city: "Bengaluru",
    quote:
      "Every stage from soil testing to final painting stayed on schedule. Clear weekly progress updates meant we never had to worry about site surprises.",
    imageSrc: "https://i.pinimg.com/736x/64/e2/16/64e216a52611521373d5a3ca713c2896.jpg",
  },
  {
    name: "Priya Nair",
    project: "Duplex Home · 3,200 Sqft",
    city: "Hyderabad",
    quote:
      "Their engineers caught small alignment issues before casting and explained every material brand in our BOQ transparently.",
    imageSrc: "https://i.pinimg.com/736x/73/36/bd/7336bdb26969eaa58a9d5832643066cb.jpg",
  },
  {
    name: "Rohan Sharma",
    project: "Commercial Office · 12,000 Sqft",
    city: "Delhi NCR",
    quote:
      "Single-point accountability saved us months of vendor coordination. Our workspace was handed over clean, compliant, and ready to occupy.",
    imageSrc: "https://i.pinimg.com/1200x/fe/92/21/fe9221e2792c6cb281bb5fdbcd1e0315.jpg",
  },
  {
    name: "Anita Desai",
    project: "Bungalow · 4,500 Sqft",
    city: "Mumbai",
    quote:
      "The precision in execution and the quality of materials used exceeded our expectations. Highly recommended.",
    imageSrc: "https://i.pinimg.com/736x/9d/77/e0/9d77e07c0a5325b47480250e7a9b5c3d.jpg",
  },
  {
    name: "Amit Patel",
    project: "Corporate Hub · 20,000 Sqft",
    city: "Ahmedabad",
    quote:
      "Professionalism at its best. They delivered the project on time despite the complex design requirements.",
    imageSrc: "https://i.pinimg.com/736x/a7/70/7f/a7707fbf2edc4f243266eb19e588afb6.jpg",
  },
  {
    name: "Dr. Ananya Reddy",
    project: "Commercial Clinic · 3,500 Sqft",
    city: "Hyderabad",
    quote:
      "A stress-free experience from planning to handover. The attention to detail in the interior finishing was remarkable.",
    imageSrc: "https://i.pinimg.com/736x/3b/c0/e7/3bc0e7540de5f4d9d37196331282dc99.jpg",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-white py-12"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-8">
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

        <Marquee gradient={false} speed={30} pauseOnHover className="py-4">
          {TESTIMONIALS.map((item, index) => (
            <article
              key={index}
              data-reveal
              className="mx-3 flex w-[280px] min-[420px]:w-[350px] sm:w-[400px] flex-col justify-between rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-7 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)]"
            >
              <div>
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
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-md">
                  <Image
                    src={item.imageSrc}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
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
        </Marquee>
      </div>
    </section>
  );
}
