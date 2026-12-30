import { honorVideos } from "@/data/partners";
import Reveal from "./Reveal";

const Recognition = () => {
  const backgroundVideo = honorVideos[0];
  const poster = backgroundVideo?.poster ?? "";

  return (
    <section id="recognition" className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-primary py-12 sm:min-h-[32rem] lg:py-16">
      {backgroundVideo ? (
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={poster || undefined}
          className="recognition-video pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
        >
          <source src={backgroundVideo.src} type="video/mp4" />
        </video>
      ) : null}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary/70 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />

      <div className="container-px mx-auto w-full max-w-7xl">
        <Reveal className="mx-auto max-w-lg text-center">
          <span className="eyebrow-dark">Moments of Recognition</span>
          <h2 className="mt-3 font-display text-xl font-extrabold leading-tight text-primary-foreground [text-shadow:0_2px_12px_rgb(0_0_0/0.6)] sm:text-3xl">
            Owners honored by industry partners.
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-gold" aria-hidden="true" />
          <p className="mt-3 text-sm font-light leading-relaxed text-primary-foreground/85 sm:text-base">
            Recognition for our plumbing work at SQ 99 Mall and Apartments.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Recognition;