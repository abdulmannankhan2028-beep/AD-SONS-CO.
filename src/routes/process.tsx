import { createFileRoute } from "@tanstack/react-router";

import PageShell, { pageHead } from "@/components/site/PageShell";
import Process from "@/components/site/Process";
import WhyUs from "@/components/site/WhyUs";

const T = "How We Work | AD Sons & Co.";
const D = "From site survey and drawings to execution and handover — the AD Sons & Co. project process.";

export const Route = createFileRoute("/process")({
  head: () => pageHead(T, D),
  component: () => (
    <PageShell eyebrow="How We Work" title="A clear process, site to handover." intro="Survey, drawings, execution and handover — every stage planned and supervised.">
      <Process />
      <WhyUs />
    </PageShell>
  ),
});
