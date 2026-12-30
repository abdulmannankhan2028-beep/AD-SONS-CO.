import { createFileRoute } from "@tanstack/react-router";

import Gallery from "@/components/site/Gallery";
import PageShell, { pageHead } from "@/components/site/PageShell";
import Projects from "@/components/site/Projects";

const T = "Projects | AD Sons & Co.";
const D = "Commercial plumbing and building-services projects by AD Sons & Co. across Lahore, including SQ 99 Mall, Zubaida Heights and Pearl One.";

export const Route = createFileRoute("/projects/")({
  head: () => pageHead(T, D),
  component: () => (
    <PageShell eyebrow="Projects" title="Work delivered on real sites." intro="Malls, plazas and towers where our teams delivered plumbing and building-services works.">
      <Projects />
      <Gallery />
    </PageShell>
  ),
});
