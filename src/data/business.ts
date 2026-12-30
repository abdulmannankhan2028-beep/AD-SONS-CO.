/**
 * Single source of truth for AD Sons & Co. business information.
 * The AI assistant may ONLY state facts contained in this file.
 * Never add prices, guarantees, certifications, ratings or availability
 * claims here unless the business has explicitly supplied them.
 */

export const business = {
  name: "AD Sons & Co.",
  type: "Plumbing-led MEP (mechanical, electrical & plumbing) solutions",
  owner: "Asif Raza",
  city: "Lahore, Pakistan",
  description:
    "AD Sons & Co. provides plumbing-led MEP solutions in Lahore — plumbing as the flagship service, coordinated with electrical and mechanical services — for commercial plazas, shopping malls, office buildings, marts and industrial facilities. Residential plumbing remains available as a supporting service.",
  customerTypes: ["Residential", "Commercial", "Industrial"],
  values: ["Honest Work", "Professional Service", "Reliable Solutions"],
  projects: ["SQ99 Plaza", "Pearl 1"],
} as const;

export type BusinessService = {
  id: string;
  name: string;
  keywords: string[];
};

export const adServices: BusinessService[] = [
  // Plumbing (flagship) — always listed first
  {
    id: "commercial-plumbing",
    name: "Commercial & Industrial Plumbing Systems",
    keywords: ["commercial", "industrial", "plaza", "mall", "office", "mart", "factory"],
  },
  {
    id: "risers",
    name: "Water Supply, Risers & Manifolds",
    keywords: ["riser", "manifold", "water supply", "distribution"],
  },
  {
    id: "pump-room",
    name: "Pump Rooms, Tanks & Booster Systems",
    keywords: ["pump room", "booster", "pressure"],
  },
  {
    id: "washroom-fitout",
    name: "Sanitary Systems & Washroom Fit-Outs",
    keywords: ["washroom", "sanitary", "fit-out"],
  },
  { id: "faucet", name: "Faucet Installation & Repair", keywords: ["tap", "faucet", "mixer"] },
  { id: "leak", name: "Leak Detection & Repair", keywords: ["leak", "dripping", "seepage"] },
  { id: "pipe-repair", name: "Pipe Repair", keywords: ["pipe", "burst", "crack"] },
  {
    id: "pipe-install",
    name: "Pipe Installation",
    keywords: ["new pipe", "piping", "installation"],
  },
  { id: "shower", name: "Shower Repair & Installation", keywords: ["shower"] },
  { id: "toilet", name: "Toilet Repair & Installation", keywords: ["toilet", "flush", "commode"] },
  {
    id: "water-heater",
    name: "Water Heater Repair & Installation",
    keywords: ["geyser", "water heater", "hot water"],
  },
  {
    id: "water-tank",
    name: "Water Tank Services",
    keywords: ["tank", "overhead tank", "underground tank"],
  },
  { id: "garbage-disposal", name: "Garbage Disposal Services", keywords: ["garbage disposal"] },
  { id: "sump-pump", name: "Sump Pump Services", keywords: ["sump", "pump"] },
  { id: "drain", name: "Drain Cleaning", keywords: ["drain", "blocked", "clog", "choke"] },
  { id: "sewer", name: "Sewer Repair & Cleaning", keywords: ["sewer", "sewerage", "manhole"] },
  { id: "pool", name: "Pool Plumbing", keywords: ["pool", "swimming pool"] },
  { id: "emergency", name: "Emergency Plumbing", keywords: ["emergency", "urgent", "flooding"] },
  {
    id: "bath-kitchen",
    name: "Bathroom & Kitchen Plumbing",
    keywords: ["bathroom", "kitchen", "sink", "basin"],
  },
  { id: "gas", name: "Gas Line Services", keywords: ["gas", "gas line", "gas pipe"] },
  // Electrical
  { id: "power", name: "Electrical Power Distribution", keywords: ["electrical", "power", "distribution board", "db"] },
  { id: "lighting", name: "Lighting & Wiring Systems", keywords: ["lighting", "wiring", "lights"] },
  { id: "containment", name: "Cable Containment & Conduits", keywords: ["cable tray", "conduit", "trunking"] },
  { id: "earthing", name: "Earthing, Electrical Maintenance & Coordination", keywords: ["earthing", "grounding", "electrical maintenance"] },
  // Mechanical
  { id: "hvac", name: "HVAC & Ventilation Systems", keywords: ["hvac", "ac", "air conditioning", "ventilation"] },
  { id: "ducting", name: "Ducting & Air Distribution", keywords: ["duct", "ducting", "exhaust"] },
  { id: "mech-pipework", name: "Chilled-Water & Mechanical Pipework", keywords: ["chilled water", "chiller"] },
  { id: "plant-room", name: "Pumping & Plant-Room Systems", keywords: ["plant room", "mechanical equipment"] },
];

export const serviceNames = adServices.map((s) => s.name);
