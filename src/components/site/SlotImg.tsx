import type { ComponentProps } from "react";

/** Plain bundled <img>; slotId is kept only as a stable label. */
export default function SlotImg({ slotId: _slotId, ...props }: ComponentProps<"img"> & { slotId?: string | undefined; src: string }) {
  return <img {...props} />;
}
