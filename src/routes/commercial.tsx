import { createFileRoute } from "@tanstack/react-router";

import Capabilities from "@/components/site/Capabilities";
import Counters from "@/components/site/Counters";
import PageShell, { pageHead } from "@/components/site/PageShell";
import TrustBadges from "@/components/site/TrustBadges";

const T = "What We Build | AD Sons & Co.";
const D = "Plumbing-led MEP solutions — plumbing, electrical and mechanical — for shopping malls, plazas, marts and industrial facilities in Lahore.";

export const Route = createFileRoute("/commercial")({
  head: () => pageHead(T, D),
  component: () => (
    <PageShell eyebrow="What We Build" title="Plumbing-led MEP for commercial and industrial buildings." intro="Plumbing first, coordinated with electrical and mechanical services — for malls, plazas, marts and industrial facilities.">
      <Capabilities />
      <TrustBadges />
      <Counters />
    </PageShell>
  ),
});
