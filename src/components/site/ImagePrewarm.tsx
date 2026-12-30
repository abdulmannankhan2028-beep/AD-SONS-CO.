import { useEffect } from "react";

// Bundled site images (URLs only — nothing downloads until warmed).
const bundled = Object.values(
  import.meta.glob("/src/assets/*.{jpg,jpeg,png,webp,avif,jfif}", { eager: true, import: "default", query: "?url" }),
) as string[];

const warmed = new Set<string>();

/** Progressively warm image URLs in the browser cache during idle time. Never used for videos. */
export function prewarmImages(urls: string[]) {
  if (typeof window === "undefined") return;
  const queue = urls.filter((u) => u && !warmed.has(u) && !/\.(mp4|webm|mov)(\?|$)/i.test(u));
  queue.forEach((u) => warmed.add(u));
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 1500 }) : globalThis.setTimeout(cb, 200);
  const next = () => {
    const batch = queue.splice(0, 3);
    if (!batch.length) return;
    let pending = batch.length;
    for (const url of batch) {
      const img = new Image();
      img.decoding = "async";
      img.onload = img.onerror = () => {
        if (--pending === 0) idle(next);
      };
      img.src = url;
    }
  };
  idle(next);
}

export default function ImagePrewarm() {
  useEffect(() => {
    const start = () => prewarmImages(bundled);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return null;
}
