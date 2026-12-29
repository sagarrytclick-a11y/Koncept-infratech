"use client";

import Image from "next/image";

interface StoriesSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const VIDEO_STORIES = [
  {
    id: "story-suresh",
    quote: "“Stepping into our new home felt surreal”",
    author: "Suresh Kumar | 3 BHK | G+2",
    imageSrc: "https://i.pinimg.com/736x/fb/19/be/fb19be368ed85cec36590c994398901b.jpg",
    imageAlt: "Sunlit interior window view of a newly constructed home",
  },
  {
    id: "story-kiran",
    quote: "“They were upfront about every cost”",
    author: "Kiran Choudhary | 4 BHK | G+2",
    imageSrc: "https://i.pinimg.com/736x/02/e9/11/02e911cf2e52264520c7238cf74e9491.jpg",
    imageAlt: "Modern newly constructed residence surrounded by courtyard greenery",
  },
] as const;

const TEXT_STORIES = [
  {
    quote:
      "“I knew exactly what I was paying for, from day one. Transparent and reliable end to end.”",
    author: "Mr. Karthik | 2 BHK | G+3",
    spanClass: "md:col-span-6",
  },
  {
    quote: "“Building our home felt effortless.”",
    author: "Rahul | 3 BHK | G+3",
    spanClass: "md:col-span-3",
  },
  {
    quote: "“We always knew what happened”",
    author: "Ananya | 4 BHK | G+1",
    spanClass: "md:col-span-3",
  },
] as const;

export function StoriesSection({ onOpenInquiry }: StoriesSectionProps) {
  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="w-full bg-white pt-4 pb-8 sm:pt-5 sm:pb-9"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="stories-heading"
            data-reveal
            className="text-[26px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            Real builds, real stories.
          </h2>
          <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            Verified reviews from customers who built with Koncept Infratech in
            their own words.
          </p>
        </div>

        {/* Top Row: 2 Wide Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {VIDEO_STORIES.map((story) => (
            <article
              key={story.id}
              data-reveal
              className="group relative aspect-[16/9.5] min-h-[260px] w-full overflow-hidden rounded-[20px] bg-neutral-900"
            >
              <Image
                src={story.imageSrc}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 570px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />

              {/* Bottom Dark Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-black/15"
              />

              {/* Quote Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="text-[18px] sm:text-[21px] font-semibold leading-[1.3] drop-shadow-sm">
                  {story.quote}
                </p>
                <p className="mt-2 text-[13px] sm:text-[13.5px] text-white/85">
                  {story.author}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Row: 3 Cream Quote Bento Cards */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5">
          {TEXT_STORIES.map((story) => (
            <article
              key={story.author}
              data-reveal
              className={`${story.spanClass} flex flex-col justify-between rounded-[18px] border border-[#E7D8CB] bg-[#FFF9F4] p-6 sm:p-7 min-h-[205px] sm:min-h-[220px] transition-shadow hover:shadow-[0_10px_28px_rgba(21,40,73,0.06)]`}
            >
              <p className="text-[17px] sm:text-[18.5px] font-medium leading-[1.45] text-[#152849]">
                {story.quote}
              </p>
              <p className="mt-6 text-[13.5px] text-[#5B5550]">{story.author}</p>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 sm:mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenInquiry("Residential Construction")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-7 py-2.5 text-[14.5px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
          >
            <span>Read More Stories</span>
            <svg
              className="h-3.5 w-3.5 stroke-[2.4]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
