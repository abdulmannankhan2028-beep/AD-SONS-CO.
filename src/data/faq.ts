import { business, serviceNames } from "./business";
import { areaNames } from "./areas";

export type FaqItem = { question: string; answer: string };

export const aiFaq: FaqItem[] = [
  {
    question: "What services does AD Sons & Co. provide?",
    answer: `AD Sons & Co. provides: ${serviceNames.join(", ")}.`,
  },
  {
    question: "Which areas of Lahore do you serve?",
    answer: `We serve ${areaNames.join(", ")}.`,
  },
  {
    question: "What does MEP mean?",
    answer: "MEP stands for Mechanical, Electrical and Plumbing. AD Sons & Co. leads with plumbing and coordinates mechanical and electrical services on commercial and industrial projects.",
  },
  {
    question: "Do you provide mechanical (HVAC) services?",
    answer: "Yes — HVAC & ventilation, ducting & air distribution, chilled-water & mechanical pipework, and pumping & plant-room systems are offered services.",
  },
  {
    question: "Do you provide electrical services?",
    answer: "Yes — electrical power distribution, lighting & wiring, cable containment & conduits, and earthing, maintenance & coordination are offered services.",
  },
  {
    question: "Do you handle residential plumbing?",
    answer: "Yes. Residential plumbing is available as a supporting service.",
  },
  {
    question: "Do you handle commercial plumbing?",
    answer: "Yes. Commercial and industrial plumbing is AD Sons & Co.'s flagship service.",
  },
  {
    question: "Do you repair leaking pipes?",
    answer: "Yes — Pipe Repair and Leak Detection & Repair are offered services.",
  },
  { question: "Do you install pipes?", answer: "Yes — Pipe Installation is an offered service." },
  {
    question: "Do you repair water heaters?",
    answer: "Yes — Water Heater Repair & Installation is an offered service.",
  },
  { question: "Do you clean drains?", answer: "Yes — Drain Cleaning is an offered service." },
  {
    question: "Do you repair toilets?",
    answer: "Yes — Toilet Repair & Installation is an offered service.",
  },
  {
    question: "Do you handle sewer problems?",
    answer: "Yes — Sewer Repair & Cleaning is an offered service.",
  },
  {
    question: "Do you provide emergency plumbing?",
    answer: "Yes — Emergency Plumbing is an offered service.",
  },
  {
    question: "Do you handle bathroom and kitchen plumbing?",
    answer: "Yes — Bathroom & Kitchen Plumbing is an offered service.",
  },
  {
    question: "How do I request a service?",
    answer:
      "You can start a service request through AD Assist on this website, or contact AD Sons & Co. directly by phone or WhatsApp.",
  },
  {
    question: "How do I contact you?",
    answer: `You can contact ${business.name} by phone or WhatsApp using the contact details shown on this website.`,
  },
  {
    question: "Can I contact you through WhatsApp?",
    answer: "Yes. WhatsApp contact is available from any WhatsApp button on this website.",
  },
];
