"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, ChevronDown, LogOut, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const PUBLIC_LINKS = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/books" },
];

const PRIVATE_LINKS = [
  { name: "Add Book", href: "/add-book" },
  { name: "My Books", href: "/my-books" },
  { name: "My Borrows", href: "/my-borrows" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user ?? null;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const isLoggedIn = Boolean(user);
  const links = isLoggedIn ? [...PUBLIC_LINKS, ...PRIVATE_LINKS] : PUBLIC_LINKS;

  const handleLogout = async () => {
    setLogoutError("");

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setLogoutError(error.message || "Unable to log out. Please try again.");
        return;
      }

      router.refresh();
    } catch (error) {
      setLogoutError(
        error instanceof Error
          ? error.message
          : "Unable to log out. Please try again.",
      );
    }
  };

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  const renderLinks = (mobile = false) =>
    links.map((link) => {
      const isActive = pathname === link.href;
      return (
        <Link
          key={link.href}
          href={link.href}
          onClick={mobile ? () => setMobileMenuOpen(false) : undefined}
          className={`text-sm font-medium transition-colors ${
            mobile
              ? `rounded-md px-3 py-2 ${
                  isActive
                    ? "bg-emerald-700/10 text-[#047857]"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-[#047857]"
                }`
              : isActive
                ? "relative py-5 text-[#047857] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#047857]"
                : "py-5 text-slate-600 hover:text-[#047857]"
          }`}
        >
          {link.name}
        </Link>
      );
    });

  return (
   <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 text-slate-900 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#047857] text-white">
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#0F172A]">
            BookNook
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">{renderLinks()}</nav>

        <div className="flex items-center gap-2">
          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    aria-label="Open profile menu"
                    className="flex h-auto items-center gap-2 rounded-full px-2 py-1.5 text-slate-700 hover:bg-emerald-50 hover:text-[#047857]"
                  />
                }
              >
                <Avatar className="h-8 w-8 ring-1 ring-[#047857]/30">
                  <AvatarImage src={user.image || undefined} alt={user.name || "User"} />
                  <AvatarFallback className="bg-[#047857] text-xs font-semibold text-white">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden max-w-32 truncate text-sm font-medium text-[#0F172A] sm:inline">
                  {user.name}
                </span>
                <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 border-slate-200 bg-white text-slate-800"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-medium text-[#0F172A]">
                    {user.name}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-200" />
                  <DropdownMenuItem
                    render={<Link href="/profile" />}
                    className="cursor-pointer focus:bg-emerald-50 focus:text-[#047857]"
                  >
                    <User className="h-4 w-4 text-[#047857]" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-rose-600 focus:bg-rose-50 focus:text-rose-700"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2.5 sm:flex">
              <Link
                href="/login"
                className="inline-flex h-9 items-center justify-center rounded-lg px-3.5 text-sm font-medium text-[#047857] transition-colors hover:bg-emerald-50"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-[#047857] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#065F46]"
              >
                Register
              </Link>
            </div>
          )}

          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="text-slate-700 hover:bg-emerald-50 hover:text-[#047857]"
                  />
                }
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex w-[82vw] max-w-xs flex-col border-slate-200 bg-white p-5 text-slate-800"
              >
                <SheetHeader className="border-b border-slate-200 pb-4 text-left">
                  <SheetTitle className="flex items-center gap-2.5 text-[#0F172A]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#047857] text-white">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="text-lg font-bold tracking-tight">BookNook</span>
                  </SheetTitle>
                </SheetHeader>

                <nav className="mt-5 flex flex-col gap-1.5">{renderLinks(true)}</nav>

                {!isPending && !isLoggedIn ? (
                  <div className="mt-auto flex flex-col gap-2.5 border-t border-slate-200 pt-5">
                    <p className="mb-1 text-xs text-slate-500">
                      Sign in to borrow books or manage your library.
                    </p>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-[#047857] transition-colors hover:bg-emerald-50"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex h-10 items-center justify-center rounded-lg bg-[#047857] px-4 text-sm font-medium text-white transition-colors hover:bg-[#065F46]"
                    >
                      Register
                    </Link>
                  </div>
                ) : !isPending ? (
                  <div className="mt-auto border-t border-slate-200 pt-4">
                    <div className="mb-3 flex items-center gap-3 px-2">
                      <Avatar className="h-9 w-9 ring-1 ring-[#047857]/30">
                        <AvatarImage src={user.image || undefined} alt={user.name || "User"} />
                        <AvatarFallback className="bg-[#047857] text-xs font-semibold text-white">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0F172A]">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <Link
                        href="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#047857]"
                      >
                        <User className="h-4 w-4 text-[#047857]" />
                        My Profile
                      </Link>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          handleLogout();
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                ) : null}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      {logoutError ? (
        <p
          role="alert"
          className="mx-auto max-w-7xl px-4 pb-2 text-right text-xs text-rose-600 sm:px-6 lg:px-8"
        >
          {logoutError}
        </p>
      ) : null}
    </header>
  );
}