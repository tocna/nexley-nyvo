import { useEffect, useState } from "react";

/**
 * The layout (sidebar 288px + content max-width 1400px, generous padding,
 * fixed px type scale throughout) was built and tuned at this viewport
 * width. On a smaller laptop the same layout runs off-screen or crams;
 * on a bigger one it floats with too much empty margin — in both cases
 * people end up manually zooming the browser to compensate.
 *
 * This hook returns a scale factor so the whole desktop shell can grow
 * or shrink together, keeping every proportion — text, spacing, cards,
 * icons — identical to the design, just resized to fit the actual
 * screen. Mobile is untouched: it already has real responsive layouts
 * below MOBILE_BREAKPOINT, so we return 1 there.
 *
 * IMPORTANT: this scale is applied in App.tsx via CSS `transform: scale()`,
 * NOT the `zoom` property. `zoom` is non-standard and historically
 * unsupported in Firefox, and behaves inconsistently across OS display
 * scaling settings — which is why the layout could look "broken" on
 * some other laptops/browsers instead of just smaller. `transform` is
 * universally supported and always predictable.
 */

const DESIGN_WIDTH = 1512; // ~ common 15" laptop viewport this was designed against
const MIN_SCALE = 0.55; // wide floor — covers small/older laptop screens (e.g. 1280x800, 1024px windows) without cutting off content
const MAX_SCALE = 1.18; // ceiling so it doesn't blow up on ultra-wide/4K monitors
const MOBILE_BREAKPOINT = 768; // matches Tailwind's `md` — below this, scale is a no-op
const BASE_FACTOR = 0.9; // bakes in the compact "90%" look as the default proportion

export function useViewportScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w < MOBILE_BREAKPOINT) {
        setScale(1);
        return;
      }
      const raw = (w / DESIGN_WIDTH) * BASE_FACTOR;
      setScale(Math.min(MAX_SCALE, Math.max(MIN_SCALE, raw)));
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return scale;
}