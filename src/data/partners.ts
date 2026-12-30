import adanConstructionAsset from "@/assets/partner-adan-construction.webp";
import absDevelopersAsset from "@/assets/partner-abs-developers.webp";
import aliSaqlainAsset from "@/assets/partner-ali-saqlain.webp";
import honorVideoAsset from "@/assets/honor-ceremony.mp4";
import shieldOfHonourAsset from "@/assets/shield-of-honour.webp";

export type Partner = {
  name: string;
  initials: string;
  description: string;
  logo: string;
  slotId: string;
};

export const partners: Partner[] = [
  {
    name: "Ali Saqlain",
    initials: "AS",
    description: "Real estate development partner",
    logo: aliSaqlainAsset,
    slotId: "partner.ali-saqlain",
  },
  {
    name: "ABS Developers",
    initials: "ABS",
    description: "Property development partner",
    logo: absDevelopersAsset,
    slotId: "partner.abs-developers",
  },
  {
    name: "Adan Constructions",
    initials: "AC",
    description: "Construction and development partner",
    logo: adanConstructionAsset,
    slotId: "partner.adan-construction",
  },
];

export type HonorMedia = {
  id: string;
  kind: "photo" | "video";
  title: string;
  src: string;
  poster?: string;
};

export const honorPhotos: HonorMedia[] = [
  {
    id: "shield-of-honour",
    kind: "photo",
    title: "Shield of Honour presented to Asif of AD Sons & Co. by SQ Group",
    src: shieldOfHonourAsset,
  },
];

export const honorVideos: HonorMedia[] = [
  {
    id: "honor-ceremony",
    kind: "video",
    title: "Recognition ceremony and presentation",
    src: honorVideoAsset,
    poster: shieldOfHonourAsset,
  },
];