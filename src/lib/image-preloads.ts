// Build-time list of every WebP image shipped in src/assets (all are used by the site).
// Vite resolves these to hashed production URLs, so preload links never break.
const urls = import.meta.glob("/src/assets/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// Logo and hero are already preloaded by React (eager high-priority <img>), so skip them here.
const REACT_PRELOADED = ["ad-sons-logo", "asif-raza-office-hero"];

export const imagePreloadLinks = Array.from(
  new Map(
    Object.entries(urls)
      .filter(([path]) => !REACT_PRELOADED.some((k) => path.includes(k)))
      .map(([path, href]) => [
      href,
      {
        rel: "preload",
        as: "image",
        type: "image/webp",
        href,
        fetchPriority: "low",
      } as const,
    ]),
  ).values(),
);
