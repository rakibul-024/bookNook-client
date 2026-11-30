"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const SLIDES = [
  {
    id: 1,
    badge: "YOUR NEXT CHAPTER STARTS HERE",
    titleLine1: "A good book.",
    titleLine2: "A great beginning.",
    description:
      "Discover a new world, share a favorite story, and make room for a little more wonder. Your community library awaits.",
    image: "/images/Sunlit reading nook.png",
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
    image: "/images/Sunlit reading nook.png",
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
    image: "/images/Sunlit reading nook.png",
    cardTag: "ZERO COST, ENDLESS STORIES",
    cardTitle: "Your next favorite read is waiting.",
  },
];

const BannerPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <section className=" w-full bg-[#132a20] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1d3b2e] border border-[#2a4f3f] mb-5">
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#a3c2b3]">
                {slide.badge}
              </span>
            </div>

            {/* Main Serif Heading */}
            <h1 className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.1] tracking-tight text-white mb-5">
              {slide.titleLine1}
              <br />
              {slide.titleLine2}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-[#b8ccc2] text-base sm:text-lg leading-relaxed max-w-md mb-7">
              {slide.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Link
                href="/books"
                className="px-7 py-3 rounded-lg bg-[#158053] hover:bg-[#116b45] text-white font-medium text-sm sm:text-base transition-colors duration-200 shadow-sm"
              >
                Browse Books
              </Link>
              <Link
                href="#how-it-works"
                className="px-7 py-3 rounded-lg bg-transparent hover:bg-[#1c382c] text-white font-medium text-sm sm:text-base border border-[#345949] transition-colors duration-200"
              >
                How it works
              </Link>
            </div>

            {/* Small Tagline */}
            <p className="text-xs text-[#88a396] mb-8">
              Free to explore. Better when shared.
            </p>

            {/* Slider Pagination Indicators */}
            <div className="flex items-center gap-2.5">
              {SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-7 bg-[#8ec2a9]"
                      : "w-1.5 bg-[#3b5c4d] hover:bg-[#577d6c]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Image Card Column */}
          <div className="lg:col-span-7 w-full">
            <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-[#234234]">
              {/* Background Image */}
              <img
                src={slide.image}
                alt="Sunlit reading nook with books and armchair"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              {/* Bottom Glassmorphic Overlay Card */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5 rounded-xl bg-[#11261d]/90 backdrop-blur-md border border-[#284739] px-5 py-3.5 sm:px-6 sm:py-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8fb3a2] mb-1">
                    {slide.cardTag}
                  </p>
                  <p className="font-[family-name:var(--font-fraunces)] text-base sm:text-xl text-white font-normal">
                    {slide.cardTitle}
                  </p>
                </div>

                {/* Slide Counter (01 / 03) */}
                <span className="text-xs font-mono text-[#9ab8a9] shrink-0">
                  {String(currentSlide + 1).padStart(2, "0")} /{" "}
                  {String(SLIDES.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerPage;