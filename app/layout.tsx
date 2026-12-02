import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import FooterPage from "@/components/FooterPage";
import NavbarPage from "@/components/NavbarPage";
import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "@/components/theme-provider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "BookNook | Home",
    template: "BookNook | %s",
  },
  description: "Browse, share, and borrow books from your community library.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${lora.variable} h-full antialiased`}
    >
      <body>
        <ThemeProvider>
          <Suspense
            fallback={
              <div className="h-16 border-b border-slate-200 bg-white dark:border-[#253831] dark:bg-[#13211C]" />
            }
          >
            <NavbarPage />
          </Suspense>
          <main>{children}</main>
          <FooterPage></FooterPage>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}