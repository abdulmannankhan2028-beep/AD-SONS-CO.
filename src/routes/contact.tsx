import { createFileRoute } from "@tanstack/react-router";

import Areas from "@/components/site/Areas";
import Contact from "@/components/site/Contact";
import FAQ from "@/components/site/FAQ";
import PageShell, { pageHead } from "@/components/site/PageShell";

const T = "Contact | AD Sons & Co.";
const D = "Request a quote or site visit from AD Sons & Co. — plumbing-led MEP contractors serving Lahore.";

export const Route = createFileRoute("/contact")({
  head: () => pageHead(T, D),
  component: () => (
    <PageShell eyebrow="Contact" title="Request a quote or site visit." intro="Tell us about your project and we will get back to you quickly.">
      <Contact />
      <Areas />
      <FAQ />
    </PageShell>
  ),
});
