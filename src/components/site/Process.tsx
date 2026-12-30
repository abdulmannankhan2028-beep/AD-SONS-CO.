import { ClipboardCheck, FileSpreadsheet, Plug, Wrench } from "lucide-react";
import stepBriefImageAsset from "@/assets/process-drawings.webp";
import stepPlumbingImageAsset from "@/assets/real-commercial-plumbing.webp";
import stepElectricalImageAsset from "@/assets/service-electrical-maintenance.webp";
import stepMechanicalImageAsset from "@/assets/service-hvac-ventilation.webp";
import Reveal from "./Reveal";
import ManagedImage from "./ManagedImage";
const stepBriefImage = stepBriefImageAsset;
const stepPlumbingImage = stepPlumbingImageAsset;
const stepElectricalImage = stepElectricalImageAsset;
const stepMechanicalImage = stepMechanicalImageAsset;

const steps = [
  {
    slotId: "process.brief",
    icon: FileSpreadsheet,
    image: stepBriefImage,
    title: "Share drawings & brief",
    text: "Send plans, BOQ or simply site photos on WhatsApp. We survey the plaza, mall or plant, measure the real scope and issue a written fixed-price quotation.",
  },
  {
    slotId: "process.plumbing",
    icon: Wrench,
    image: stepPlumbingImage,
    title: "Plumbing works",
    text: "Risers, drainage and water supply installed floor by floor alongside your construction programme — first fix, second fix, pressure testing.",
  },
  {
    slotId: "process.electrical",
    icon: Plug,
    image: stepElectricalImage,
    title: "Electrical works",
    text: "Power distribution, wiring and lighting coordinated with the other MEP trades, then tested and certified before handover.",
  },
  {
    slotId: "process.mechanical",
    icon: ClipboardCheck,
    image: stepMechanicalImage,
    title: "Mechanical works",
    text: "HVAC, ventilation and plant-room installation with testing records, as-built details and an ongoing maintenance contract if you want one.",
  },
];

const Process = () => (
  <section
    id="process"
    className="section relative overflow-hidden bg-gradient-dark text-primary-foreground"
  >
    <div className="absolute inset-0 process-glow" />
    <div className="container-px relative mx-auto max-w-7xl">
      <Reveal className="max-w-2xl">
        <span className="eyebrow-dark">How We Deliver Projects</span>
        <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] sm:text-5xl">
          Four steps. <span className="text-gradient-gold">Zero surprises.</span>
        </h2>
        <p className="mt-5 text-primary-foreground/70">
          The same process for plumbing, electrical and mechanical scopes — on a mall podium, an
          office tower or a factory plant room — documented, priced and handed over cleanly.
        </p>
      </Reveal>
      <div className="process-row mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <Reveal
              key={step.title}
              delay={index * 110}
              className="w-full"
            >
              <article
                className={`process-step process-step-${index + 1} group h-full px-4 py-6 text-center transition-all duration-700 hover:-translate-y-1.5`}
              >
                <span aria-hidden className="process-halo absolute -inset-1.5 rounded-full" />
                <div className="process-circle relative mx-auto aspect-square w-full max-w-56 overflow-hidden rounded-full border-2 border-gold/35 shadow-card transition-all duration-700 group-hover:border-gold group-hover:shadow-glow">
                  <ManagedImage
                    slotId={step.slotId}
                    fallback={step.image}
                    alt={step.title}
                    loading="lazy"
                    decoding="async"
                    className="process-img h-full w-full object-cover transition-[opacity] duration-[1.2s]"
                  />
                  <span aria-hidden className="process-sheen absolute inset-0 rounded-full" />
                  <div className="absolute inset-0 rounded-full bg-process-overlay" />
                  <span className="absolute left-1/2 top-4 -translate-x-1/2 font-display text-3xl font-extrabold text-primary-foreground/90">
                    0{index + 1}
                  </span>
                </div>
                <div className="pt-6">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/15 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">
                    {step.text}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Process;
