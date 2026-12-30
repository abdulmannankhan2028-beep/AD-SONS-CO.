export const AD_ASSIST_OPEN_EVENT = "ad-assist:open";

/** Opens the AD Assist panel from anywhere on the page, optionally pre-filling a message. */
export function openADAssist(message?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(AD_ASSIST_OPEN_EVENT, { detail: { message } }));
}
