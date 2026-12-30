import { martPlumbingImage as mallImageAsset } from "@/lib/mart-plumbing-image";
import commercialImageAsset from "../assets/real-commercial-plumbing.webp";
import industrialImageAsset from "../assets/capability-industrial.webp";
import martImageAsset from "../assets/real-mart-conduits.webp";
const mallImage = mallImageAsset;
const commercialImage = commercialImageAsset;
const industrialImage = industrialImageAsset;
const martImage = martImageAsset;

/**
 * COMMERCIAL & INDUSTRIAL CAPABILITIES
 *
 * Each `image` is a swappable slot. To use your own site photograph:
 *   1. Upload the photo (or place it in `src/assets/`).
 *   2. Swap the import above, keeping the variable name.
 * All four images below are PLACEHOLDERS until your own photos are supplied.
 */

export type Capability = {
  id: string;
  title: string;
  tagline: string;
  details: string;
  points: string[];
  image: string;
  isPlaceholder?: boolean;
};

export const capabilities: Capability[] = [
  {
    id: "malls-plazas",
    title: "Shopping Malls & Plazas",
    tagline: "High-rise retail podiums, atriums and multi-tenancy plazas.",
    details: "We coordinate water supply and drainage across multiple floors and retail units, from shared risers and basement infrastructure to food courts and public facilities. Installation is sequenced around other trades to keep each tenancy ready for handover.",
    points: [
      "Vertical risers from basement to roof",
      "Per-tenancy metering & isolation",
      "Food court grease & waste management",
      "Public washroom blocks at scale",
    ],
    image: mallImage,
  },
  {
    id: "commercial-buildings",
    title: "Commercial Buildings & Offices",
    tagline: "Shell-and-core roughing through to tenant fit-out.",
    details: "From incoming water and vertical distribution to washrooms, tanks and pump rooms, our crews deliver the plumbing package through shell-and-core and final fit-out. We coordinate service shafts, test the completed systems and prepare them for occupation.",
    points: [
      "First & second fix on live programmes",
      "Shaft and sleeve coordination",
      "Pump rooms, tanks and boosters",
      "Pressure testing & certification",
    ],
    image: commercialImage,
  },
  {
    id: "industrial",
    title: "Industrial & Factories",
    tagline: "Process water, drainage and plant-room pipework.",
    details: "Industrial work is planned around plant operations, service access and maintenance needs. We install supply and drainage networks, connect equipment and organise work in phases where shutdown windows are limited.",
    points: [
      "Large-diameter mains & manifolds",
      "Effluent and process drainage",
      "Pump, chiller and boiler pipework",
      "Planned shutdown & maintenance work",
    ],
    image: industrialImage,
    isPlaceholder: true,
  },
  {
    id: "marts-retail",
    title: "Marts, Retail & Hospitality",
    tagline: "Supermarkets, chain outlets, restaurants and cafés.",
    details: "Retail and hospitality spaces need dependable services without delaying opening day. We handle wet areas, kitchens and outlet connections, then support ongoing maintenance as spaces go into use.",
    points: [
      "Kitchen and cold-area services",
      "Fast-track outlet handovers",
      "Drainage falls for wet areas",
      "Ongoing maintenance contracts",
    ],
    image: martImage,
  },
];
