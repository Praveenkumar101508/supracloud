"use client";
import { useEffect } from "react";

/**
 * Replaces any <i data-lucide="..."> nodes with icons after each render.
 * The icon library is bundled (no third-party script host), so it works
 * under the site's Content Security Policy.
 */
export default function LucideInit() {
  useEffect(() => {
    let cancelled = false;
    import("lucide").then(({ createIcons, icons }) => {
      if (!cancelled) createIcons({ icons });
    });
    return () => { cancelled = true; };
  });
  return null;
}
