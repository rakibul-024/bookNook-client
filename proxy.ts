import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./auth";

export async function proxy(request: NextRequest) {
  // Get the current user session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  // Check if the user is authenticated
  if (!session?.user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set(
      "callbackUrl",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );
    return NextResponse.redirect(loginUrl);
  };
  // Allow authenticated users to continue
  return NextResponse.next();
};

export const config = {
  matcher: [
    "/add-book",
    "/my-books",
    "/my-borrows",
    "/books/:path+",
    "/profile",
  ],
};
