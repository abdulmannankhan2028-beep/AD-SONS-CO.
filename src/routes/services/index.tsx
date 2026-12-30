import { createFileRoute } from "@tanstack/react-router";

import Emergency from "@/components/site/Emergency";
import PageShell, { pageHead } from "@/components/site/PageShell";
import ServiceFinder from "@/components/site/ServiceFinder";
import Services from "@/components/site/Services";

const T = "MEP Services — Plumbing, Electrical & Mechanical | AD Sons & Co.";
const D = "Plumbing-led MEP services in Lahore: commercial plumbing, risers, pump rooms and drainage, plus electrical (power, lighting, containment) and mechanical (HVAC, ducting).";

export const Route = createFileRoute("/services/")({
  head: () => pageHead(T, D),
  component: () => (
    <PageShell eyebrow="Services" title="Plumbing-led MEP services." intro="Plumbing first, with electrical and mechanical services for commercial and industrial projects — with residential plumbing still available.">
      <Services />
      <ServiceFinder />
      <Emergency />
    </PageShell>
  ),
});
