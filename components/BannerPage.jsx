"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const emptySubscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const SLIDES = [
  {
    id: 1,
    badge: "YOUR NEXT CHAPTER STARTS HERE",
    titleLine1: "A good book.",
    titleLine2: "A great beginning.",
    description:
      "Discover a new world, share a favorite story, and make room for a little more wonder. Your community library awaits.",
    cardTag: "A LITTLE SPACE FOR A GREAT ESCAPE",
    cardTitle: "Make room for a little more wonder.",
  },
  {
    id: 2,
    badge: "SHARE THE JOY OF READING",
    titleLine1: "Pass a story.",
    titleLine2: "Spark a connection.",
    description:
      "Lend books gathering dust on your shelf and borrow hidden gems from readers right in your neighborhood.",
    cardTag: "COMMUNITY DRIVEN LIBRARY",
    cardTitle: "Every book deserves another reader.",
  },
  {
    id: 3,
    badge: "CURATED BY NEIGHBORS",
    titleLine1: "Read more.",
    titleLine2: "Spend nothing.",
    description:
      "Explore hundreds of titles available for free borrowing. Track your reading journey and build your personal nook.",
    cardTag: "ZERO COST, ENDLESS STORIES",
    cardTitle: "Your next favorite read is waiting.",
  },
];

function BannerSlideContent({ slide }) {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8 md:py-12 lg:px-12 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start lg:col-span-5">
          <div className="mb-5 inline-flex items-center rounded-full border border-[#2a4f3f] bg-[#1d3b2e] px-4 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#a3c2b3]">
              {slide.badge}
            </span>
          </div>

          <h1 className="mb-5 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            {slide.titleLine1}
            <br />
            {slide.titleLine2}
          </h1>

          <p className="mb-7 max-w-md text-base leading-relaxed text-[#b8ccc2] sm:text-lg">
            {slide.description}
          </p>

          <div className="mb-4 flex flex-wrap items-center gap-4">
            <Link
              href="/books"
              className="rounded-lg bg-[#158053] px-7 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-[#116b45] sm:text-base"
            >
              Browse Books
            </Link>
            <Link
              href="#how-it-works"
              className="rounded-lg border border-[#345949] bg-transparent px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1c382c] sm:text-base"
            >
              How it works
            </Link>
          </div>

          <p className="mb-8 text-xs text-[#88a396]">
            Free to explore. Better when shared.
          </p>
        </div>

        <div className="w-full lg:col-span-7">
          <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-[#234234] shadow-2xl sm:h-[380px] lg:h-[420px]">
            <img
              src="/images/Sunlit reading nook.png"
              alt="Sunlit reading nook with books and armchair"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 rounded-xl border border-[#284739] bg-[#11261d]/90 px-5 py-3.5 backdrop-blur-md sm:inset-x-6 sm:bottom-5 sm:px-6 sm:py-4">
              <div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8fb3a2] sm:text-[11px]">
                  {slide.cardTag}
                </p>
                <p className="font-serif text-base font-normal text-white sm:text-xl">
                  {slide.cardTitle}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-[#9ab8a9]">
                {String(slide.id).padStart(2, "0")} / 03
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BannerPage() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    clientSnapshot,
    serverSnapshot,
  );

  return (
    <section className="w-full overflow-hidden bg-[#132a20] text-white">
      {isMounted ? (
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          rewind
          aria-label="BookNook featured stories"
          className="booknook-banner"
        >
          {SLIDES.map((slide) => (
            <SwiperSlide key={slide.id}>
              <BannerSlideContent slide={slide} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div aria-label="BookNook featured stories" className="booknook-banner">
          <BannerSlideContent slide={SLIDES[0]} />
        </div>
      )}
    </section>
  );
}
