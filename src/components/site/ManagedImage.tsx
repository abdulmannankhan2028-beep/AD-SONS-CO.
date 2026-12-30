import PlaceholderImage from "./PlaceholderImage";
import type { ManagedImageProps } from "@/lib/site-images";
import { siteImageSlotMap } from "@/lib/site-images";
import { cn } from "@/lib/utils";

/** Renders the bundled local image for a slot — no network lookups.
 *  When no real photo exists yet, shows a clearly labelled placeholder. */
export default function ManagedImage({ slotId, fallback, alt, ...props }: ManagedImageProps) {
  const slot = siteImageSlotMap.get(slotId);
  const src = fallback ?? slot?.fallback ?? "";
  const label = alt ?? slot?.alt ?? "";
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${label} — photo placeholder`}
        className={cn(props.className, "flex flex-col items-center justify-center gap-2 bg-primary p-4 text-center grid-lines")}
      >
        <span className="h-px w-10 bg-gold" />
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold">Photo placeholder</span>
        <span className="text-xs text-primary-foreground/70">{label}</span>
      </div>
    );
  }
  return <PlaceholderImage {...props} src={src} alt={label} />;
}
