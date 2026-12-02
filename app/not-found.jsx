import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "404 - Page Not Found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F8FAFC] px-4 py-16">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-[#047857]">
          <BookOpen className="h-8 w-8" />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#047857]">
          404 - Page not found
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#0F172A]">
          This page is off the shelf.
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          The link may be incorrect, or the page may have moved.
        </p>
        <Link href="/" className="mt-6 inline-block">
          <Button className="bg-[#047857] text-white hover:bg-[#065F46]">
            Back to Home
          </Button>
        </Link>
      </div>
    </section>
  );
}
