"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

// Calculate remaining days until returnDate
function getDueStatus(returnDate) {
  if (!returnDate) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(returnDate);
  due.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      label: `Overdue by ${Math.abs(diffDays)} ${Math.abs(diffDays) === 1 ? "day" : "days"}`,
      style: "bg-rose-50 text-rose-700 border-rose-200/70",
    };
  }
  if (diffDays === 0) {
    return {
      label: "Due today",
      style: "bg-amber-50 text-amber-800 border-amber-200/70",
    };
  }
  return {
    label: `${diffDays} ${diffDays === 1 ? "day" : "days"} left`,
    style:
      diffDays <= 3
        ? "bg-amber-50 text-amber-800 border-amber-200/70"
        : "bg-emerald-50 text-[#047857] border-emerald-200/70",
  };
}

export default function MyBorrowsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user;

  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);
  const [filter, setFilter] = useState("all"); // "all" | "active" | "returned"

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  useEffect(() => {
    if (isPending) return;

    if (!currentUser?.email) {
      router.push("/login");
      return;
    }

    const fetchBorrows = async () => {
      try {
        const res = await fetch(
          `${apiUrl}/borrows?email=${encodeURIComponent(currentUser.email)}`
        );
        if (res.ok) {
          const data = await res.json();
          setBorrows(data);
        }
      } catch (error) {
        console.error("Failed to fetch borrowed books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBorrows();
  }, [currentUser, isPending, router, apiUrl]);

  const handleReturn = async (borrowId) => {
    setReturningId(borrowId);
    try {
      const res = await fetch(`${apiUrl}/borrows/return/${borrowId}`, {
        method: "PATCH",
      });

      if (res.ok) {
        setBorrows((prev) =>
          prev.map((item) =>
            item._id === borrowId
              ? {
                  ...item,
                  status: "returned",
                  returnedAt: new Date().toISOString(),
                }
              : item
          )
        );
      }
    } catch (error) {
      console.error("Failed to return book:", error);
    } finally {
      setReturningId(null);
    }
  };

  if (isPending || loading) {
    return (
      <section className="min-h-screen bg-[#F8FAFC] px-4 py-20 text-center text-sm text-slate-500">
        Loading your borrowed books...
      </section>
    );
  }

  // Stats & Filtered List
  const totalCount = borrows.length;
  const activeCount = borrows.filter((b) => b.status !== "returned").length;
  const returnedCount = borrows.filter((b) => b.status === "returned").length;

  const filteredBorrows = borrows.filter((item) => {
    if (filter === "active") return item.status !== "returned";
    if (filter === "returned") return item.status === "returned";
    return true;
  });

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857]">
              Reading Log
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#0F172A]">
              My Borrows
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track the books you have borrowed and return them when finished.
            </p>
          </div>

          <Link href="/books">
            <Button
              variant="outline"
              className="h-10 border-[#047857] text-xs font-semibold text-[#047857] hover:bg-[#047857] hover:text-white"
            >
              Browse More Books
            </Button>
          </Link>
        </div>

        {/* Mini Reading Summary Stats */}
        {totalCount > 0 && (
          <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs">
              <p className="text-[11px] font-medium text-slate-400">
                Total Borrowed
              </p>
              <p className="mt-1 font-serif text-2xl text-[#0F172A]">
                {totalCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs">
              <p className="text-[11px] font-medium text-slate-400">
                Currently Reading
              </p>
              <p className="mt-1 font-serif text-2xl text-[#047857]">
                {activeCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs">
              <p className="text-[11px] font-medium text-slate-400">Returned</p>
              <p className="mt-1 font-serif text-2xl text-slate-600">
                {returnedCount}
              </p>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        {totalCount > 0 && (
          <div className="mb-6 flex items-center gap-2">
            {[
              { id: "all", label: `All (${totalCount})` },
              { id: "active", label: `Active (${activeCount})` },
              { id: "returned", label: `Returned (${returnedCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? "bg-[#047857] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {totalCount === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-2xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2923]/[0.06] text-[#047857]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl text-[#0F172A]">
              No borrowed books yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
              Explore our community shelf and borrow your next favorite read for free.
            </p>
            <Link href="/books" className="mt-6 inline-block">
              <Button className="h-10 bg-[#047857] px-6 text-xs font-semibold text-white hover:bg-[#065F46]">
                Explore All Books
              </Button>
            </Link>
          </div>
        ) : filteredBorrows.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-xs text-slate-500">
            No books found under this filter.
          </div>
        ) : (
          /* Borrowed Books List */
          <div className="space-y-4">
            {filteredBorrows.map((item) => {
              const isReturned = item.status === "returned";
              const dueStatus = !isReturned
                ? getDueStatus(item.returnDate)
                : null;

              const borrowedDate = item.borrowedAt
                ? new Date(item.borrowedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "N/A";

              const dueDate = item.returnDate
                ? new Date(item.returnDate).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "N/A";

              return (
                <article
                  key={item._id}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-colors sm:flex-row sm:items-center"
                >
                  {/* Left: Book Cover & Info */}
                  <div className="flex items-start gap-4">
                    <Link
                      href={`/books/${item.bookId}`}
                      className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-slate-100 shadow-xs"
                    >
                      <img
                        src={
                          item.bookImage ||
                          "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
                        }
                        alt={item.bookTitle}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {item.category && (
                          <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                            {item.category}
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isReturned
                              ? "bg-slate-100 text-slate-600"
                              : "bg-emerald-50 text-[#047857]"
                          }`}
                        >
                          {isReturned ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" />
                              Returned
                            </>
                          ) : (
                            "Borrowed"
                          )}
                        </span>

                        {dueStatus && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${dueStatus.style}`}
                          >
                            <Clock className="h-3 w-3" />
                            {dueStatus.label}
                          </span>
                        )}
                      </div>

                      <Link href={`/books/${item.bookId}`}>
                        <h3 className="mt-1.5 font-serif text-lg font-medium text-[#0F172A] hover:text-[#047857]">
                          {item.bookTitle}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-500">
                        by {item.author || "Unknown Author"}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          Borrowed: {borrowedDate}
                        </span>
                        <span>Return by: {dueDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Return or Borrow Again Action */}
                  <div className="shrink-0 sm:text-right">
                    {isReturned ? (
                      <Link href={`/books/${item.bookId}`}>
                        <Button
                          type="button"
                          variant="outline"
                          className="h-10 w-full gap-1.5 rounded-xl border-slate-200 px-4 text-xs font-semibold text-[#0F172A] hover:border-[#047857] hover:text-[#047857] sm:w-auto"
                        >
                          <span>Borrow Again</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    ) : (
                      <Button
                        type="button"
                        disabled={returningId === item._id}
                        onClick={() => handleReturn(item._id)}
                        className="h-10 w-full gap-1.5 rounded-xl bg-[#047857] px-5 text-xs font-semibold text-white hover:bg-[#065F46] sm:w-auto"
                      >
                        {returningId === item._id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <RotateCcw className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {returningId === item._id
                            ? "Returning..."
                            : "Return Book"}
                        </span>
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}