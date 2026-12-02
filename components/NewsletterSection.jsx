"use client";

import React, { useState } from "react";
import Link from "next/link";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="w-full bg-white dark:bg-[#13211C] border-t border-[#e5e7e7] dark:border-[#253831]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#067655] dark:text-[#34D399] mb-3">
              LET GOOD STORIES COME TO YOU
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] tracking-tight text-[#12261d] dark:text-[#E9F1ED] mb-4">
              Your next chapter,
              <br />
              straight to your inbox.
            </h2>

            <p className="text-[#5c6b64] dark:text-[#A7B8B0] text-sm sm:text-base">
              Fresh arrivals, reading inspiration, and a little BookNook joy.
            </p>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-6 w-full lg:pl-8">
            <h3 className="text-base sm:text-lg font-semibold text-[#12261d] dark:text-[#E9F1ED] mb-3.5">
              A little literary goodness. Delivered.
            </h3>

            {subscribed ? (
              <div className="p-4 rounded-lg bg-[#e6f3ee] dark:bg-[#1E3A2E] border border-[#b7dfd0] dark:border-[#2E5244] text-[#0b5c43] dark:text-[#6EE7B7] text-sm font-medium">
                Thank you for subscribing! Check your inbox soon for fresh reads.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-3.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 px-4 rounded-lg bg-white dark:bg-[#13211C] border border-[#d6d9d7] dark:border-[#253831] text-sm text-[#12261d] dark:text-[#E9F1ED] placeholder:text-[#7a8680] focus:outline-none focus:border-[#067655] focus:ring-2 focus:ring-[#067655]/15 transition-all"
                />
                <button
                  type="submit"
                  className="h-12 px-8 rounded-lg bg-[#067655] hover:bg-[#056045] text-white font-medium text-sm transition-colors duration-200 shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-xs text-[#6f7d76] dark:text-[#8C9E96] leading-relaxed">
              By subscribing, you agree to our{" "}
              <Link
                href="/privacy-policy"
                className="hover:underline text-[#5c6b64] dark:text-[#A7B8B0]"
              >
                Privacy Policy
              </Link>
              .
              <br />
              No spam. Unsubscribe whenever you like.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;