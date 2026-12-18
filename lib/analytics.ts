/**
 * Conversion tracking.
 *
 * The site's whole purpose is admissions inquiries, and until now nothing was
 * measured — no page views, no form submissions, no phone taps. Every event
 * below routes through `track()` so there is exactly one place to swap or add
 * a vendor.
 *
 * Everything no-ops when NEXT_PUBLIC_GA_ID is unset, so local and preview
 * builds stay clean and the site works identically without consent to load a
 * third-party script.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const CTM_ID = process.env.NEXT_PUBLIC_CTM_ID || "";

/** True when GA4 is configured, so listeners are worth attaching. */
export const analyticsEnabled = Boolean(GA_ID);

type GtagArgs =
  | ["event", string, Record<string, unknown>?]
  | ["config", string, Record<string, unknown>?]
  | ["js", Date];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
}

/** The conversions that matter. Named, not free-form, so reports stay stable. */
export type ConversionEvent =
  | "lead_submit" // admissions form submitted successfully
  | "lead_error" // submission failed — watch this, it means lost leads
  // Clarion captured the lead but /api/lead errored. Not a lost lead, so the
  // submitter still sees the confirmation — but the API needs looking at.
  | "lead_api_failed_clarion_ok"
  | "phone_click" // any tel: link tapped
  | "insurance_start" // opened insurance verification
  | "review_click"; // clicked through to the Google review composer

export function track(
  event: ConversionEvent,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

/**
 * Report a client-side pageview. Called by the route-change listener.
 *
 * App Router transitions are not real navigations, so GA4's automatic
 * pageview does not fire reliably; re-sending config records the new path.
 */
export function pageview(url: string): void {
  if (typeof window === "undefined") return;
  if (GA_ID) window.gtag?.("config", GA_ID, { page_path: url });
}
