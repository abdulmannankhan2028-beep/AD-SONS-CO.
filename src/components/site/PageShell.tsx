import type { ReactNode } from "react";

import ADAssist from "@/components/site/ADAssist";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";

type Props = { eyebrow: string; title: string; intro: string; children: ReactNode };

/** Shared layout for dedicated pages: header, dark banner, content, footer, assistant. */
export default function PageShell({ eyebrow, title, intro, children }: Props) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-primary pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
          <div className="container-px relative mx-auto max-w-7xl">
            <span className="eyebrow-dark">{eyebrow}</span>
            <h1 className="mt-7 max-w-4xl font-display text-4xl font-extrabold leading-[1.04] text-primary-foreground sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-primary-foreground/75">
              {intro}
            </p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
      <ADAssist />
    </div>
  );
}

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
