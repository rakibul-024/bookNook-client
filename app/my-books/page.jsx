"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookPlus,
  Library,
  Loader2,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getApiError, privateApiFetch } from "@/lib/api-client";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function MyBooksPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user;

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [editingBook, setEditingBook] = useState(null);
  const [saving, setSaving] = useState(false);

  // Delete confirmation state
  const [deletingBook, setDeletingBook] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (!currentUser?.email) {
      router.push("/login?callbackUrl=/my-books");
      return;
    }

    const fetchMyBooks = async () => {
      try {
        const res = await privateApiFetch(
          `/books?email=${encodeURIComponent(currentUser.email)}`,
        );
        if (!res.ok) throw new Error(await getApiError(res, "Failed to fetch your books."));
        setBooks(await res.json());
      } catch (error) {
        toast.error(error.message || "Failed to fetch your books.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBooks();
  }, [currentUser, isPending, router]);

  // Update book handler
  const handleUpdateBook = async (e) => {
    e.preventDefault();
    if (!editingBook) return;

    setSaving(true);
    try {
      const res = await privateApiFetch(`/books/${editingBook._id}`, {
        method: "PATCH",
        body: JSON.stringify(editingBook),
      });

      if (!res.ok) throw new Error(await getApiError(res, "Failed to update book."));
      const updatedBook = await res.json();
      setBooks((prev) =>
        prev.map((book) =>
          book._id === editingBook._id ? updatedBook : book,
        ),
      );
      setEditingBook(null);
      toast.success("Book updated successfully.");
    } catch (error) {
      toast.error(error.message || "Failed to update book.");
    } finally {
      setSaving(false);
    }
  };

  // Delete book handler
  const handleDeleteBook = async () => {
    if (!deletingBook) return;

    setDeleting(true);
    try {
      const res = await privateApiFetch(`/books/${deletingBook._id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error(await getApiError(res, "Failed to delete book."));
      setBooks((prev) => prev.filter((book) => book._id !== deletingBook._id));
      setDeletingBook(null);
      toast.success("Book deleted successfully.");
    } catch (error) {
      toast.error(error.message || "Failed to delete book.");
    } finally {
      setDeleting(false);
    }
  };

  if (isPending || loading) {
    return (
      <LoadingSpinner label="Loading your contributed books..." />
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1412] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 dark:border-[#253831]/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#047857] dark:text-[#34D399]">
              Personal Shelf
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#E9F1ED]">
              My Books
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage the books you have shared with the BookNook community.
            </p>
          </div>

          <Link href="/add-book">
            <Button className="h-10 gap-1.5 bg-[#047857] px-5 text-xs font-semibold text-white hover:bg-[#065F46]">
              <BookPlus className="h-3.5 w-3.5" />
              <span>Add New Book</span>
            </Button>
          </Link>
        </div>

        {/* Empty State */}
        {books.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] px-6 py-16 text-center shadow-2xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2923]/[0.06] dark:bg-[#2C5646]/[0.06] text-[#047857] dark:text-[#34D399]">
              <Library className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl text-[#0F172A] dark:text-[#E9F1ED]">
              You haven&apos;t added any books yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Share a book from your shelf so fellow readers can discover and borrow it.
            </p>
            <Link href="/add-book" className="mt-6 inline-block">
              <Button className="h-10 bg-[#047857] px-6 text-xs font-semibold text-white hover:bg-[#065F46]">
                Share Your First Book
              </Button>
            </Link>
          </div>
        ) : (
          /* User Books List */
          <div className="space-y-4">
            {books.map((book) => {
              const title = book.title || book.bookName || "Untitled Book";
              const totalCopies = book.totalCopies ?? 1;
              const availableCopies =
                book.availableCopies !== undefined
                  ? book.availableCopies
                  : totalCopies;

              return (
                <article
                  key={book._id}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] p-5 shadow-2xs sm:flex-row sm:items-center"
                >
                  {/* Left: Cover & Book Info */}
                  <div className="flex items-start gap-4">
                    <Link
                      href={`/books/${book._id}`}
                      className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-slate-100 dark:bg-[#17261F] shadow-xs"
                    >
                      <img
                        src={
                          book.image ||
                          "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
                        }
                        alt={title}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {book.category && (
                          <span className="rounded bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                            {book.category}
                          </span>
                        )}
                        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#047857] dark:text-[#34D399]">
                          {availableCopies} / {totalCopies} available
                        </span>
                      </div>

                      <Link href={`/books/${book._id}`}>
                        <h3 className="mt-1.5 font-serif text-lg font-medium text-[#0F172A] dark:text-[#E9F1ED] hover:text-[#047857] dark:hover:text-[#34D399]">
                          {title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        by {book.author || "Unknown Author"} •{" "}
                        {book.language || "English"}
                      </p>
                    </div>
                  </div>

                  {/* Right: Edit & Delete Buttons */}
                  <div className="flex shrink-0 items-center gap-2.5">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setEditingBook({
                          ...book,
                          title,
                          totalCopies,
                          availableCopies,
                        })
                      }
                      className="h-9 gap-1.5 rounded-lg border-slate-200 dark:border-[#253831] px-3.5 text-xs font-semibold text-[#0F172A] dark:text-[#E9F1ED] hover:border-[#047857] hover:text-[#047857] dark:hover:text-[#34D399]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDeletingBook(book)}
                      className="h-9 gap-1.5 rounded-lg border-rose-200 dark:border-rose-900/70 px-3.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/70 hover:text-rose-700 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Book Modal */}
      {editingBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399]">
                  Update Details
                </p>
                <h3 className="mt-0.5 font-serif text-xl text-[#0F172A] dark:text-[#E9F1ED]">
                  Edit Book
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingBook(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#17261F] hover:text-slate-600 dark:hover:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateBook} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Book Title</Label>
                  <Input
                    required
                    value={editingBook.title || ""}
                    onChange={(e) =>
                      setEditingBook({ ...editingBook, title: e.target.value })
                    }
                    className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Author</Label>
                  <Input
                    required
                    value={editingBook.author || ""}
                    onChange={(e) =>
                      setEditingBook({ ...editingBook, author: e.target.value })
                    }
                    className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Category</Label>
                  <Input
                    value={editingBook.category || ""}
                    onChange={(e) =>
                      setEditingBook({
                        ...editingBook,
                        category: e.target.value,
                      })
                    }
                    className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Language</Label>
                  <Input
                    value={editingBook.language || ""}
                    onChange={(e) =>
                      setEditingBook({
                        ...editingBook,
                        language: e.target.value,
                      })
                    }
                    className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Total Copies</Label>
                  <Input
                    type="number"
                    min="1"
                    required
                    value={editingBook.totalCopies}
                    onChange={(e) =>
                      setEditingBook({
                        ...editingBook,
                        totalCopies: Number(e.target.value),
                      })
                    }
                    className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Available copies are recalculated from active borrows when the
                total is changed.
              </p>

              <div className="space-y-1.5">
                <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">
                  Cover Image URL
                </Label>
                <Input
                  type="url"
                  value={editingBook.image || ""}
                  onChange={(e) =>
                    setEditingBook({ ...editingBook, image: e.target.value })
                  }
                  className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-[#0F172A] dark:text-[#E9F1ED]">Description</Label>
                <textarea
                  rows={3}
                  value={editingBook.description || ""}
                  onChange={(e) =>
                    setEditingBook({
                      ...editingBook,
                      description: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-slate-200 dark:border-[#253831] p-2.5 text-xs text-[#0F172A] dark:text-[#E9F1ED] focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingBook(null)}
                  disabled={saving}
                  className="h-10 border-slate-200 dark:border-[#253831] text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={saving}
                  className="h-10 bg-[#047857] px-5 text-xs font-semibold text-white hover:bg-[#065F46]"
                >
                  {saving && (
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] p-6 shadow-xl">
            <h3 className="font-serif text-xl text-[#0F172A] dark:text-[#E9F1ED]">Delete Book?</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-[#0F172A] dark:text-[#E9F1ED]">
                {deletingBook.title || deletingBook.bookName}
              </span>{" "}
              from the library? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDeletingBook(null)}
                disabled={deleting}
                className="h-9 border-slate-200 dark:border-[#253831] text-xs"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={deleting}
                onClick={handleDeleteBook}
                className="h-9 bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-700"
              >
                {deleting && (
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                )}
                {deleting ? "Deleting..." : "Yes, Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}