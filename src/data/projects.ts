import bahriaCommercialAsset from "../assets/project-bahria-commercial.webp";
import sq99FacadeAsset from "../assets/project-sq99-facade.webp";
import sq99NightAsset from "../assets/project-sq99-night.webp";
import sq99StructureAsset from "../assets/project-risers.webp";
import zubaidaHeightsAsset from "../assets/project-zubaida-heights.webp";
import pearlOneCourtyard2Asset from "../assets/project-pumps.webp";
import pearlOneCourtyard1Asset from "../assets/project-pearl-one.webp";
const bahriaCommercial = bahriaCommercialAsset;
const sq99Facade = sq99FacadeAsset;
const sq99Night = sq99NightAsset;
const sq99Structure = sq99StructureAsset;
const zubaidaHeights = zubaidaHeightsAsset;
const pearlOneCourtyard2 = pearlOneCourtyard2Asset;
const pearlOneCourtyard1 = pearlOneCourtyard1Asset;
// Dedicated empty placeholder slots (no real photo supplied yet).
const zubaidaPumpRoomPlaceholder = "";
const zubaidaRisersPlaceholder = "";
const pearlOnePremiumPlaceholder = "";

/**
 * FLAGSHIP COMMERCIAL & INDUSTRIAL PROJECTS
 *
 * ---------------------------------------------------------------------------
 * HOW TO ADD YOUR OWN PHOTOS
 * ---------------------------------------------------------------------------
 * Every `image` and `gallery` entry below is a real, swappable slot.
 *
 * 1. Upload your site photo in chat (or drop it in `src/assets/`).
 * 2. Replace the import at the top of this file with your file, e.g.
 *      import zubaidaHeightsAsset from "../assets/zubaida-heights-real.jpg";
 * 3. Keep the same variable name and nothing else needs to change.
 *
 * Slots marked  // PLACEHOLDER  are stand-in visuals until your real
 * photographs are supplied. Slots marked  // REAL PHOTO  are your own images.
 * ---------------------------------------------------------------------------
 */

export type Project = {
  id: string;
  name: string;
  location: string;
  type: string;
  status: string;
  scope: string[];
  summary: string;
  image: string;
  gallery?: string[];
  stats: { label: string; value: string }[];
  featured?: boolean;
  isPlaceholder?: boolean;
  galleryLabels?: string[];
};

export const projects: Project[] = [
  {
    id: "sq-99-mall",
    name: "SQ 99 Mall",
    location: "Bahria Town, Lahore",
    type: "Shopping Mall & Commercial Plaza",
    status: "Delivered",
    featured: true,
    summary:
      "One of the tallest heritage malls in Bahria Town Lahore. Complete mechanical and plumbing package executed across the retail podium, basement and all upper commercial floors.",
    scope: [
      "Basement to rooftop water supply risers",
      "Storm & sewer drainage network",
      "Underground + overhead tank systems",
      "Booster pumps & pressure balancing",
      "Retail unit connections for every shop",
      "Firefighting pipework coordination",
    ],
    image: sq99Facade,
    gallery: [sq99Facade, sq99Night, sq99Structure],
    stats: [
      { label: "Floors", value: "8+" },
      { label: "Retail units served", value: "120+" },
      { label: "Category", value: "Heritage Mall" },
    ],
  },
  {
    id: "zubaida-heights",
    name: "Zubaida Heights",
    location: "Bahria Town, Lahore",
    type: "High-Rise Commercial Plaza",
    status: "Delivered",
    summary:
      "High-rise commercial plaza with mixed retail and office floors. Full vertical plumbing spine, pump room and drainage stacks delivered on a live construction programme.",
    scope: [
      "High-rise vertical risers",
      "Pump room installation & commissioning",
      "Drainage stacks & vent system",
      "Shop and office unit distribution",
      "Roof tank & manifold assembly",
    ],
    image: zubaidaHeights, // PLACEHOLDER — replace with your Zubaida Heights photo
    // PLACEHOLDER slots — replace each with your own Zubaida Heights photo
    gallery: [zubaidaHeights, zubaidaPumpRoomPlaceholder, zubaidaRisersPlaceholder],
    galleryLabels: ["Front Facade", "Pump Room", "Vertical Risers"],
    isPlaceholder: true,
    stats: [
      { label: "Type", value: "High-Rise" },
      { label: "Floors", value: "12+" },
      { label: "Category", value: "Commercial" },
    ],
  },
  {
    id: "pearl-one",
    name: "Pearl One",
    location: "Bahria Town, Lahore",
    type: "Landmark Mall & Plaza",
    status: "Delivered",
    summary:
      "Landmark mall and plaza project. Large-diameter supply mains, food-court grease management and complete sanitary fit-out for the public and retail areas.",
    scope: [
      "Large-diameter supply mains",
      "Food court grease traps & waste lines",
      "Public washroom blocks",
      "Chiller & HVAC pipework support",
      "Water metering per tenancy",
    ],
    image: pearlOneCourtyard1,
    gallery: [pearlOneCourtyard1, pearlOneCourtyard2, pearlOnePremiumPlaceholder],
    stats: [
      { label: "Type", value: "Mall" },
      { label: "Tenancies", value: "90+" },
      { label: "Category", value: "Landmark" },
    ],
  },
  {
    id: "bahria-commercial-area",
    name: "Bahria Commercial Area Blocks",
    location: "Bahria Town, Lahore",
    type: "Commercial Shell & Core",
    status: "In Progress",
    summary:
      "Ongoing shell-and-core commercial blocks across Bahria Town's commercial areas — services roughed in floor by floor alongside the structural programme.",
    scope: [
      "First-fix roughing at slab stage",
      "Sleeve & shaft coordination",
      "Testing and pressure certification",
      "Phased handover per block",
    ],
    image: bahriaCommercial,
    stats: [
      { label: "Blocks", value: "Multiple" },
      { label: "Stage", value: "First Fix" },
      { label: "Category", value: "Shell & Core" },
    ],
  },
];
