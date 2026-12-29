"use client";

import Image from "next/image";
import { useState } from "react";

interface StoriesSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const VIDEO_STORIES = [
  {
    id: "story-suresh",
    quote: "“Stepping into our new home felt surreal”",
    author: "Suresh Kumar | 3 BHK | G+2",
    imageSrc: "/story-suresh.jpg",
    imageAlt: "Sunlit interior window view of a newly constructed home",
  },
  {
    id: "story-kiran",
    quote: "“They were upfront about every cost”",
    author: "Kiran Choudhary | 4 BHK | G+2",
    imageSrc: "/story-kiran.jpg",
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
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  const toggleMute = (id: string) => {
    setMutedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

        {/* Top Row: 2 Wide Video-Style Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {VIDEO_STORIES.map((story) => {
            const isPlaying = playingId === story.id;
            const isMuted = mutedMap[story.id] ?? true;

            return (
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
                  className={`object-cover object-center transition-transform duration-700 ${
                    isPlaying
                      ? "scale-[1.06]"
                      : "group-hover:scale-[1.03]"
                  }`}
                />

                {/* Bottom Dark Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-black/15"
                />

                {/* Top Controls: Play/Pause + Mute */}
                <button
                  type="button"
                  onClick={() => togglePlay(story.id)}
                  aria-label={isPlaying ? "Pause story preview" : "Play story preview"}
                  className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-orange shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  {isPlaying ? (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleMute(story.id)}
                  aria-label={isMuted ? "Unmute story" : "Mute story"}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-orange shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  {isMuted ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="22" y1="9" x2="16" y2="15" />
                      <line x1="16" y1="9" x2="22" y2="15" />
                    </svg>
                  ) : (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>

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
            );
          })}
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
