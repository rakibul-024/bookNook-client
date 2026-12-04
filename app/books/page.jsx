import React, { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { BookOpen, ArrowLeft, ArrowRight, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getApiEndpoint } from "@/lib/api-url";

const ITEMS_PER_PAGE = 9;

export const metadata = {
  title: "All Books",
};

function buildBooksUrl({ page, search, category }) {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (search) params.set("search", search);
  if (category && category !== "all") params.set("category", category);
  const query = params.toString();
  return query ? `/books?${query}` : "/books";
}

async function BooksList({ searchParams }) {
  // Explicitly opt into dynamic request time before uncached fetch
  await connection();

  const params = await searchParams;
  const currentPage = Math.max(1, Number(params?.page) || 1);
  const searchQuery = (params?.search || "").trim();
  const selectedCategory = params?.category || "all";

  let books = [];

  try {
    const res = await fetch(getApiEndpoint("books"), { cache: "no-store" });
    if (res.ok) {
      books = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch books:", error);
  }

  // Extract unique categories
  const categories = [...new Set(books.map((b) => b.category).filter(Boolean))];

  // Filter by search and category
  const filteredBooks = books.filter((book) => {
    const title = (book.title || book.bookName || "").toLowerCase();
    const author = (book.author || "").toLowerCase();
    const q = searchQuery.toLowerCase();

    const matchSearch = !q || title.includes(q) || author.includes(q);
    const matchCategory =
      selectedCategory === "all" || book.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  // Paginate results (9 per page)
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleBooks = filteredBooks.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <>
      {/* Clean Search & Filter Bar */}
      <form
        method="GET"
        action="/books"
        className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] p-2.5 shadow-2xs sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            name="search"
            defaultValue={searchQuery}
            placeholder="Search by book title or author..."
            className="h-10 w-full rounded-xl bg-transparent pl-10 pr-4 text-sm text-[#0F172A] dark:text-[#E9F1ED] placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-[#253831] hidden sm:block" />

        <div className="relative sm:w-48">
          <select
            name="category"
            defaultValue={selectedCategory}
            className="h-10 w-full appearance-none rounded-xl bg-transparent pl-3.5 pr-9 text-xs font-medium text-[#0F172A] dark:text-[#E9F1ED] focus:outline-none"
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>

        <Button
          type="submit"
          className="h-10 rounded-xl bg-[#047857] px-6 text-xs font-semibold text-white hover:bg-[#065F46]"
        >
          Search
        </Button>
      </form>

      {/* Subtle Results Meta */}
      <div className="mt-5 mb-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <p>
          Showing{" "}
          <span className="font-medium text-[#0F172A] dark:text-[#E9F1ED]">
            {visibleBooks.length}
          </span>{" "}
          of{" "}
          <span className="font-medium text-[#0F172A] dark:text-[#E9F1ED]">
            {filteredBooks.length}
          </span>{" "}
          books
        </p>
        {(searchQuery || selectedCategory !== "all") && (
          <Link
            href="/books"
            className="font-medium text-[#047857] dark:text-[#34D399] hover:underline"
          >
            Clear filters
          </Link>
        )}
      </div>

      {/* Empty State */}
      {visibleBooks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-[#33463D] bg-white dark:bg-[#13211C] px-6 py-16 text-center">
          <BookOpen className="h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-[#0F172A] dark:text-[#E9F1ED]">
            No books found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            Try adjusting your search or filter, or add a new book to the shelf.
          </p>
          <Link href="/add-book" className="mt-5">
            <Button className="bg-[#047857] text-white hover:bg-[#065F46]">
              Add a Book
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Calm, Balanced 3-Column Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBooks.map((book) => {
              const title = book.title || book.bookName || "Untitled Book";
              const copies =
                book.availableCopies !== undefined
                  ? book.availableCopies
                  : book.totalCopies ?? 0;
              const isAvailable = Number(copies) > 0;

              return (
                <article
                  key={book._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/75 dark:border-[#253831]/75 bg-white dark:bg-[#13211C] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300/90 dark:hover:border-[#33463D]/90 hover:shadow-[0_14px_30px_-12px_rgba(11,41,35,0.12)]"
                >
                  {/* Soft Sage-Tint Cover Stage */}
                  <div className="relative flex h-64 items-center justify-center bg-[#0B2923]/[0.045] dark:bg-[#2C5646]/[0.045] p-6">
                    {/* Single Clean Availability Pill */}
                    <span
                      className={`absolute right-3.5 top-3.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs ${
                        isAvailable
                          ? "bg-white/90 dark:bg-[#13211C]/90 text-[#047857] dark:text-[#34D399]"
                          : "bg-white/90 dark:bg-[#13211C]/90 text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isAvailable ? `${copies} available` : "Unavailable"}
                    </span>

                    {/* Centered Book Cover */}
                    <Link
                      href={`/books/${book._id}`}
                      className="h-48 w-32 overflow-hidden rounded-[4px] bg-white dark:bg-[#13211C] shadow-[0_10px_24px_-6px_rgba(11,41,35,0.22)] transition-transform duration-300 group-hover:scale-[1.03]"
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

                  {/* Clean Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#047857]/80 dark:text-[#34D399]/80">
                      {book.category || "General"}
                    </span>

                    <h2 className="mt-1.5 line-clamp-1 font-serif text-lg font-medium text-[#0F172A] dark:text-[#E9F1ED]">
                      {title}
                    </h2>

                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                      by {book.author || "Unknown Author"}
                    </p>

                    {/* Soft Eye-Soothing Action Button */}
                    <div className="mt-auto pt-5">
                      <Link href={`/books/${book._id}`} className="block w-full">
                        <Button className="h-9 w-full rounded-xl bg-[#047857]/10 text-xs font-semibold text-[#047857] dark:text-[#34D399] shadow-none transition-colors duration-200 hover:bg-[#047857] hover:text-white">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {safePage > 1 ? (
                <Link
                  href={buildBooksUrl({
                    page: safePage - 1,
                    search: searchQuery,
                    category: selectedCategory,
                  })}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] px-3.5 text-xs font-medium text-[#0F172A] dark:text-[#E9F1ED] hover:bg-slate-50 dark:hover:bg-[#17261F]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </Link>
              ) : (
                <span className="inline-flex h-9 cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] px-3.5 text-xs font-medium text-slate-400 opacity-50">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </span>
              )}

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <Link
                    key={num}
                    href={buildBooksUrl({
                      page: num,
                      search: searchQuery,
                      category: selectedCategory,
                    })}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-semibold transition-colors ${
                      safePage === num
                        ? "bg-[#047857] text-white"
                        : "border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] text-[#0F172A] dark:text-[#E9F1ED] hover:bg-slate-50 dark:hover:bg-[#17261F]"
                    }`}
                  >
                    {num}
                  </Link>
                ))}
              </div>

              {safePage < totalPages ? (
                <Link
                  href={buildBooksUrl({
                    page: safePage + 1,
                    search: searchQuery,
                    category: selectedCategory,
                  })}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] px-3.5 text-xs font-medium text-[#0F172A] dark:text-[#E9F1ED] hover:bg-slate-50 dark:hover:bg-[#17261F]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <span className="inline-flex h-9 cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] px-3.5 text-xs font-medium text-slate-400 opacity-50">
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}

export default function AllBooksPage({ searchParams }) {
  return (
    <section className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1412] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] dark:text-[#34D399]">
            The BookNook Collection
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#E9F1ED] sm:text-4xl">
            Find your next chapter.
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            A shelf full of possibilities. Which story will you take home?
          </p>
        </div>

        {/* Suspense boundary for uncached fetch & searchParams */}
        <Suspense fallback={<LoadingSpinner label="Loading books..." />}>
          <BooksList searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}