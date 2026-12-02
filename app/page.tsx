import React, { Suspense } from "react";
import { connection } from "next/server";
import FeaturedBooks from "../components/FeaturedBooks";
import BannerPage from "../components/BannerPage";
import NewsletterSection from "../components/NewsletterSection";
import ReviewsPage from "../components/reviewsPage";
import WhyChooseSection from "../components/WhyChooseSection";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getApiEndpoint } from "@/lib/api-url";

export const metadata = {
  title: "Home",
};

async function FeaturedBooksSection() {
  await connection();

  let books = [];

  try {
    const booksUrl = getApiEndpoint("books");
    booksUrl.searchParams.set("sort", "createdAt");
    booksUrl.searchParams.set("order", "desc");
    booksUrl.searchParams.set("limit", "6");
    const res = await fetch(booksUrl, { cache: "no-store" });
    if (res.ok) {
      books = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch books:", error);
  }

  return <FeaturedBooks books={books} />;
}

export default function Home() {
  return (
    <main>
      <Suspense
        fallback={
          <LoadingSpinner label="Loading featured books..." />
        }
      >
        <BannerPage></BannerPage>
        <FeaturedBooksSection />
        <WhyChooseSection></WhyChooseSection>
        <ReviewsPage></ReviewsPage>
        <NewsletterSection></NewsletterSection>
      </Suspense>
    </main>
  );
}