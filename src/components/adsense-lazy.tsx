import { useEffect } from "react";

const SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5861544609590289";

/**
 * Loads AdSense after first interaction or browser idle, instead of in
 * <head> on every page (Phase 2 performance quick win). Ad units, when
 * present, still initialise via the same adsbygoogle queue.
 */
export function AdSenseLazy() {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      cleanup();
      if (document.querySelector(`script[src^="https://pagead2.googlesyndication.com"]`)) return;
      const script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, load));
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      window.clearTimeout(timer);
    };
    events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
    let idleId: number | undefined;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(load, { timeout: 4000 });
    }
    const timer = window.setTimeout(load, 6000);
    return cleanup;
  }, []);
  return null;
}
