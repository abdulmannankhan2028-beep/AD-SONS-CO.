import SlotImg from "@/components/site/SlotImg";
import PlaceholderImage from "@/components/site/PlaceholderImage";
import { illustrativePhotos } from "@/data/illustrative-photos";
import commercialPipeworkAsset from "@/assets/real-commercial-pipework.mp4";
import plazaRisersAsset from "@/assets/real-plaza-risers.mp4";
import plazaSlabWorkAsset from "@/assets/real-plaza-slab-work.mp4";
import commercialPlumbingAsset from "@/assets/real-commercial-plumbing.webp";
import plazaSlabReference from "@/assets/plaza-slab-reference.jpg";
import { martPlumbingImage as martPlumbingAsset } from "@/lib/mart-plumbing-image";
import Reveal from "./Reveal";

type MediaItem = {
  src: string;
  title: string;
  slotId?: string | undefined;
  isIllustrative?: boolean;
  photoCredit?: string;
  photoSource?: string;
};

type PortfolioProps = {
  eyebrow?: string;
  heading?: string;
  videos?: MediaItem[];
  images?: MediaItem[];
};

const plazaVideos: MediaItem[] = [
  { src: plazaSlabWorkAsset, title: "Plaza slab plumbing" },
  { src: commercialPipeworkAsset, title: "Commercial pipe installation" },
  { src: plazaRisersAsset, title: "Plaza vertical risers" },
];

const plazaImages: MediaItem[] = [
  { slotId: "realwork.commercial-plumbing", src: commercialPlumbingAsset, title: "Commercial plumbing lines" },
  { slotId: "realwork.copper-fitting", src: plazaSlabReference, title: "Plaza slab plumbing installation", isIllustrative: true, photoCredit: "AI-generated illustrative example — not an AD Sons project" },
  { slotId: "realwork.mart-plumbing", src: martPlumbingAsset, title: "Mart plumbing install", isIllustrative: true, photoCredit: "Santeri Viinamäki — CC BY-SA 4.0", photoSource: "https://commons.wikimedia.org/wiki/File:Copper_water_pipes.jpg" },
];

// Home & shop repair work — add more videos/images here as they become available.
export const homeShopVideos: MediaItem[] = [];

// Genuine openly licensed reference photos. These are examples, not AD Sons job photos.
export const homeShopImages: MediaItem[] = [
  {
    src: illustrativePhotos.homeSinkRepair.url,
    title: "Home leak repair",
    isIllustrative: true,
    photoCredit: illustrativePhotos.homeSinkRepair.credit,
    photoSource: illustrativePhotos.homeSinkRepair.source,
  },
  {
    src: illustrativePhotos.toiletRepair.url,
    title: "Shop washroom repair",
    isIllustrative: true,
    photoCredit: illustrativePhotos.toiletRepair.credit,
    photoSource: illustrativePhotos.toiletRepair.source,
  },
  {
    src: illustrativePhotos.kitchenTrap.url,
    title: "Kitchen sink & drain fix",
    isIllustrative: true,
    photoCredit: illustrativePhotos.kitchenTrap.credit,
    photoSource: illustrativePhotos.kitchenTrap.source,
  },
];

const RealWorkPortfolio = ({
  eyebrow = "Real Work Portfolio",
  heading = "Commercial and plaza work on site.",
  videos = plazaVideos,
  images = plazaImages,
}: PortfolioProps) => (
  <Reveal className="mt-16 border-t border-border pt-14">
    <div className="mx-auto max-w-3xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {heading}
      </h3>
    </div>

    {videos.length > 0 && (
      <div className="media-swipe-row mx-auto mt-10 max-w-4xl md:grid md:grid-cols-3 md:gap-5">
        {videos.map((video, i) => (
          <figure
            key={video.src}
            className="media-swipe-item group relative min-w-0 overflow-hidden rounded-3xl bg-gradient-to-b from-accent/60 via-border to-primary p-px shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
          >
            <div className="relative aspect-[9/14] w-full min-w-0 overflow-hidden rounded-[calc(1.5rem-1px)] bg-primary">
              <video
                className="absolute inset-0 block h-full w-full max-w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={video.src} type="video/mp4" />
              </video>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-primary-foreground/25 bg-primary/60 px-3 py-1 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
              <figcaption className="pointer-events-none absolute inset-x-0 top-0 flex justify-end p-4">
                <span className="rounded-full bg-accent px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                  On site
                </span>
              </figcaption>
            </div>
            <p className="bg-primary px-5 py-4 font-display text-sm font-semibold tracking-wide text-primary-foreground">
              {video.title}
            </p>
          </figure>
        ))}
      </div>
    )}

    {images.length > 0 && (
      <div className="mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {images.map((img) => (
          <figure
            key={img.title}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-card"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              {img.src ? (
                img.isIllustrative && img.slotId !== "realwork.copper-fitting" ? (
                  <PlaceholderImage
                    src={img.src}
                    alt={`${img.title} — illustrative example, not an AD Sons job`}
                    title={img.photoCredit}
                    loading="lazy"
                    width={1024}
                    height={768}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SlotImg
                    slotId={img.slotId}
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted text-sm font-semibold text-muted-foreground">
                  {img.title} — photo coming soon
                </div>
              )}
            </div>
            <figcaption className="px-5 py-4">
              <p className="text-sm font-semibold text-ink">{img.title}</p>
              {img.isIllustrative && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Illustrative example
                  <span className="sr-only">
                    — not an AD Sons project. Source: {img.photoCredit}, {img.photoSource}
                  </span>
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    )}
  </Reveal>
);

export default RealWorkPortfolio;
