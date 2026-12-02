import { getTokenFromClient } from "@/lib/get-token-client";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function privateApiFetch(path, options = {}) {
  const token = await getTokenFromClient();

  if (!token) throw new Error("Please sign in to continue.");

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(new URL(path.replace(/^\//, ""), `${apiUrl}/`), {
    ...options,
    headers,
    cache: "no-store",
  });
}

export async function getApiError(response, fallback) {
  const data = await response.json().catch(() => ({}));
  return data.message || data.error || fallback;
}
