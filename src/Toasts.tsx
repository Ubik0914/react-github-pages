import { useEffect, useRef, useState } from "react";
import { useApp, type Toast } from "./store";

/** Short notices along the top. Flick one sideways or up to put it away. */
export default function Toasts() {
  const toasts = useApp((s) => s.toasts);
  const dismiss = useApp((s) => s.dismissToast);
  return (
    <div className="ws-toasts" aria-live="polite">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDone={() => dismiss(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDone }: { toast: Toast; onDone: () => void }) {
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [leaving, setLeaving] = useState<"up" | "left" | "right" | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const held = drag !== null;

  useEffect(() => {
    if (held || leaving) return;
    const t = window.setTimeout(() => setLeaving("up"), 2600);
    return () => window.clearTimeout(t);
  }, [held, leaving]);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(onDone, 280);
    return () => window.clearTimeout(t);
  }, [leaving, onDone]);

  const transform = leaving
    ? leaving === "up"
      ? "translateY(-150%) scale(0.9)"
      : `translateX(${leaving === "right" ? 130 : -130}%)`
    : drag
      ? `translate(${drag.x}px, ${Math.min(0, drag.y)}px) rotate(${drag.x / 40}deg)`
      : undefined;

  return (
    <div
      className="ws-toast ws-glass"
      style={{ transform, opacity: leaving ? 0 : undefined, transition: drag ? "none" : undefined }}
      onPointerDown={(e) => {
        start.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
        setDrag({ x: 0, y: 0 });
      }}
      onPointerMove={(e) => {
        if (!start.current) return;
        setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
      }}
      onPointerUp={() => {
        const d = drag;
        start.current = null;
        setDrag(null);
        if (!d) return;
        if (Math.abs(d.x) > 70) setLeaving(d.x > 0 ? "right" : "left");
        else if (d.y < -24) setLeaving("up");
      }}
      onPointerCancel={() => {
        start.current = null;
        setDrag(null);
      }}
    >
      <span className="ws-toast-icon">✓</span>
      <span className="truncate">{toast.text}</span>
    </div>
  );
}
