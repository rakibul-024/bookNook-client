"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

export default function FeaturedBooks({ books = [] }) {
  const [api, setApi] = useState(null);
  const [slideState, setSlideState] = useState({
    current: 1,
    count: 1,
    canPrev: false,
    canNext: false,
  });

  const featuredBooks = books.slice(0, 6);

  useEffect(() => {
    if (!api) return;

    const updateState = () => {
      setSlideState({
        current: api.selectedScrollSnap() + 1,
        count: api.scrollSnapList().length,
        canPrev: api.canScrollPrev(),
        canNext: api.canScrollNext(),
      });
    };

    const frameId = requestAnimationFrame(updateState);
    api.on("select", updateState);
    api.on("reInit", updateState);

    return () => {
      cancelAnimationFrame(frameId);
      api.off("select", updateState);
      api.off("reInit", updateState);
    };
  }, [api]);

  if (featuredBooks.length === 0) return null;

  const progressPercentage =
    slideState.count > 0 ? (slideState.current / slideState.count) * 100 : 0;

  return (
    <section className="border-t border-slate-100 bg-white py-16 text-slate-900 transition-colors duration-200 dark:border-[#1E332B] dark:bg-[#0F1B17] dark:text-[#ECF5F0] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] dark:text-[#34D399]">
              Curated Shelf
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#F2F8F5] sm:text-4xl">
              Featured Books
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#9BB3A8]">
              Handpicked stories waiting for their next reader.
            </p>
          </div>

          <Link href="/books">
            <Button
              variant="outline"
              className="h-10 gap-2 rounded-lg border-[#047857]/40 bg-transparent px-5 text-xs font-semibold uppercase tracking-wider text-[#047857] transition-colors hover:border-[#047857] hover:bg-[#047857] hover:text-white dark:border-[#34D399]/35 dark:bg-[#162620]/60 dark:text-[#34D399] dark:hover:border-[#34D399] dark:hover:bg-[#34D399] dark:hover:text-[#091310]"
            >
              <span>See All Books</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        {/* Shadcn Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {featuredBooks.map((book) => {
              const title = book.title || book.bookName || "Untitled Book";
              const copies =
                book.availableCopies !== undefined
                  ? book.availableCopies
                  : book.totalCopies ?? 0;
              const isAvailable = Number(copies) > 0;

              return (
                <CarouselItem
                  key={book._id}
                  className="basis-[85%] pl-6 sm:basis-[46%] lg:basis-[38%]"
                >
                  <article className="group flex flex-col">
                    {/* Cover Stage */}
                    <div className="relative flex h-64 items-center justify-center rounded-2xl border border-[#0B2923]/[0.06] bg-[#0B2923]/[0.04] p-6 transition-all duration-200 group-hover:border-[#047857]/25 group-hover:bg-[#0B2923]/[0.07] dark:border-[#233B32] dark:bg-[#162620] dark:group-hover:border-[#34D399]/35 dark:group-hover:bg-[#1A2E27]">
                      <span
                        className={`absolute right-3.5 top-3.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs ${
                          isAvailable
                            ? "border-emerald-600/15 bg-white/95 text-[#047857] dark:border-[#34D399]/25 dark:bg-[#0F1B17]/90 dark:text-[#34D399]"
                            : "border-rose-500/20 bg-white/95 text-rose-600 dark:border-rose-400/25 dark:bg-[#0F1B17]/90 dark:text-rose-400"
                        }`}
                      >
                        {isAvailable ? `${copies} available` : "Unavailable"}
                      </span>

                      <Link
                        href={`/books/${book._id}`}
                        className="h-48 w-32 overflow-hidden rounded-[4px] bg-white shadow-[0_12px_26px_-6px_rgba(11,41,35,0.24)] ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-[1.04] dark:bg-[#101D18] dark:shadow-[0_16px_32px_-8px_rgba(0,0,0,0.65)] dark:ring-white/10"
                      >
                        <img
                          src={
                            book.image ||
                            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
                          }
                          alt={title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    </div>

                    {/* Clean Editorial Details */}
                    <div className="mt-4 flex flex-col">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#047857] dark:text-[#34D399]/90">
                        {book.category || "General"}
                      </span>

                      <h3 className="mt-1 line-clamp-1 font-serif text-xl font-medium text-[#0F172A] dark:text-[#F2F8F5]">
                        {title}
                      </h3>

                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-[#9BB3A8]">
                        by {book.author || "Unknown Author"}
                      </p>

                      <div className="mt-3.5">
                        <Link
                          href={`/books/${book._id}`}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#047857] transition-colors hover:text-[#065F46] dark:text-[#34D399] dark:hover:text-[#6EE7B7]"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {/* Bottom Counter, Progress Bar & Round Controls */}
          <div className="mt-10 flex items-center gap-6">
            <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-[#9BB3A8]">
              {slideState.current}/{slideState.count}
            </span>

            {/* Thin Progress Line */}
            <div className="h-[1.5px] flex-1 overflow-hidden bg-slate-200 dark:bg-[#223830]">
              <div
                className="h-full bg-[#047857] transition-all duration-300 dark:bg-[#34D399]"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Round Previous / Next Buttons */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => api?.scrollPrev()}
                disabled={!slideState.canPrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] transition-colors hover:border-[#047857] hover:text-[#047857] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#243C33] dark:bg-[#162620] dark:text-[#ECF5F0] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => api?.scrollNext()}
                disabled={!slideState.canNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] transition-colors hover:border-[#047857] hover:text-[#047857] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#243C33] dark:bg-[#162620] dark:text-[#ECF5F0] dark:hover:border-[#34D399] dark:hover:text-[#34D399]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
// hello world