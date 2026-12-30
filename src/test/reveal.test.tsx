import { render, cleanup } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import Reveal from "@/components/site/Reveal";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Visible-first reveal", () => {
  it("keeps SSR markup visible", () => {
    expect(renderToString(<Reveal>Content</Reveal>)).not.toContain("is-pending");
  });
  it("never arms hiding for content in the viewport", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top: 10, bottom: 100 } as DOMRect);
    const { container } = render(<Reveal>Content</Reveal>);
    expect(container.firstChild).toHaveClass("is-visible");
    expect(container.firstChild).not.toHaveClass("is-pending");
  });
  it("arms offscreen content only after attaching an observer", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top: 2000, bottom: 2100 } as DOMRect);
    const observe = vi.fn();
    vi.stubGlobal("IntersectionObserver", class { observe = observe; disconnect = vi.fn(); });
    const { container } = render(<Reveal>Content</Reveal>);
    expect(observe).toHaveBeenCalled();
    expect(container.firstChild).toHaveClass("is-pending");
  });
});