import React from "react";
import Link from "next/link";
import { BookOpen, Globe } from "lucide-react";

const FooterPage = () => {
  return (
    <footer className=" w-full bg-[#0F2A22] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
       
       
        <div className="border-b border-emerald-900/70 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Keep turning the page
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-5xl">
            Good books. Better together.
          </h2>
        </div>

    
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
         
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#047857] text-white">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                BookNook
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300/90">
              A little space for your next big adventure.
              <br />
              Add a book, borrow a book, return a book.
            </p>

            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Follow our next chapter
              </p>
              <div className="mt-3 flex items-center gap-3">
               
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow BookNook on X"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900/50 text-slate-200 transition-colors hover:bg-[#047857] hover:text-white"
                >
                  <svg
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

           
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow BookNook on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900/50 text-slate-200 transition-colors hover:bg-[#047857] hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

               
                <a
                  href="https://booknook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="BookNook Community"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900/50 text-slate-200 transition-colors hover:bg-[#047857] hover:text-white"
                >
                  <Globe className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

       
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300/90">
              <li>
                <Link
                  href="/books"
                  className="transition-colors hover:text-emerald-400"
                >
                  All Books
                </Link>
              </li>
              <li>
                <Link
                  href="/add-book"
                  className="transition-colors hover:text-emerald-400"
                >
                  Add a Book
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition-colors hover:text-emerald-400"
                >
                  How it works
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Your bookshelf</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300/90">
              <li>
                <Link
                  href="/my-books"
                  className="transition-colors hover:text-emerald-400"
                >
                  My Books
                </Link>
              </li>
              <li>
                <Link
                  href="/my-borrows"
                  className="transition-colors hover:text-emerald-400"
                >
                  My Borrows
                </Link>
              </li>
              <li>
                <Link
                  href="/#categories"
                  className="transition-colors hover:text-emerald-400"
                >
                  Browse categories
                </Link>
              </li>
            </ul>
          </div>

       
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300/90">
              <p>
                <a
                  href="mailto:hello@booknook.com"
                  className="transition-colors hover:text-emerald-400"
                >
                  booknook@gmail.com
                </a>
              </p>
              <p className="text-slate-400">Dhaka, Bangladesh</p>
              <p className="pt-2 text-slate-300/80">
                A community built around books.
              </p>
            </div>
          </div>
        </div>

      
        <div className="flex flex-col items-center justify-between gap-4 border-t border-emerald-900/70 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 BookNook. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterPage;