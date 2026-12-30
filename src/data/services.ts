import mixerTapAsset from "../assets/service-mixer-tap.webp";
import drainAsset from "../assets/service-drain-cleaning.webp";
import pipeAsset from "../assets/service-pipe-fixing.webp";
import sewerAsset from "../assets/real-sewer-work.webp";
import geyserAsset from "../assets/service-geyser-installation.webp";
import bathroomAsset from "../assets/service-bathroom-fittings.webp";
import toiletAsset from "../assets/service-toilet-repair.webp";
import leakAsset from "../assets/service-leak-detection.webp";
import commercialPlumbingAsset from "../assets/real-commercial-plumbing.webp";
import risersAsset from "../assets/project-risers.webp";
import pumpsAsset from "../assets/project-pumps.webp";
import powerDistributionAsset from "../assets/service-power-distribution.webp";
import lightingWiringAsset from "../assets/service-lighting-wiring.webp";
import cableContainmentAsset from "../assets/service-cable-containment.webp";
import electricalMaintenanceAsset from "../assets/service-electrical-maintenance.webp";
import hvacVentilationAsset from "../assets/service-hvac-ventilation.webp";
import ductingAsset from "../assets/service-ducting.webp";
import mechanicalPipeworkAsset from "../assets/service-mechanical-pipework.webp";
import plantRoomAsset from "../assets/service-plant-room.webp";
import { illustrativePhotos } from "./illustrative-photos";

export type Discipline = "Plumbing" | "Mechanical" | "Electrical";

/** MEP disciplines, always listed Plumbing first. */
export const disciplines: Discipline[] = ["Plumbing", "Electrical", "Mechanical"];

export type Service = {
  id: string;
  name: string;
  unit: string;
  description: string;
  /** Empty string = no real photo yet; UI shows a labelled placeholder. */
  image: string;
  /** True when the photo is a licensed reference image, not AD Sons project photography. */
  imageIsIllustrative?: boolean;
  imageCredit?: string;
  imageSource?: string;
  rating?: number;
  category: string;
  discipline: Discipline;
};

export const services: Service[] = [
  // ---------- PLUMBING (flagship) ----------
  {
    id: "commercial-plumbing",
    name: "Commercial & Industrial Plumbing Systems",
    unit: "Per Project",
    description:
      "Complete plumbing packages for plazas, malls, offices, marts and industrial facilities — planned, installed, tested and handed over.",
    image: commercialPlumbingAsset,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "plumbing-risers",
    name: "Water Supply, Risers & Manifolds",
    unit: "Per Project",
    description:
      "Water supply and distribution, vertical risers, manifolds and pipework for multi-storey commercial buildings.",
    image: risersAsset,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "pump-rooms",
    name: "Pump Rooms, Tanks & Booster Systems",
    unit: "Per Project",
    description:
      "Pump room, water tank and booster system installation for steady water pressure across every floor.",
    image: pumpsAsset,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "sewer-repair",
    name: "Drainage & Sewerage Systems",
    unit: "Per Job",
    description:
      "Drainage stacks, sewer lines and sewerage systems — new installation, inspection and repair.",
    image: sewerAsset,
    rating: 4.9,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "bathroom-fittings",
    name: "Sanitary Systems & Washroom Fit-Outs",
    unit: "Per Washroom",
    description:
      "Sanitary installations and washroom fit-outs for commercial floors, plus complete bathroom fittings for homes.",
    image: bathroomAsset,
    rating: 4.9,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "pipe-fixing",
    name: "Pipework Installation & Replacement",
    unit: "Per Visit",
    description:
      "Installation, repair and replacement of PVC, PPR and metal pipework with quality materials.",
    image: pipeAsset,
    rating: 4.6,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "leak-detection",
    name: "Plumbing Testing, Leak Detection & Maintenance",
    unit: "Per Visit",
    description:
      "Pressure testing, hidden-leak detection and planned plumbing maintenance for buildings and homes.",
    image: leakAsset,
    rating: 4.8,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "drain-cleaning",
    name: "Drain Cleaning",
    unit: "Per Drain",
    description: "Drain snake and jetting service to clear blocked drains in shops, offices and homes.",
    image: drainAsset,
    rating: 4.8,
    category: "Plumbing",
    discipline: "Plumbing",
  },
  {
    id: "geyser-installation",
    name: "Geyser & Water Heater Installation",
    unit: "Per Geyser",
    description: "Gas/electric geyser installation with proper ventilation and connections.",
    image: geyserAsset,
    rating: 4.8,
    category: "Plumbing · Residential",
    discipline: "Plumbing",
  },
  {
    id: "mixer-tap",
    name: "Mixer Tap Installation",
    unit: "Per Tap",
    description: "Installation of bathroom and kitchen mixer taps with leak-proof fittings.",
    image: mixerTapAsset,
    rating: 4.7,
    category: "Plumbing · Residential",
    discipline: "Plumbing",
  },
  {
    id: "toilet-repair",
    name: "Toilet & Flush Repair",
    unit: "Per Toilet",
    description: "Flush tank, seat and internal mechanism repair to stop running water and leaks.",
    image: toiletAsset,
    rating: 4.7,
    category: "Plumbing · Residential",
    discipline: "Plumbing",
  },
  // ---------- ELECTRICAL ----------
  {
    id: "power-distribution",
    name: "Electrical Power Distribution",
    unit: "Per Project",
    description:
      "Power distribution and electrical infrastructure for commercial and industrial buildings.",
    image: powerDistributionAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.powerDistribution.credit,
    imageSource: illustrativePhotos.powerDistribution.source,
    category: "Electrical",
    discipline: "Electrical",
  },
  {
    id: "lighting-wiring",
    name: "Lighting & Wiring Systems",
    unit: "Per Project",
    description: "Lighting layouts and wiring installation for retail, office and common areas.",
    image: lightingWiringAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.lightingWiring.credit,
    imageSource: illustrativePhotos.lightingWiring.source,
    category: "Electrical",
    discipline: "Electrical",
  },
  {
    id: "cable-containment",
    name: "Cable Containment & Conduits",
    unit: "Per Project",
    description: "Cable trays, trunking and electrical conduits coordinated with plumbing and mechanical routes.",
    image: cableContainmentAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.cableContainment.credit,
    imageSource: illustrativePhotos.cableContainment.source,
    category: "Electrical",
    discipline: "Electrical",
  },
  {
    id: "electrical-maintenance",
    name: "Earthing, Maintenance & Coordination",
    unit: "Per Visit",
    description:
      "Earthing installation coordination, electrical maintenance and system coordination across MEP trades.",
    image: electricalMaintenanceAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.electricalMaintenance.credit,
    imageSource: illustrativePhotos.electricalMaintenance.source,
    category: "Electrical",
    discipline: "Electrical",
  },
  // ---------- MECHANICAL ----------
  {
    id: "hvac-ventilation",
    name: "HVAC & Ventilation Systems",
    unit: "Per Project",
    description:
      "Heating, ventilation and air-conditioning installation coordinated with the building's other services.",
    image: hvacVentilationAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.hvacVentilation.credit,
    imageSource: illustrativePhotos.hvacVentilation.source,
    category: "Mechanical",
    discipline: "Mechanical",
  },
  {
    id: "ducting",
    name: "Ducting & Air Distribution",
    unit: "Per Project",
    description: "Supply, return and exhaust ducting for commercial floors, basements and plant areas.",
    image: ductingAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.ducting.credit,
    imageSource: illustrativePhotos.ducting.source,
    category: "Mechanical",
    discipline: "Mechanical",
  },
  {
    id: "mechanical-pipework",
    name: "Chilled-Water & Mechanical Pipework",
    unit: "Per Project",
    description: "Chilled-water and mechanical service pipework, routed and coordinated with other trades.",
    image: mechanicalPipeworkAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.mechanicalPipework.credit,
    imageSource: illustrativePhotos.mechanicalPipework.source,
    category: "Mechanical",
    discipline: "Mechanical",
  },
  {
    id: "plant-rooms",
    name: "Pumping & Plant-Room Systems",
    unit: "Per Project",
    description:
      "Mechanical plant-room layouts, pump sets and equipment installation, plus ongoing maintenance.",
    image: plantRoomAsset,
    imageIsIllustrative: true,
    imageCredit: illustrativePhotos.plantRoom.credit,
    imageSource: illustrativePhotos.plantRoom.source,
    category: "Mechanical",
    discipline: "Mechanical",
  },
];
