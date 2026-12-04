"use client";

import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useApp } from "../store";

/** The anchor for a component's name. */
export function slug(en: string): string {
  return en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** True once the element has come near the screen, and stays true. */
export function useSeen<T extends HTMLElement>(margin = "240px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setSeen(true);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return { ref, seen };
}

/** A category: its heading, then its components. */
export function Section({
  id,
  no,
  title,
  ja,
  children,
}: {
  id: string;
  no: number;
  title: string;
  ja: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="uc-section">
      <header className="uc-section-head">
        <span className="uc-section-no">{String(no).padStart(2, "0")}</span>
        <h2 className="uc-section-title">{ja}</h2>
      </header>
      <div className="uc-items">{children}</div>
    </section>
  );
}

/**
 * One component: its name, what it is in a sentence or two, and the thing
 * itself, working. The demo is only built once it scrolls near the screen,
 * so a page of a hundred of them opens as fast as a page of one.
 */
export function Item({
  en,
  ja,
  desc,
  h = 220,
  children,
}: {
  en: string;
  ja: string;
  desc: ReactNode;
  h?: number;
  children: ReactNode;
}) {
  // Built well before it reaches the screen, so a jump never lands on an
  // empty frame still filling in.
  const { ref, seen } = useSeen<HTMLElement>("1200px");
  return (
    <article ref={ref} id={slug(en)} className="uc-item" data-seen={seen || undefined}>
      <div className="uc-item-head">
        <h3 className="uc-item-name">{ja}</h3>
        <CopyName en={en} />
        <p className="uc-item-desc">{desc}</p>
      </div>
      <div className="uc-stage" style={{ height: h }}>
        {seen ? children : null}
      </div>
    </article>
  );
}

/**
 * The English name under the Japanese title. It is the word to hand to a
 * designer or an AI, so pressing it copies it.
 */
function CopyName({ en }: { en: string }) {
  const toast = useApp((s) => s.toast);
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="uc-item-en"
      data-done={done || undefined}
      aria-label={`${en} をコピー`}
      onClick={() => {
        navigator.clipboard?.writeText(en).then(
          () => {
            toast(`「${en}」をコピーしました`);
            setDone(true);
            window.setTimeout(() => setDone(false), 1400);
          },
          () => toast("コピーできませんでした"),
        );
      }}
    >
      <span>{en}</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {done ? <path d="m5 12 5 5 9-10" /> : <path d="M8 8h11v11H8zM5 16V5h11" />}
      </svg>
    </button>
  );
}

export function Btn({
  className = "",
  tone = "plain",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "plain" | "accent" | "ghost" | "danger" }) {
  return <button type="button" className={`uc-btn ${className}`} data-tone={tone} {...rest} />;
}

/** A hint line under a demo: what to try. */
export function Hint({ children }: { children: ReactNode }) {
  return <p className="uc-hint">{children}</p>;
}

/** A soft coloured block standing in for an image. */
export function Pic({
  hue = 350,
  className = "",
  style,
  children,
}: {
  hue?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={`uc-pic ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 80% 68%), hsl(${(hue + 40) % 360} 75% 52%))`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Text placeholder lines. */
export function Lines({ n = 3, widths = [100, 86, 64] }: { n?: number; widths?: number[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="uc-line" style={{ width: `${widths[i % widths.length]}%` }} />
      ))}
    </div>
  );
}

type DragHandlers = {
  onStart?: (e: ReactPointerEvent<HTMLElement>) => boolean | void;
  onMove: (dx: number, dy: number, e: ReactPointerEvent<HTMLElement>) => void;
  onEnd?: (dx: number, dy: number, vx: number, vy: number) => void;
};

/**
 * Pointer drag on one element, mouse and touch alike: the start point, how
 * far it has gone, and how fast it was going when let go.
 */
export function useDrag(h: DragHandlers) {
  const s = useRef<{ x: number; y: number; lx: number; ly: number; t: number; vx: number; vy: number } | null>(
    null,
  );
  const hr = useRef(h);
  useEffect(() => {
    hr.current = h;
  });
  return {
    onPointerDown(e: ReactPointerEvent<HTMLElement>) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (hr.current.onStart?.(e) === false) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      s.current = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: e.timeStamp, vx: 0, vy: 0 };
    },
    onPointerMove(e: ReactPointerEvent<HTMLElement>) {
      const d = s.current;
      if (!d) return;
      const dt = Math.max(1, e.timeStamp - d.t);
      d.vx = 0.7 * ((e.clientX - d.lx) / dt) + 0.3 * d.vx;
      d.vy = 0.7 * ((e.clientY - d.ly) / dt) + 0.3 * d.vy;
      d.lx = e.clientX;
      d.ly = e.clientY;
      d.t = e.timeStamp;
      hr.current.onMove(e.clientX - d.x, e.clientY - d.y, e);
    },
    onPointerUp(e: ReactPointerEvent<HTMLElement>) {
      const d = s.current;
      if (!d) return;
      s.current = null;
      hr.current.onEnd?.(e.clientX - d.x, e.clientY - d.y, d.vx, d.vy);
    },
    onPointerCancel() {
      const d = s.current;
      if (!d) return;
      s.current = null;
      hr.current.onEnd?.(d.lx - d.x, d.ly - d.y, 0, 0);
    },
  };
}

/** Close something when a click lands outside it. */
export function useOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  const cr = useRef(close);
  useEffect(() => {
    cr.current = close;
  });
  useEffect(() => {
    if (!open) return;
    function onDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) cr.current();
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  return ref;
}

export function vibrate(ms = 10) {
  if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(ms);
}
