import { getTokenFromClient } from "@/lib/get-token-client";

export async function privateApiFetch(path, options = {}) {
  const token = await getTokenFromClient();

  if (!token) throw new Error("Please sign in to continue.");

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const proxyPath = `/api/backend/${path.replace(/^\/+/, "")}`;
  return fetch(proxyPath, {
    ...options,
    headers,
    cache: "no-store",
  });
}

export async function getApiError(response, fallback) {
  const data = await response.json().catch(() => ({}));
  return data.message || data.error || fallback;
}
