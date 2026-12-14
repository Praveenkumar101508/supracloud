import posthog from "posthog-js";

let initialised = false;

export const CONSENT_KEY = "sc_cookie_consent";

export function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "true";
  } catch {
    return false;
  }
}

// Analytics only start after the visitor accepts in the cookie banner.
export function initPostHog() {
  if (initialised || typeof window === "undefined" || !hasAnalyticsConsent()) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
    capture_pageview: false,   // manual pageviews via PostHogProvider
    persistence: "localStorage+cookie",
    autocapture: false,        // manual events only — reduces noise
  });
  initialised = true;
}

export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined" || !initialised) return;
  try {
    posthog.capture(event, properties);
  } catch {
    // PostHog not initialised yet — silently skip
  }
}

export { posthog };
