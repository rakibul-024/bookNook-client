"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getApiError, privateApiFetch } from "@/lib/api-client";
import { getBookImageUrl } from "@/lib/book-image";

export default function BorrowBookModal({ book, availableCopies }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const currentUser = session?.user;

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [borrowerName, setBorrowerName] = useState("");

  // Default return date: 14 days from today
  const [returnDate, setReturnDate] = useState(() =>
    new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );

  const isAvailable = Number(availableCopies) > 0;
  const title = book.title || book.bookName || "Untitled Book";

  const handleOpenModal = () => {
    if (!currentUser) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/books/${book._id}`)}`);
      return;
    }
    setBorrowerName(currentUser.name || "");
    setOpen(true);
  };

  const handleBorrow = async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    const today = new Date().toISOString().slice(0, 10);
    const maxReturnDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(returnDate) ||
      returnDate < today ||
      returnDate > maxReturnDate
    ) {
      toast.error("Choose a return date within the next 14 days.");
      return;
    }

    setLoading(true);

    try {
      const res = await privateApiFetch("/borrows", {
        method: "POST",
        body: JSON.stringify({
          bookId: book._id,
          bookTitle: title,
          bookImage: getBookImageUrl(book),
          author: book.author,
          category: book.category,
          borrowerName: currentUser.name,
          borrowerEmail: currentUser.email,
          returnDate,
        }),
      });

      if (!res.ok) {
        throw new Error(await getApiError(res, "Could not borrow this book."));
      }

      toast.success("Book borrowed! Check My Borrows anytime.");
      router.refresh();
      setOpen(false);
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        disabled={!isAvailable}
        onClick={handleOpenModal}
        className="h-12 w-full rounded-xl bg-[#047857] text-sm font-semibold text-white shadow-none transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:bg-slate-200 dark:disabled:bg-[#253831] disabled:text-slate-500 dark:disabled:text-slate-400"
      >
        {isAvailable ? "Borrow This Book" : "Not Available"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399]">
                  Confirm Borrow
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#0F172A] dark:text-[#E9F1ED]">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#17261F] hover:text-slate-600 dark:hover:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBorrow} noValidate className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="borrowerName" className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">
                  Borrower Name
                </Label>
                <Input
                  id="borrowerName"
                  type="text"
                  readOnly
                  value={borrowerName}
                  className="h-10 border-slate-200 dark:border-[#253831] bg-slate-50 dark:bg-[#17261F] text-xs text-slate-600 dark:text-slate-300 focus-visible:border-slate-400 focus-visible:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Borrower Email</Label>
                <Input
                  readOnly
                  value={currentUser?.email || ""}
                  className="h-10 border-slate-200 dark:border-[#253831] bg-slate-50 dark:bg-[#17261F] text-xs text-slate-600 dark:text-slate-300 focus-visible:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="returnDate" className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">
                  Return Date (Within 14 days)
                </Label>
                <Input
                  id="returnDate"
                  type="date"
                  required
                  value={returnDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="h-10 border-slate-200 dark:border-[#253831] text-xs text-[#0F172A] dark:text-[#E9F1ED] focus-visible:border-slate-400 focus-visible:ring-0"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                  className="h-10 border-slate-200 dark:border-[#253831] text-xs text-[#0F172A] dark:text-[#E9F1ED]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 bg-[#047857] px-5 text-xs font-semibold text-white hover:bg-[#065F46]"
                >
                  {loading && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
                  {loading ? "Confirming..." : "Confirm Borrow"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}