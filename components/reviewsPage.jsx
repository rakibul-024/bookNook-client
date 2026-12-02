"use client";

import React, { useState, useEffect } from "react";

const REVIEWS = [
  {
    id: 1,
    storyNumber: "01",
    quote:
      "“I came for one book and found a whole new reading habit. There’s always something I can’t wait to pick up from my neighbors.”",
    name: "Alex L.",
    role: "Fiction enthusiast",
    image: "/images/review-1.png",
  },{
    id: 2,
    storyNumber: "03",
    quote:
      "“Sharing the books I love makes them feel new again. That’s what makes this little community library truly special.”",
    name: "Sam K.",
    role: "Book sharer",
    image: "/images/review-3.png", 
  },
  {
    id: 3,
    storyNumber: "02",
    quote:
      "“Borrowing is refreshingly simple. I spend less time searching and more time getting lost in a good story every weekend.”",
    name: "Jamie R.",
    role: "Weekend reader",
    image: "/images/review-2.png",
  },
  ,
  {
    id: 4,
    storyNumber: "04",
    quote:
      "“A wonderful way to connect with fellow book lovers nearby. The borrowing process is smooth and the collection is amazing.”",
    name: "Nadia T.",
    role: "Avid reader",
    image: "/images/review-4.png",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else {
        setItemsPerView(2);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, REVIEWS.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  return (
    <section className=" w-full bg-[#f3f4f4] dark:bg-[#0E1A16] py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row with Title & Carousel Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="block text-[11px] font-bold tracking-[0.15em] uppercase text-[#067655] dark:text-[#34D399] mb-3">
              THE BOOKNOOK COMMUNITY
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] tracking-tight text-[#12261d] dark:text-[#E9F1ED] mb-2.5">
              Real experiences from our happy Readers.
            </h2>
            <p className="text-[#5c6b64] dark:text-[#A7B8B0] text-sm sm:text-base">
              Every reader has a story. Here are a few of our favorites.
            </p>
          </div>

          {/* Left / Right Circular Navigation Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="w-11 h-11 rounded-full border border-[#d6deda] bg-white dark:bg-[#13211C] hover:bg-[#e8ecea] dark:hover:bg-[#1C2E28] hover:border-[#067655] text-[#12261d] dark:text-[#E9F1ED] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <button
              onClick={handleNext}
              aria-label="Next reviews"
              className="w-11 h-11 rounded-full border border-[#d6deda] bg-white dark:bg-[#13211C] hover:bg-[#067655] hover:border-[#067655] text-[#12261d] dark:text-[#E9F1ED] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="w-full md:w-1/2 shrink-0 px-0 md:px-3 first:pl-0 last:pr-0"
              >
                <div className="h-full rounded-2xl border border-[#e2e5e5] dark:border-[#253831] bg-white dark:bg-[#13211C] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs hover:border-[#c5d6ce] dark:hover:border-[#2E5244] transition-colors duration-300">
                  {/* Left Side: Tag, Quote & Reviewer Info */}
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <span className="inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-[#067655] dark:text-[#34D399] mb-4">
                        READER STORY / {review.storyNumber}
                      </span>

                      <p className="font-[family-name:var(--font-fraunces)] text-lg sm:text-[19px] leading-relaxed text-[#12261d] dark:text-[#E9F1ED] mb-6">
                        {review.quote}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#067655] dark:text-[#34D399]">
                        — {review.name}
                      </p>
                      <p className="text-xs text-[#6f7d76] dark:text-[#8C9E96] mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Reader Photo (object-top দেওয়া হয়েছে পজিশন ঠিক রাখতে) */}
                  <div className="w-full sm:w-44 md:w-48 h-60 sm:h-64 shrink-0 rounded-xl overflow-hidden bg-[#f3f4f4] dark:bg-[#0E1A16] border border-[#e5e7e7] dark:border-[#253831]">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx
                  ? "w-7 bg-[#067655]"
                  : "w-1.5 bg-[#cbd2cf] dark:bg-[#33463D] hover:bg-[#9cb3a8] dark:hover:bg-[#4A5F56]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;