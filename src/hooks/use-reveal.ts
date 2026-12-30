import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal. Content is visible in SSR HTML; hiding only applies
 * once `html.reveal-ready` is set after hydration, and elements already in the
 * viewport at that point are shown immediately (no flash).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      setVisible(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    // Arm hiding only after this element has been measured and observed.
    // In-viewport elements never enter the hidden state during hydration.
    setPending(true);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible, pending: pending && !visible };
}
