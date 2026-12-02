"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Edit3,
  ImagePlus,
  LoaderCircle,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const { data: session, isPending, error, refetch } = authClient.useSession();
  const user = session?.user;

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedImage, setEditedImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!isPending && !error && !user) {
      router.replace("/login?callbackUrl=/profile");
    }
  }, [error, isPending, router, user]);

  useEffect(() => {
    if (error) toast.error(error.message || "Failed to load your profile.");
  }, [error]);

  // Convert local file to Base64 data URL (max 1MB)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      toast.error("Please select an image smaller than 1MB or use an image URL.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setEditedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    const cleanName = editedName.trim() || user?.name || "";
    const cleanImage = editedImage.trim();

    if (cleanName === (user?.name || "") && cleanImage === (user?.image || "")) {
      setIsEditing(false);
      return;
    }

    try {
      setSaving(true);
      const { error: updateError } = await authClient.updateUser({
        name: cleanName,
        image: cleanImage || undefined,
      });

      if (updateError) {
        toast.error(updateError.message || "Failed to update profile.");
        return;
      }

      await refetch();
      router.refresh();
      setIsEditing(false);
      toast.success("Profile updated successfully.");
    } catch {
      toast.error("Could not update profile. Try a shorter image URL.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const { error: logoutError } = await authClient.signOut();
      if (logoutError) {
        toast.error(logoutError.message || "Unable to log out. Please try again.");
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  if (isPending || (!user && !error)) {
    return (
      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#f7f8f6] dark:bg-[#0B1412] px-4">
        <div
          className="flex items-center gap-2 text-sm text-[#52766d] dark:text-[#8FB3A5]"
          role="status"
        >
          <LoaderCircle className="h-4 w-4 animate-spin text-[#067655] dark:text-[#34D399]" />
          Loading your profile...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#f7f8f6] dark:bg-[#0B1412] px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-red-200 dark:border-rose-900/70 bg-white dark:bg-[#13211C] p-7 text-center shadow-xs sm:p-10">
          <h1 className="font-serif text-2xl text-[#132a20] dark:text-[#E9F1ED]">
            We couldn&apos;t load your profile
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{error.message}</p>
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

  const displayImage = isEditing ? editedImage || undefined : user?.image || undefined;

  return (
    <section className="min-h-[calc(100vh-64px)] bg-[#f7f8f6] dark:bg-[#0B1412] px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        {/* Top Page Title */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl tracking-tight text-[#132a20] dark:text-[#E9F1ED] sm:text-4xl">
              My Profile
            </h1>
            <p className="mt-1.5 text-sm text-[#5c6b64] dark:text-[#A7B8B0]">
              Manage your BookNook account details and reading activity.
            </p>
          </div>

          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#067655] dark:text-[#34D399] transition-colors hover:text-[#05583f] dark:hover:text-[#6EE7B7]"
          >
            Browse books
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main Profile Card */}
        <div className="overflow-hidden rounded-3xl border border-[#e3e7e4] dark:border-[#253831] bg-white dark:bg-[#13211C] shadow-xs">
          {/* Forest Green Cover Strip */}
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
                {/* Avatar with Camera Overlay in Edit Mode */}
                <div className="relative shrink-0">
                  <Avatar className="h-28 w-28 border-4 border-white shadow-sm sm:h-32 sm:w-32">
                    <AvatarImage
                      src={displayImage}
                      alt={user?.name || "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-[#e3eee8] dark:bg-[#1E3A2E] text-3xl font-semibold text-[#132a20] dark:text-[#E9F1ED]">
                      {initials}
                    </AvatarFallback>
                  </Avatar>

                  {isEditing && (
                    <>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        title="Choose photo from device"
                        className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#067655] text-white shadow-sm transition-colors hover:bg-[#056045] cursor-pointer"
                      >
                        <Camera className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                <div className="pt-2 sm:pt-20">
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                    <h2 className="font-serif text-2xl font-medium text-[#132a20] dark:text-[#E9F1ED]">
                      {user?.name || "BookNook reader"}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f3ee] dark:bg-[#1E3A2E] px-2.5 py-0.5 text-[11px] font-semibold text-[#067655] dark:text-[#34D399]">
                      <ShieldCheck className="h-3 w-3" />
                      Reader
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5c6b64] dark:text-[#A7B8B0]">{user?.email}</p>
                </div>
              </div>

              {/* Edit / Save Actions */}
              <div className="sm:pt-20">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditedName(user?.name || "");
                      setEditedImage(user?.image || "");
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#dce2de] dark:border-[#253831] bg-[#f8faf9] dark:bg-[#17261F] px-4 py-2 text-xs font-semibold text-[#132a20] dark:text-[#E9F1ED] transition-colors hover:bg-[#eef3f0] dark:hover:bg-[#1C2E28] cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-[#067655] dark:text-[#34D399]" />
                    Edit profile
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setEditedName(user?.name || "");
                        setEditedImage(user?.image || "");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-[#253831] px-3.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#17261F] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveProfile}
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

            <div className="my-8 border-t border-[#edf0ee] dark:border-[#253831]" />

            {/* Account Information Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e6eae7] dark:border-[#253831] bg-[#fbfcfb] dark:bg-[#13211C] p-6">
                <div className="flex items-center gap-2 text-[#52766d] dark:text-[#8FB3A5]">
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
                    placeholder="Enter your name"
                    className="mt-3 h-10 w-full rounded-lg border border-[#067655] bg-white dark:bg-[#13211C] px-3 text-sm font-medium text-[#132a20] dark:text-[#E9F1ED] focus:outline-none focus:ring-2 focus:ring-[#067655]/15"
                  />
                ) : (
                  <p className="mt-3 break-words text-base font-medium text-[#132a20] dark:text-[#E9F1ED]">
                    {user?.name || "Not provided"}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-[#e6eae7] dark:border-[#253831] bg-[#fbfcfb] dark:bg-[#13211C] p-6">
                <div className="flex items-center gap-2 text-[#52766d] dark:text-[#8FB3A5]">
                  <Mail className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Email address
                  </p>
                </div>
                <p className="mt-3 break-all text-base font-medium text-[#132a20] dark:text-[#E9F1ED]">
                  {user?.email || "Not provided"}
                </p>
              </div>

              {/* Profile Photo URL / Upload Box (Visible when editing) */}
              {isEditing && (
                <div className="rounded-2xl border border-[#e6eae7] dark:border-[#253831] bg-[#fbfcfb] dark:bg-[#13211C] p-6 sm:col-span-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#52766d] dark:text-[#8FB3A5]">
                      <ImagePlus className="h-4 w-4" />
                      <p className="text-xs font-semibold uppercase tracking-wider">
                        Profile picture URL or upload
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-semibold text-[#067655] dark:text-[#34D399] hover:underline cursor-pointer"
                    >
                      Upload from device
                    </button>
                  </div>

                  <input
                    type="url"
                    value={editedImage}
                    onChange={(e) => setEditedImage(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="mt-3 h-10 w-full rounded-lg border border-[#067655] bg-white dark:bg-[#13211C] px-3 text-sm text-[#132a20] dark:text-[#E9F1ED] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#067655]/15"
                  />
                  <p className="mt-1.5 text-[11px] text-[#64736c] dark:text-[#8C9E96]">
                    Paste an image link or click the camera icon / &ldquo;Upload from device&rdquo; (max 1MB).
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Quick Actions Bar */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f4f7f5] dark:bg-[#17261F] px-5 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/my-books"
                  className="inline-flex items-center gap-2 rounded-lg bg-white dark:bg-[#13211C] px-4 py-2.5 text-xs font-semibold text-[#132a20] dark:text-[#E9F1ED] shadow-2xs transition-colors hover:text-[#067655] dark:hover:text-[#34D399]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#067655] dark:text-[#34D399]" />
                  My Books
                </Link>
                <Link
                  href="/my-borrows"
                  className="inline-flex items-center gap-2 rounded-lg bg-white dark:bg-[#13211C] px-4 py-2.5 text-xs font-semibold text-[#132a20] dark:text-[#E9F1ED] shadow-2xs transition-colors hover:text-[#067655] dark:hover:text-[#34D399]"
                >
                  My Borrows
                </Link>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-red-600 dark:text-red-400 transition-colors hover:bg-red-50 dark:hover:bg-red-950/70 disabled:opacity-60 cursor-pointer"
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