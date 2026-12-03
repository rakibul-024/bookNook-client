"use client";

import React from "react";

const FEATURES = [
  {
    id: 1,
    title: "Borrow at zero cost",
    description:
      "Browse books shared by readers in your community and borrow any available copy for up to 14 days completely free.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.7}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Share your own shelf",
    description:
      "List books sitting idle on your shelf in seconds and give your favorite stories a second life with another reader.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.7}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Simple & trusted circle",
    description:
      "Track active borrows, due dates, and your reading history effortlessly in a clean, distraction-free bookshelf.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.7}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
];

const WhyChooseSection = () => {
  return (
    <section
      id="how-it-works"
      className="w-full border-t border-[#e2e5e5] bg-[#f3f4f4] py-20 dark:border-[#253831] dark:bg-[#0E1A16] md:py-24"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="max-w-xl mx-auto text-center mb-14">
          <span className="block text-[11px] font-bold tracking-[0.15em] uppercase text-[#067655] dark:text-[#34D399] mb-3">
            WHY CHOOSE BOOKNOOK
          </span>
          <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] tracking-tight text-[#12261d] dark:text-[#E9F1ED]">
            A simpler way to read and share stories.
          </h2>
        </div>

        {/* 3-Column Soft Tinted Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl border border-[#e2e5e5] bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#cde0d7] hover:shadow-md dark:border-[#253831] dark:bg-[#13211C] dark:hover:border-[#2E5244] dark:hover:bg-[#17261F] sm:p-9"
            >
              {/* Clean Icon Circle */}
              <div className="w-12 h-12 rounded-full bg-[#e3f1eb] dark:bg-[#1E3A2E] text-[#067655] dark:text-[#34D399] flex items-center justify-center mb-6 group-hover:bg-[#067655] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-normal text-[#12261d] dark:text-[#E9F1ED] mb-3">
                {item.title}
              </h3>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5c6b64] dark:text-[#A7B8B0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;