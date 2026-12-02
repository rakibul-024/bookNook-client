"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Link2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { authClient } from "@/lib/auth-client";
import { getApiError, privateApiFetch } from "@/lib/api-client";

const CATEGORIES = [
  "Fiction",
  "Science",
  "History",
  "Kids",
  "Others",
];

const LANGUAGES = [
  "English",
  "Bangla",
  "Arabic",
  "Hindi",
  "French",
  "Spanish",
  "German",
  "Others",
];

const AddBookPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const currentUser = session?.user;

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Category state
  const [category, setCategory] = useState("");

  // Language & Custom Language states
  const [language, setLanguage] = useState("");
  const [customLanguage, setCustomLanguage] = useState("");

  const [totalCopies, setTotalCopies] = useState(1);
  const [description, setDescription] = useState("");

  // Cover image states (supports both File Upload and Direct URL)
  const [coverMode, setCoverMode] = useState("upload"); // "upload" | "url"
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [loading, setLoading] = useState(false);

  // Protect private route
  useEffect(() => {
    if (!isPending && !currentUser?.email) {
      router.push("/login?callbackUrl=/add-book");
    }
  }, [currentUser, isPending, router]);

  // Clean neutral focus style without colorful outline
  const cleanInputClass =
    "h-10 border-slate-200 dark:border-[#253831] text-[#0F172A] dark:text-[#E9F1ED] shadow-none focus:outline-none focus-visible:border-slate-400 focus-visible:ring-0 focus-visible:ring-offset-0";

  const cleanSelectTriggerClass =
    "h-10 w-full border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] text-[#0F172A] dark:text-[#E9F1ED] shadow-none focus:outline-none focus:border-slate-400 focus:ring-0 focus-visible:border-slate-400 focus-visible:ring-0";

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      toast.error("Please upload a valid PNG, JPG, or WEBP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      return;
    }
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const removeCover = () => {
    setCoverFile(null);
    setCoverPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser?.email) return;

    const finalCategory = category;
    const finalLanguage =
      language === "Others" ? customLanguage.trim() : language;

    if (
      !title.trim() ||
      !author.trim() ||
      !finalCategory ||
      !finalLanguage ||
      !description.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!Number.isInteger(Number(totalCopies)) || Number(totalCopies) < 1) {
      toast.error("Total copies must be a whole number greater than zero.");
      return;
    }

    if (coverMode === "upload" && !coverFile) {
      toast.error("Please upload a book cover image.");
      return;
    }

    if (coverMode === "url" && !imageUrlInput.trim()) {
      toast.error("Please provide a valid book cover image URL.");
      return;
    }

    if (coverMode === "url") {
      try {
        const imageUrl = new URL(imageUrlInput.trim());
        if (!["http:", "https:"].includes(imageUrl.protocol)) {
          throw new Error("Invalid image URL");
        }
      } catch {
        toast.error("Please provide a valid book cover image URL.");
        return;
      }
    }

    setLoading(true);

    try {
      let finalImageUrl = "";

      if (coverMode === "upload") {
        const formData = new FormData();
        formData.append("image", coverFile);

        const imgbbRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
          {
            method: "POST",
            body: formData,
          }
        );
        const imgbbData = await imgbbRes.json();

        if (!imgbbData.success) {
          throw new Error(
            "Image upload failed. Please check your ImgBB API key."
          );
        }

        finalImageUrl = imgbbData.data.display_url;
      } else {
        finalImageUrl = imageUrlInput.trim();
      }

      const newBook = {
        title: title.trim(),
        author: author.trim(),
        category: finalCategory,
        language: finalLanguage,
        totalCopies: Number(totalCopies) || 1,
        image: finalImageUrl,
        description: description.trim(),
        userName: currentUser.name,
        userEmail: currentUser.email,
      };

      const res = await privateApiFetch("/books", {
        method: "POST",
        body: JSON.stringify(newBook),
      });

      if (!res.ok) {
        throw new Error(await getApiError(res, "Failed to save book."));
      }

      toast.success("Book added successfully!");
      router.push("/books");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1412]">
        <Loader2 className="h-6 w-6 animate-spin text-[#047857] dark:text-[#34D399]" />
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1412] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#047857] dark:text-[#34D399]">
            Share a story
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#0F172A] dark:text-[#E9F1ED] sm:text-4xl">
            Give a book a new beginning.
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Add a book to the community shelf. Someone&apos;s next favorite could be yours.
          </p>
        </div>

        {/* Shadcn Form Card */}
        <Card className="border-slate-200/80 dark:border-[#253831]/80 bg-white dark:bg-[#13211C] shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#0F172A] dark:text-[#E9F1ED]">
              Book information
            </CardTitle>
            <CardDescription className="text-slate-500 dark:text-slate-400">
              A few details help readers discover your book.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Row 1: Book Title & Author */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="title" className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Book title <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>
                  <Input
                    id="title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. The Midnight Library"
                    className={cleanInputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="author" className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Author <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>
                  <Input
                    id="author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Matt Haig"
                    className={cleanInputClass}
                  />
                </div>
              </div>

              {/* Row 2: Category & Language (with custom "Others" input) */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Category <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>
                  <Select
                    value={category}
                    onValueChange={setCategory}
                  >
                    <SelectTrigger className={cleanSelectTriggerClass}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent className="border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C]">
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                </div>

                <div className="space-y-2">
                  <Label className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Language <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>
                  <Select
                    value={language}
                    onValueChange={(val) => {
                      setLanguage(val);
                      if (val !== "Others") setCustomLanguage("");
                    }}
                  >
                    <SelectTrigger className={cleanSelectTriggerClass}>
                      <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent className="border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C]">
                      {LANGUAGES.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {language === "Others" && (
                    <Input
                      type="text"
                      required
                      value={customLanguage}
                      onChange={(e) => setCustomLanguage(e.target.value)}
                      placeholder="Write custom language (e.g. Japanese)"
                      className={cleanInputClass}
                    />
                  )}
                </div>
              </div>

              {/* Row 3: Total Copies */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="totalCopies" className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Total copies <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>
                  <Input
                    id="totalCopies"
                    type="number"
                    min={1}
                    required
                    value={totalCopies}
                    onChange={(e) => setTotalCopies(e.target.value)}
                    className={cleanInputClass}
                  />
                </div>
              </div>

              {/* Row 4: Book Cover (Upload OR Direct Image Link) */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label className="text-[#0F172A] dark:text-[#E9F1ED]">
                    Book cover <span className="text-rose-500 dark:text-rose-400">*</span>
                  </Label>

                  <div className="inline-flex rounded-lg border border-slate-200 dark:border-[#253831] bg-slate-100/80 dark:bg-[#17261F]/80 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setCoverMode("upload")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
                        coverMode === "upload"
                          ? "bg-white dark:bg-[#13211C] text-[#0F172A] dark:text-[#E9F1ED] shadow-2xs"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Upload Image
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoverMode("url")}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
                        coverMode === "url"
                          ? "bg-white dark:bg-[#13211C] text-[#0F172A] dark:text-[#E9F1ED] shadow-2xs"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
                      }`}
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      Image Link
                    </button>
                  </div>
                </div>

                {coverMode === "upload" ? (
                  !coverPreview ? (
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-9 text-center transition-colors ${
                        isDragging
                          ? "border-[#047857] bg-emerald-50/70 dark:bg-emerald-950/70"
                          : "border-slate-300 dark:border-[#33463D] bg-[#F8FAFC] dark:bg-[#0B1412] hover:border-[#047857] hover:bg-emerald-50/40 dark:hover:bg-emerald-950/70"
                      }`}
                    >
                      <Upload className="h-6 w-6 text-[#047857] dark:text-[#34D399]" />
                      <span className="mt-2.5 text-sm font-semibold text-[#047857] dark:text-[#34D399]">
                        Click to upload or drag and drop
                      </span>
                      <span className="mt-1 text-xs text-slate-400">
                        PNG, JPG or WEBP · Maximum 5 MB · 2:3 cover recommended
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleFileSelect(e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-[#253831] bg-[#F8FAFC] dark:bg-[#0B1412] p-3.5">
                      <div className="flex items-center gap-4">
                        <img
                          src={coverPreview}
                          alt="Book cover preview"
                          className="h-20 w-14 rounded-md object-cover shadow-xs"
                        />
                        <div>
                          <p className="line-clamp-1 text-sm font-medium text-[#0F172A] dark:text-[#E9F1ED]">
                            {coverFile?.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {(coverFile?.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={removeCover}
                        aria-label="Remove cover image"
                        className="text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-950/70 hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    <Input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="https://example.com/book-cover.jpg"
                      className={cleanInputClass}
                    />
                    {imageUrlInput.trim() && (
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-[#253831] bg-[#F8FAFC] dark:bg-[#0B1412] p-3">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={imageUrlInput.trim()}
                            alt="Cover link preview"
                            className="h-20 w-14 rounded-md border border-slate-200 dark:border-[#253831] bg-white dark:bg-[#13211C] object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            onLoad={(e) => {
                              e.currentTarget.style.display = "block";
                            }}
                          />
                          <p className="line-clamp-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
                            {imageUrlInput.trim()}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setImageUrlInput("")}
                          aria-label="Clear image link"
                          className="text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-950/70 hover:text-rose-600 dark:hover:text-rose-400"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Row 5: Description */}
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-[#0F172A] dark:text-[#E9F1ED]">
                  Description <span className="text-rose-500 dark:text-rose-400">*</span>
                </Label>
                <Textarea
                  id="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What makes this book worth picking up?"
                  className="border-slate-200 dark:border-[#253831] text-[#0F172A] dark:text-[#E9F1ED] shadow-none focus:outline-none focus-visible:border-slate-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>

              {/* Row 6: Contributor Info */}
              <div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="userName" className="text-[#0F172A] dark:text-[#E9F1ED]">
                      Your name <span className="text-rose-500 dark:text-rose-400">*</span>
                    </Label>
                    <Input
                      id="userName"
                      type="text"
                      readOnly
                      value={currentUser?.name || ""}
                      className={`${cleanInputClass} cursor-not-allowed bg-slate-100/80 dark:bg-[#17261F]/80 text-slate-500 dark:text-slate-400`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="userEmail" className="text-[#0F172A] dark:text-[#E9F1ED]">
                      Email address
                    </Label>
                    <Input
                      id="userEmail"
                      type="email"
                      readOnly
                      value={currentUser?.email || ""}
                      className="h-10 cursor-not-allowed border-slate-200 dark:border-[#253831] bg-slate-100/80 dark:bg-[#17261F]/80 text-slate-500 dark:text-slate-400 shadow-none focus:outline-none focus-visible:border-slate-200 dark:focus-visible:border-[#253831] focus-visible:ring-0"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-slate-400">
                  Contributor details come from your signed-in account.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={loading}
                  className="h-10 border-slate-200 dark:border-[#253831] px-5 text-[#0F172A] dark:text-[#E9F1ED] hover:bg-slate-50 dark:hover:bg-[#17261F]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 bg-[#047857] px-6 text-white hover:bg-[#065F46]"
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? "Adding Book..." : "Add Book"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AddBookPage;