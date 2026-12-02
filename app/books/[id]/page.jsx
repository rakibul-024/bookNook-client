import React, { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getTokenFromServer } from "@/lib/get-token-server";
import BorrowBookModal from "@/components/BorrowBookModal";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getApiEndpoint } from "@/lib/api-url";

async function BookDetailsContent({ params }) {
  const { id } = await params;
  const token = await getTokenFromServer();
  if (!token) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/books/${id}`)}`);
  }

  let book = null;
  try {
    const res = await fetch(getApiEndpoint(`books/${encodeURIComponent(id)}`), {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (res.ok) {
      book = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch book details:", error);
  }

  if (!book) {
    notFound();
  }

  const title = book.title || book.bookName || "Untitled Book";
  const totalCopies = book.totalCopies ?? 1;
  const availableCopies =
    book.availableCopies !== undefined ? book.availableCopies : totalCopies;
  const isAvailable = Number(availableCopies) > 0;

  // Format date
  const addedDate = book.createdAt
    ? new Date(book.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Recently added";

  const contributorName = book.userName || "Community Reader";
  const contributorInitial = contributorName.charAt(0).toUpperCase();

  return (
    <div className="mx-auto max-w-5xl">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link href="/books" className="transition-colors hover:text-[#047857] dark:hover:text-[#34D399]">
          All Books
        </Link>
        <span>/</span>
        <span>{book.category || "Collection"}</span>
        <span>/</span>
        <span className="font-medium text-slate-600 dark:text-slate-300">{title}</span>
      </nav>

      {/* Main 2-Column Editorial Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Soft Tinted Book Cover Stage */}
        <div className="lg:col-span-5">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[#0B2923]/[0.06] dark:bg-[#2C5646]/[0.06] px-8 py-12">
            <div className="h-72 w-48 overflow-hidden rounded-md bg-white dark:bg-[#13211C] shadow-[0_18px_36px_-10px_rgba(11,41,35,0.28)] sm:h-80 sm:w-52">
              <img
                src={
                  book.image ||
                  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
                }
                alt={title}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-7 text-center text-xs text-slate-500 dark:text-slate-400">
              A story waiting for its next reader.
            </p>
          </div>
        </div>

        {/* Right Column: Book Metadata & Action */}
        <div className="flex flex-col lg:col-span-7">
          {/* Category & Availability Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {book.category && (
              <span className="rounded-md bg-amber-50 dark:bg-amber-950/70 px-2.5 py-1 text-xs font-medium text-amber-800 dark:text-amber-300 ring-1 ring-amber-200/60 dark:ring-amber-900/70">
                {book.category}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                isAvailable
                  ? "bg-emerald-50 dark:bg-emerald-950/70 text-[#047857] dark:text-[#34D399]"
                  : "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isAvailable ? "bg-[#047857]" : "bg-rose-600"
                }`}
              />
              {isAvailable
                ? `${availableCopies} ${Number(availableCopies) === 1 ? "copy" : "copies"} available`
                : "Out of stock"}
            </span>
          </div>

          {/* Title & Author */}
          <h1 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#E9F1ED] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            by {book.author || "Unknown Author"}
          </p>

          {/* Description */}
          <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p className="font-semibold text-[#0F172A] dark:text-[#E9F1ED]">About this book</p>
            <p className="whitespace-pre-line">{book.description}</p>
          </div>

          {/* Specs Row */}
          <div className="mt-7 grid grid-cols-3 gap-4 border-y border-slate-200/80 dark:border-[#253831]/80 py-5">
            <div>
              <p className="text-xs text-slate-400">Language</p>
              <p className="mt-1 text-sm font-bold text-[#0F172A] dark:text-[#E9F1ED]">
                {book.language || "English"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Total copies</p>
              <p className="mt-1 text-sm font-bold text-[#0F172A] dark:text-[#E9F1ED]">
                {totalCopies} {Number(totalCopies) === 1 ? "copy" : "copies"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Borrow period</p>
              <p className="mt-1 text-sm font-bold text-[#0F172A] dark:text-[#E9F1ED]">14 days</p>
            </div>
          </div>

          {/* Contributor Info */}
          <div className="mt-6 flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2923]/10 dark:bg-[#2C5646]/10 text-sm font-bold text-[#0B2923] dark:text-[#C7E4D8]">
              {contributorInitial}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0F172A] dark:text-[#E9F1ED]">
                Added by {contributorName}
              </p>
              <p className="text-xs text-slate-400">{addedDate}</p>
            </div>
          </div>

          {/* Borrow Action Button */}
         {/* Borrow Action Button */}
<div className="mt-7">
  <BorrowBookModal book={book} availableCopies={availableCopies} />
  <p className="mt-2.5 text-xs text-slate-400">
    Free to borrow. Please return within 14 days.
  </p>
</div>
        </div>
      </div>

      {/* Bottom Community Note Banner */}
      <div className="mt-12 rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] px-6 py-5 shadow-2xs">
        <p className="text-xs font-bold text-[#0F172A] dark:text-[#E9F1ED]">
          A shared shelf, a stronger community.
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Every book you borrow makes room for another story to be discovered. Handle with care and pass the joy along.
        </p>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;

  try {
    const res = await fetch(getApiEndpoint(`books/${encodeURIComponent(id)}`), {
      cache: "no-store",
    });
    if (res.ok) {
      const book = await res.json();
      return { title: book.title || book.bookName || "Book Details" };
    }
  } catch (error) {
    console.error("Failed to load book title:", error);
  }

  return { title: "Book Details" };
}

export default function BookDetailsPage({ params }) {
  return (
    <section className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1412] px-4 py-10 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <LoadingSpinner label="Loading book details..." />
        }
      >
        <BookDetailsContent params={params} />
      </Suspense>
    </section>
  );
}