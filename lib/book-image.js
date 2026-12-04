export const DEFAULT_BOOK_IMAGE =
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600";

export function getBookImageUrl(book) {
  const imageUrl =
    book?.imageUrl ||
    book?.image ||
    book?.coverUrl ||
    book?.coverImage ||
    book?.thumbnail;

  if (typeof imageUrl !== "string") return DEFAULT_BOOK_IMAGE;

  const trimmedUrl = imageUrl.trim();
  if (!trimmedUrl) return DEFAULT_BOOK_IMAGE;

  try {
    const url = new URL(trimmedUrl);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    // Relative/local cover paths are also valid image sources.
    if (trimmedUrl.startsWith("/")) return trimmedUrl;
  }

  return DEFAULT_BOOK_IMAGE;
}
