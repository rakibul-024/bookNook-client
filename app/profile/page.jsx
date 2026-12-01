"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Check,
  Edit3,
  LoaderCircle,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending, error, refetch } = authClient.useSession();
  const user = session?.user;

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!isPending && !error && !user) {
      router.replace("/login");
    }
  }, [error, isPending, router, user]);

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!editedName.trim() || editedName.trim() === user?.name) {
      setIsEditing(false);
      return;
    }
    try {
      setSaving(true);
      await authClient.updateUser({ name: editedName.trim() });
      await refetch();
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await authClient.signOut();
    router.replace("/login");
    router.refresh();
  };

  if (isPending || (!user && !error)) {
    return (
      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#f7f8f6] px-4">
        <div
          className="flex items-center gap-2 text-sm text-[#52766d]"
          role="status"
        >
          <LoaderCircle className="h-4 w-4 animate-spin text-[#067655]" />
          Loading your profile...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#f7f8f6] px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-white p-7 text-center shadow-xs sm:p-10">
          <h1 className="font-serif text-2xl text-[#132a20]">
            We couldn&apos;t load your profile
          </h1>
          <p className="mt-3 text-sm text-slate-600">{error.message}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-6 rounded-lg bg-[#067655] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#056045] cursor-pointer"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <section className="min-h-[calc(100vh-64px)] bg-[#f7f8f6] px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        {/* Top Page Title */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#067655]">
              Your account
            </p>
            <h1 className="mt-2 font-serif text-3xl tracking-tight text-[#132a20] sm:text-4xl">
              My Profile
            </h1>
            <p className="mt-1.5 text-sm text-[#5c6b64]">
              Manage your BookNook account details and reading activity.
            </p>
          </div>

          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#067655] transition-colors hover:text-[#05583f]"
          >
            Browse books
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main Profile Card */}
        <div className="overflow-hidden rounded-3xl border border-[#e3e7e4] bg-white shadow-xs">
          {/* Taller Forest Green Cover Strip */}
          <div className="relative h-44 bg-gradient-to-r from-[#132a20] via-[#18392b] to-[#067655] sm:h-52">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
              style={{
                backgroundImage: `url('/images/Sunlit reading nook.png')`,
              }}
            />
          </div>

          {/* Avatar & Identity Header */}
          <div className="px-6 pb-10 sm:px-10 sm:pb-12">
            <div className="-mt-14 flex flex-col items-center justify-between gap-5 sm:-mt-16 sm:flex-row sm:items-start">
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:gap-5 sm:text-left">
                <Avatar className="h-28 w-28 shrink-0 border-4 border-white shadow-sm sm:h-32 sm:w-32">
                  <AvatarImage
                    src={user?.image || undefined}
                    alt={user?.name || "User"}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-[#e3eee8] text-3xl font-semibold text-[#132a20]">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className="pt-2 sm:pt-20">
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                    <h2 className="font-serif text-2xl font-medium text-[#132a20]">
                      {user?.name || "BookNook reader"}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f3ee] px-2.5 py-0.5 text-[11px] font-semibold text-[#067655]">
                      <ShieldCheck className="h-3 w-3" />
                      Reader
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5c6b64]">{user?.email}</p>
                </div>
              </div>

              {/* Edit / Save Actions */}
              <div className="sm:pt-20">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditedName(user?.name || "");
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#dce2de] bg-[#f8faf9] px-4 py-2 text-xs font-semibold text-[#132a20] transition-colors hover:bg-[#eef3f0] cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-[#067655]" />
                    Edit name
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setEditedName(user?.name || "");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveName}
                      disabled={saving}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#067655] px-4 py-2 text-xs font-semibold text-white hover:bg-[#056045] disabled:opacity-60 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="my-8 border-t border-[#edf0ee]" />

            {/* Account Information Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e6eae7] bg-[#fbfcfb] p-6">
                <div className="flex items-center gap-2 text-[#52766d]">
                  <UserRound className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Full name
                  </p>
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="mt-3 h-10 w-full rounded-lg border border-[#067655] bg-white px-3 text-sm font-medium text-[#132a20] focus:outline-none focus:ring-2 focus:ring-[#067655]/15"
                  />
                ) : (
                  <p className="mt-3 break-words text-base font-medium text-[#132a20]">
                    {user?.name || "Not provided"}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-[#e6eae7] bg-[#fbfcfb] p-6">
                <div className="flex items-center gap-2 text-[#52766d]">
                  <Mail className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Email address
                  </p>
                </div>
                <p className="mt-3 break-all text-base font-medium text-[#132a20]">
                  {user?.email || "Not provided"}
                </p>
              </div>
            </div>

            {/* Bottom Quick Actions Bar */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f4f7f5] px-5 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/my-books"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#132a20] shadow-2xs transition-colors hover:text-[#067655]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#067655]" />
                  My Books
                </Link>
                <Link
                  href="/my-borrows"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#132a20] shadow-2xs transition-colors hover:text-[#067655]"
                >
                  My Borrows
                </Link>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}