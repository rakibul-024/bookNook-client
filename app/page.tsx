import React, { Suspense } from "react";
import { connection } from "next/server";
import FeaturedBooks from "../components/FeaturedBooks";
import BannerPage from "../components/BannerPage";
import NewsletterScetion from "../components/NewsletterSection";
import ReviewsPage from "../components/reviewsPage";
import WhyChooseSection from "../components/WhyChooseSection";


async function FeaturedBooksSection() {
  await connection();

  let books = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(`${apiUrl}/books`, { cache: "no-store" });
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
          <div className="py-16 text-center text-sm text-slate-400">
            Loading featured books...
          </div>
        }
      >
        <BannerPage></BannerPage>
        <FeaturedBooksSection />
        <WhyChooseSection></WhyChooseSection>
        <ReviewsPage></ReviewsPage>
        <NewsletterScetion></NewsletterScetion>
      </Suspense>
    </main>
  );
}