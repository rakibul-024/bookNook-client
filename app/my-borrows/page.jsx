"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  Clock,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { getApiError, privateApiFetch } from "@/lib/api-client";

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
      style: "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200/70 dark:border-rose-900/70",
    };
  }
  if (diffDays === 0) {
    return {
      label: "Due today",
      style: "bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200/70 dark:border-amber-900/70",
    };
  }
  return {
    label: `${diffDays} ${diffDays === 1 ? "day" : "days"} left`,
    style:
      diffDays <= 3
        ? "bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200/70 dark:border-amber-900/70"
        : "bg-emerald-50 dark:bg-emerald-950/70 text-[#047857] dark:text-[#34D399] border-emerald-200/70 dark:border-emerald-900/70",
  };
}

export default function MyBorrowsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user;

  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);

  useEffect(() => {
    if (isPending) return;

    if (!currentUser?.email) {
      router.push("/login?callbackUrl=/my-borrows");
      return;
    }

    const fetchBorrows = async () => {
      try {
        const res = await privateApiFetch(
          `/borrows?email=${encodeURIComponent(currentUser.email)}`,
        );
        if (!res.ok) throw new Error(await getApiError(res, "Failed to fetch borrowed books."));
        setBorrows(await res.json());
      } catch (error) {
        toast.error(error.message || "Failed to fetch borrowed books.");
      } finally {
        setLoading(false);
      }
    };

    fetchBorrows();
  }, [currentUser, isPending, router]);

  const handleReturn = async (borrowId, bookTitle) => {
    setReturningId(borrowId);
    try {
      const res = await privateApiFetch(`/borrows/${borrowId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error(await getApiError(res, "Failed to return book."));
      setBorrows((prev) => prev.filter((item) => item._id !== borrowId));
      toast.success(`"${bookTitle}" returned successfully!`);
    } catch (error) {
      toast.error(error.message || "Failed to return book.");
    } finally {
      setReturningId(null);
    }
  };

  if (isPending || loading) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1412]">
        <Loader2 className="h-6 w-6 animate-spin text-[#047857] dark:text-[#34D399]" />
      </section>
    );
  }

  const totalCount = borrows.length;
  const activeCount = borrows.length;

  return (
    <section className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1412] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 dark:border-[#253831]/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] dark:text-[#34D399]">
              Reading Log
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#E9F1ED]">
              My Borrows
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Track the books you have borrowed and return them when finished.
            </p>
          </div>

          <Link href="/books">
            <Button
              variant="outline"
              className="h-10 border-[#047857] text-xs font-semibold text-[#047857] dark:text-[#34D399] hover:bg-[#047857] hover:text-white"
            >
              Browse More Books
            </Button>
          </Link>
        </div>

        {/* Mini Reading Summary Stats */}
        {totalCount > 0 && (
          <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] px-4 py-3.5 shadow-2xs">
              <p className="text-[11px] font-medium text-slate-400">
                Total Borrowed
              </p>
              <p className="mt-1 font-serif text-2xl text-[#0F172A] dark:text-[#E9F1ED]">
                {totalCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] px-4 py-3.5 shadow-2xs">
              <p className="text-[11px] font-medium text-slate-400">
                Currently Reading
              </p>
              <p className="mt-1 font-serif text-2xl text-[#047857] dark:text-[#34D399]">
                {activeCount}
              </p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {totalCount === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] px-6 py-16 text-center shadow-2xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2923]/[0.06] dark:bg-[#2C5646]/[0.06] text-[#047857] dark:text-[#34D399]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl text-[#0F172A] dark:text-[#E9F1ED]">
              No borrowed books yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Explore our community shelf and borrow your next favorite read for free.
            </p>
            <Link href="/books" className="mt-6 inline-block">
              <Button className="h-10 bg-[#047857] px-6 text-xs font-semibold text-white hover:bg-[#065F46]">
                Explore All Books
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] shadow-2xs">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="border-b border-slate-200 dark:border-[#253831] bg-slate-50/80 dark:bg-[#17261F]/80">
                <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th scope="col" className="px-5 py-4">Book</th>
                  <th scope="col" className="px-5 py-4">Borrow Date</th>
                  <th scope="col" className="px-5 py-4">Return Date</th>
                  <th scope="col" className="px-5 py-4">Status</th>
                  <th scope="col" className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1E2E27]">
                {borrows.map((item) => {
                  const dueStatus = getDueStatus(item.returnDate);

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
                    <tr key={item._id} className="align-middle">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/books/${item.bookId}`}
                            className="h-16 w-12 shrink-0 overflow-hidden rounded bg-slate-100 dark:bg-[#17261F]"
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
                          <div className="min-w-0">
                            <Link
                              href={`/books/${item.bookId}`}
                              className="line-clamp-1 text-sm font-semibold text-[#0F172A] dark:text-[#E9F1ED] hover:text-[#047857] dark:hover:text-[#34D399]"
                            >
                              {item.bookTitle}
                            </Link>
                            <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                              by {item.author || "Unknown Author"}
                            </p>
                            {item.category && (
                              <span className="mt-1 inline-block text-[10px] font-medium text-[#047857] dark:text-[#34D399]">
                                {item.category}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          {borrowedDate}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {dueDate}
                      </td>
                      <td className="px-5 py-4">
                        {dueStatus && (
                          <span
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium ${dueStatus.style}`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            {dueStatus.label}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Button
                          type="button"
                          disabled={returningId === item._id}
                          onClick={() => handleReturn(item._id, item.bookTitle)}
                          className="h-9 gap-1.5 whitespace-nowrap rounded-lg bg-[#047857] px-4 text-xs font-semibold text-white hover:bg-[#065F46]"
                        >
                          {returningId === item._id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <RotateCcw className="h-3.5 w-3.5" />
                          )}
                          {returningId === item._id
                            ? "Returning..."
                            : "Return Book"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}