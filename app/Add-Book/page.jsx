"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Link2, X, Loader2 } from "lucide-react";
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

const CATEGORIES = [
  "Fiction",
  "Non-Fiction",
  "Science",
  "Technology",
  "History",
  "Biography",
  "Self-Development",
  "Islamic",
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

  const user = {
    name: "Maya Chen",
    email: "maya.chen@email.com",
  };

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Category & Custom Category states
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");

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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Clean neutral focus style without colorful outline
  const cleanInputClass =
    "h-10 border-slate-200 text-[#0F172A] shadow-none focus:outline-none focus-visible:border-slate-400 focus-visible:ring-0 focus-visible:ring-offset-0";

  const cleanSelectTriggerClass =
    "h-10 w-full border-slate-200 bg-white text-[#0F172A] shadow-none focus:outline-none focus:border-slate-400 focus:ring-0 focus-visible:border-slate-400 focus-visible:ring-0";

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Please upload a valid PNG, JPG, or WEBP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }
    setError("");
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
    setError("");
    setSuccess("");

    const finalCategory =
      category === "Others" ? customCategory.trim() : category;
    const finalLanguage =
      language === "Others" ? customLanguage.trim() : language;

    if (
      !title.trim() ||
      !author.trim() ||
      !finalCategory ||
      !finalLanguage ||
      !description.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (coverMode === "upload" && !coverFile) {
      setError("Please upload a book cover image.");
      return;
    }

    if (coverMode === "url" && !imageUrlInput.trim()) {
      setError("Please provide a valid book cover image URL.");
      return;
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
          throw new Error("Image upload failed. Please check your ImgBB API key.");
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
        userName: user.name,
        userEmail: user.email,
      };

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/books`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBook),
      });

      if (!res.ok) {
        throw new Error("Failed to save book to the server.");
      }

      setSuccess("Book added successfully!");
      setTimeout(() => {
        router.push("/books");
      }, 1000);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Page Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#047857]">
            Share a story
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#0F172A] sm:text-4xl">
            Give a book a new beginning.
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Add a book to the community shelf. Someone&apos;s next favorite could be yours.
          </p>
        </div>

        {/* Shadcn Form Card */}
        <Card className="border-slate-200/80 bg-white shadow-xs">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-[#0F172A]">
              Book information
            </CardTitle>
            <CardDescription className="text-slate-500">
              A few details help readers discover your book.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="mb-6 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-[#047857]">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Book Title & Author */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="title" className="text-[#0F172A]">
                    Book title <span className="text-rose-500">*</span>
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
                  <Label htmlFor="author" className="text-[#0F172A]">
                    Author <span className="text-rose-500">*</span>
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
                  <Label className="text-[#0F172A]">
                    Category <span className="text-rose-500">*</span>
                  </Label>
                  <Select
                    value={category}
                    onValueChange={(val) => {
                      setCategory(val);
                      if (val !== "Others") setCustomCategory("");
                    }}
                  >
                    <SelectTrigger className={cleanSelectTriggerClass}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent className="border-slate-200 bg-white">
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {category === "Others" && (
                    <Input
                      type="text"
                      required
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder="Write custom category (e.g. Poetry)"
                      className={cleanInputClass}
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-[#0F172A]">
                    Language <span className="text-rose-500">*</span>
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
                    <SelectContent className="border-slate-200 bg-white">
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
                  <Label htmlFor="totalCopies" className="text-[#0F172A]">
                    Total copies <span className="text-rose-500">*</span>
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
                  <Label className="text-[#0F172A]">
                    Book cover <span className="text-rose-500">*</span>
                  </Label>

                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setCoverMode("upload");
                        setError("");
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
                        coverMode === "upload"
                          ? "bg-white text-[#0F172A] shadow-2xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Upload Image
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCoverMode("url");
                        setError("");
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
                        coverMode === "url"
                          ? "bg-white text-[#0F172A] shadow-2xs"
                          : "text-slate-500 hover:text-slate-800"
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
                          ? "border-[#047857] bg-emerald-50/70"
                          : "border-slate-300 bg-[#F8FAFC] hover:border-[#047857] hover:bg-emerald-50/40"
                      }`}
                    >
                      <Upload className="h-6 w-6 text-[#047857]" />
                      <span className="mt-2.5 text-sm font-semibold text-[#047857]">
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
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                      <div className="flex items-center gap-4">
                        <img
                          src={coverPreview}
                          alt="Book cover preview"
                          className="h-20 w-14 rounded-md object-cover shadow-xs"
                        />
                        <div>
                          <p className="line-clamp-1 text-sm font-medium text-[#0F172A]">
                            {coverFile?.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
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
                        className="text-slate-400 hover:bg-rose-50 hover:text-rose-600"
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
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={imageUrlInput.trim()}
                            alt="Cover link preview"
                            className="h-20 w-14 rounded-md border border-slate-200 bg-white object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            onLoad={(e) => {
                              e.currentTarget.style.display = "block";
                            }}
                          />
                          <p className="line-clamp-1 max-w-md text-xs text-slate-500">
                            {imageUrlInput.trim()}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setImageUrlInput("")}
                          aria-label="Clear image link"
                          className="text-slate-400 hover:bg-rose-50 hover:text-rose-600"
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
                <Label htmlFor="description" className="text-[#0F172A]">
                  Description <span className="text-rose-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What makes this book worth picking up?"
                  className="border-slate-200 text-[#0F172A] shadow-none focus:outline-none focus-visible:border-slate-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>

              {/* Row 6: Contributor Read-only Info */}
              <div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="userName" className="text-[#0F172A]">
                      Your name
                    </Label>
                    <Input
                      id="userName"
                      type="text"
                      readOnly
                      value={user.name}
                      className="h-10 cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-500 shadow-none focus:outline-none focus-visible:border-slate-200 focus-visible:ring-0"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="userEmail" className="text-[#0F172A]">
                      Email address
                    </Label>
                    <Input
                      id="userEmail"
                      type="email"
                      readOnly
                      value={user.email}
                      className="h-10 cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-500 shadow-none focus:outline-none focus-visible:border-slate-200 focus-visible:ring-0"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-slate-400">
                  Your contributor details are filled from your profile.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={loading}
                  className="h-10 border-slate-200 px-5 text-[#0F172A] hover:bg-slate-50"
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