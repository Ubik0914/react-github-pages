import { flushSync } from "react-dom";

export type Theme = "light" | "dark";
const KEY = "ui-catalog:theme";

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // not remembered; still applied for this visit
  }
}

/**
 * Switch theme, the new one spreading out in a circle from the button that
 * asked for it. Instant where there are no view transitions or the reader
 * asked for less motion.
 */
export function toggleTheme(origin: { x: number; y: number }, onApplied: (t: Theme) => void) {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const run = () => {
    apply(next);
    onApplied(next);
  };
  if (!doc.startViewTransition || reduced) return run();
  const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
  doc
    .startViewTransition(() => flushSync(run))
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${r}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}
