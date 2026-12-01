"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export default function BorrowBookModal({ book, availableCopies }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const currentUser = session?.user;

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [borrowerName, setBorrowerName] = useState("");

  // Default return date: 14 days from today
  const [returnDate, setReturnDate] = useState(() =>
    new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );

  const isAvailable = Number(availableCopies) > 0;
  const title = book.title || book.bookName || "Untitled Book";

  const handleOpenModal = () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    setBorrowerName(currentUser.name || "");
    setOpen(true);
  };

  const handleBorrow = async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/borrows`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: book._id,
          bookTitle: title,
          bookImage: book.image,
          author: book.author,
          category: book.category,
          borrowerName: borrowerName.trim() || currentUser.name,
          borrowerEmail: currentUser.email,
          returnDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Could not borrow this book.");
      }

      setSuccess("Book borrowed! Check 'My Borrows' anytime.");
      router.refresh();
      setTimeout(() => {
        setOpen(false);
        setSuccess("");
      }, 1200);
    } catch (err) {
      setError(err.message || "Something went wrong.");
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
        className="h-12 w-full rounded-xl bg-[#047857] text-sm font-semibold text-white shadow-none transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
      >
        {isAvailable ? "Borrow This Book" : "Currently Unavailable"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                  Confirm Borrow
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#0F172A]">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-[#047857]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleBorrow} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="borrowerName" className="text-xs text-[#0F172A]">
                  Borrower Name
                </Label>
                <Input
                  id="borrowerName"
                  type="text"
                  required
                  value={borrowerName}
                  onChange={(e) => setBorrowerName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-10 border-slate-200 text-xs text-[#0F172A] focus-visible:border-slate-400 focus-visible:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-[#0F172A]">Borrower Email</Label>
                <Input
                  readOnly
                  value={currentUser?.email || ""}
                  className="h-10 border-slate-200 bg-slate-50 text-xs text-slate-600 focus-visible:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="returnDate" className="text-xs text-[#0F172A]">
                  Return Date (Within 14 days)
                </Label>
                <Input
                  id="returnDate"
                  type="date"
                  required
                  value={returnDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="h-10 border-slate-200 text-xs text-[#0F172A] focus-visible:border-slate-400 focus-visible:ring-0"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                  className="h-10 border-slate-200 text-xs text-[#0F172A]"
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