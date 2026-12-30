import type { ComponentProps } from "react";

import bathroomAfterAsset from "@/assets/results-bathroom-after.webp";
import bathroomBeforeAsset from "@/assets/results-bathroom-before.webp";
import kitchenAfterAsset from "@/assets/results-kitchen-after.webp";
import kitchenBeforeAsset from "@/assets/results-kitchen-before.webp";
import whyUsAsset from "@/assets/why-us-team.webp";
import processDrawingsAsset from "@/assets/process-drawings.webp";
import processPlumbingAsset from "@/assets/real-commercial-plumbing.webp";
import processElectricalAsset from "@/assets/service-electrical-maintenance.webp";
import processMechanicalAsset from "@/assets/service-hvac-ventilation.webp";
import heroAsset from "@/assets/asif-raza-office-hero.webp";
import commercialPlumbingAsset from "@/assets/real-commercial-plumbing.webp";
import plazaSlabReference from "@/assets/plaza-slab-reference.jpg";
import { martPlumbingImage as martPlumbingAsset } from "@/lib/mart-plumbing-image";
import shieldOfHonourAsset from "@/assets/shield-of-honour.webp";
import { partners } from "@/data/partners";
import { capabilities } from "@/data/capabilities";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export type SiteImageSlot = {
  id: string;
  label: string;
  group: string;
  fallback: string;
  alt: string;
};

const serviceSlots: SiteImageSlot[] = services.map((service) => ({
  id: `service.${service.id}`,
  label: service.name,
  group: "Services",
  fallback: service.image,
  alt: `${service.name} by AD Sons & Co.`,
}));

const projectSlots: SiteImageSlot[] = projects.flatMap((project) => {
  const gallery = project.gallery ?? [project.image];
  return gallery.map((image, index) => ({
    id: `project.${project.id}.${index}`,
    label: `${project.name} — photo ${index + 1}`,
    group: "Projects",
    fallback: image,
    alt: `${project.name} photo ${index + 1}`,
  }));
});

const capabilitySlots: SiteImageSlot[] = capabilities.map((capability) => ({
  id: `capability.${capability.id}`,
  label: capability.title,
  group: "Capabilities",
  fallback: capability.image,
  alt: capability.title,
}));

export const siteImageSlots: SiteImageSlot[] = [
  ...serviceSlots,
  ...projectSlots,
  ...capabilitySlots,
  { id: "hero.main", label: "Hero background", group: "Hero", fallback: heroAsset, alt: "Asif Raza of AD Sons & Co. at the company office" },
  { id: "about.founder", label: "Founder photo", group: "About", fallback: heroAsset, alt: "Founder of AD Sons & Co." },
  ...partners.map((p) => ({ id: p.slotId, label: `${p.name} logo`, group: "Partners", fallback: p.logo, alt: `${p.name} logo` })),
  { id: "recognition.poster", label: "Recognition video cover (Shield of Honour)", group: "Recognition", fallback: shieldOfHonourAsset, alt: "Shield of Honour" },
  { id: "realwork.commercial-plumbing", label: "Commercial plumbing lines", group: "Real Work", fallback: commercialPlumbingAsset, alt: "Commercial plumbing lines" },
  { id: "realwork.copper-fitting", label: "Plaza slab plumbing installation", group: "Real Work", fallback: plazaSlabReference, alt: "Plaza slab plumbing installation — AI-generated illustrative example, not an AD Sons project" },
  { id: "realwork.mart-plumbing", label: "Mart plumbing install", group: "Real Work", fallback: martPlumbingAsset, alt: "Copper water pipes — illustrative example, not an AD Sons Mart job" },
  { id: "process.brief", label: "Share drawings & brief", group: "Process", fallback: processDrawingsAsset, alt: "Share drawings and brief" },
  { id: "process.plumbing", label: "Plumbing works", group: "Process", fallback: processPlumbingAsset, alt: "Commercial plumbing works by AD Sons & Co." },
  { id: "process.electrical", label: "Electrical works", group: "Process", fallback: processElectricalAsset, alt: "Electrical works by AD Sons & Co." },
  { id: "process.mechanical", label: "Mechanical works", group: "Process", fallback: processMechanicalAsset, alt: "Mechanical works by AD Sons & Co." },
  { id: "why-us.background", label: "Why Choose Us background", group: "Why Us", fallback: whyUsAsset, alt: "Building with its plumbing system illuminated" },
  { id: "results.kitchen.before", label: "Kitchen restoration — before", group: "Before & After", fallback: kitchenBeforeAsset, alt: "Kitchen Sink Restoration before" },
  { id: "results.kitchen.after", label: "Kitchen restoration — after", group: "Before & After", fallback: kitchenAfterAsset, alt: "Kitchen Sink Restoration after" },
  { id: "results.bathroom.before", label: "Bathroom renovation — before", group: "Before & After", fallback: bathroomBeforeAsset, alt: "Full Bathroom Renovation before" },
  { id: "results.bathroom.after", label: "Bathroom renovation — after", group: "Before & After", fallback: bathroomAfterAsset, alt: "Full Bathroom Renovation after" },
];

export const siteImageSlotMap = new Map(siteImageSlots.map((slot) => [slot.id, slot]));

export type ManagedImageProps = Omit<ComponentProps<"img">, "src"> & {
  slotId: string;
  fallback?: string;
};