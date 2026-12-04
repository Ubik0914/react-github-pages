"use client";

import { useEffect, useRef, useState } from "react";
import "./catalog.css";
import OverlaySection from "./sec1-overlay";
import NavSection from "./sec2-nav";
import LayoutSection from "./sec3-layout";
import DisclosureSection from "./sec4-disclosure";
import InputSection from "./sec5-input";
import FeedbackSection from "./sec6-feedback";
import MotionSection from "./sec7-motion";
import DataSection from "./sec8-data";
import MobileSection from "./sec9-mobile";
import StyleSection from "./sec10-style";

const CATEGORIES = [
  ["overlay", "オーバーレイ"],
  ["navigation", "ナビ"],
  ["layout", "レイアウト"],
  ["disclosure", "開閉"],
  ["input", "入力"],
  ["feedback", "状態"],
  ["motion", "動き"],
  ["data", "データ"],
  ["mobile", "タッチ"],
  ["style", "用語"],
] as const;

/**
 * Move the page — and only the page — to a section or a component.
 *
 * The target's position is worked out and handed to window.scrollTo rather
 * than asking the element to scrollIntoView: that call also scrolls every
 * scrollable thing around the element, and on a phone it could carry the
 * page somewhere other than where the press asked to go.
 */
function jump(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - margin, behavior: "smooth" });
  el.classList.remove("uc-flash");
  void el.offsetWidth;
  el.classList.add("uc-flash");
}

/**
 * Every UI component by name, each one shown working. The words are the
 * vocabulary for asking for an interface — of a designer, or of an AI — and
 * each comes with the thing itself to try, so the name sticks to a feeling
 * in the hand rather than to a definition.
 */
type TocSection = { id: string; label: string; items: { id: string; label: string }[] };

export default function Catalog() {
  const [active, setActive] = useState<string>("overlay");
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [toc, setToc] = useState<TocSection[]>([]);

  // The table of contents is read off the page itself, so it can never
  // disagree with the sections and names that are actually there.
  useEffect(() => {
    setToc(
      CATEGORIES.map(([id]) => {
        const sec = document.getElementById(id);
        return {
          id,
          label: sec?.querySelector(".uc-section-title")?.textContent ?? id,
          items: [...(sec?.querySelectorAll<HTMLElement>(".uc-item") ?? [])].map((it) => ({
            id: it.id,
            label: it.querySelector(".uc-item-name")?.textContent ?? it.id,
          })),
        };
      }),
    );
  }, []);

  // Where the reader is: the last group, and the last component, whose top
  // has passed a line just under the bar along the top. Worked out from the
  // positions themselves on every frame the page moves, so it is always the
  // one actually there — never a guess pieced together from which items
  // happened to cross an edge in the last batch of observer reports.
  useEffect(() => {
    const LINE = 140;
    let raf = 0;
    const read = () => {
      raf = 0;
      let sec = CATEGORIES[0][0] as string;
      for (const [id] of CATEGORIES) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINE) sec = id;
      }
      let item: string | null = null;
      for (const el of document.querySelectorAll<HTMLElement>(`#${sec} .uc-item`)) {
        if (el.getBoundingClientRect().top <= LINE) item = el.id;
      }
      setActive(sec);
      setActiveItem(item ?? document.querySelector<HTMLElement>(`#${sec} .uc-item`)?.id ?? null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Optimistic highlight: a press marks its target at once, before the page
  // has scrolled there, and the groups passed on the way do not light up.
  // The mark is let go a beat after the scroll stops, when what is on screen
  // has caught up with it.
  const [pin, setPin] = useState<{ active: string; item: string | null } | null>(null);
  const pinTimer = useRef<number | null>(null);
  const pinRelease = useRef<(() => void) | null>(null);
  function go(section: string, item: string | null) {
    // A group pressed is marked at its first component, which is where the
    // reader will be once the page arrives — so the bar moves there once.
    const mark = item ?? document.querySelector<HTMLElement>(`#${section} .uc-item`)?.id ?? null;
    if (pinRelease.current) removeEventListener("scroll", pinRelease.current);
    setPin({ active: section, item: mark });
    jump(item ?? section);
    const release = () => {
      if (pinTimer.current) window.clearTimeout(pinTimer.current);
      pinTimer.current = window.setTimeout(() => {
        removeEventListener("scroll", release);
        pinRelease.current = null;
        setPin(null);
      }, 250);
    };
    pinRelease.current = release;
    addEventListener("scroll", release, { passive: true });
    release();
  }
  const shownActive = pin?.active ?? active;

  // Keep the active chip in view in the strip.
  useEffect(() => {
    // Sideways inside the strip only; never the page.
    const chip = document.querySelector<HTMLElement>(`[data-cat="${shownActive}"]`);
    const strip = chip?.parentElement;
    if (!chip || !strip) return;
    strip.scrollTo({ left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [shownActive]);

  return (
    <div className="uc uc-layout">
      <Toc toc={toc} active={active} activeItem={activeItem} pin={pin} onGo={go} />
      <div className="min-w-0">
      <nav className="uc-catnav ws-glass" aria-label="分類">
        {CATEGORIES.map(([id, label], i) => (
          <button key={id} type="button" data-cat={id} data-active={shownActive === id || undefined} onClick={() => go(id, null)}>
            <span className="tabular-nums opacity-50">{String(i + 1).padStart(2, "0")}</span> {label}
          </button>
        ))}
      </nav>

      <OverlaySection />
      <NavSection />
      <LayoutSection />
      <DisclosureSection />
      <InputSection />
      <FeedbackSection />
      <MotionSection />
      <DataSection />
      <MobileSection />
      <StyleSection />
      </div>
    </div>
  );
}

/**
 * Anchor navigation down the left on a wide screen: the ten groups, the one
 * the reader stopped on opened out to its components, and a bar that slides
 * to the component there. A press jumps there.
 */
function Toc({
  toc,
  active: liveActive,
  activeItem: liveItem,
  pin,
  onGo,
}: {
  toc: TocSection[];
  active: string;
  activeItem: string | null;
  pin: { active: string; item: string | null } | null;
  onGo: (section: string, item: string | null) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ top: number; height: number } | null>(null);

  // Follow the reader only once the page has stopped moving. While it
  // scrolls, the groups stay as they are instead of opening and shutting
  // one after another; a beat after it stops, the group under the reader
  // opens and the bar moves to the component there.
  const [settled, setSettled] = useState({ active: liveActive, item: liveItem });
  const live = useRef({ active: liveActive, item: liveItem });
  const timer = useRef<number | null>(null);
  useEffect(() => {
    live.current = { active: liveActive, item: liveItem };
  }, [liveActive, liveItem]);
  useEffect(() => {
    const settle = () => {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setSettled({ ...live.current }), 200);
    };
    settle();
    addEventListener("scroll", settle, { passive: true });
    return () => {
      removeEventListener("scroll", settle);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [liveActive, liveItem]);
  // A press is shown straight away; otherwise, where the reader stopped.
  const active = pin?.active ?? settled.active;
  const activeItem = pin ? pin.item : settled.item;

  // The bar sits on the active component's row (or the group's, before one
  // is reached). The contents scroll only when that row is near their edge.
  useEffect(() => {
    const measure = () => {
      const root = box.current;
      if (!root) return;
      const row =
        (activeItem && root.querySelector<HTMLElement>(`[data-toc-item="${activeItem}"]`)) ||
        root.querySelector<HTMLElement>(`[data-toc-sec="${active}"]`);
      if (!row) return setBar(null);
      const r = row.getBoundingClientRect();
      const b = root.getBoundingClientRect();
      setBar({ top: r.top - b.top + root.scrollTop, height: r.height });
      const cs = root.scrollTop;
      if (r.top < b.top + 40 || r.bottom > b.bottom - 40) root.scrollTo({ top: cs + (r.top - b.top) - b.height / 3, behavior: "smooth" });
    };
    // After the open group has been laid out, once.
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [active, activeItem, toc]);

  return (
    <aside className="uc-toc" aria-label="目次">
      <div ref={box} className="uc-toc-inner">
        {bar && <span className="uc-toc-bar" style={{ transform: `translateY(${bar.top}px)`, height: bar.height }} aria-hidden />}
        {toc.map((sec, i) => {
          const open = sec.id === active;
          return (
            <div key={sec.id}>
              <button type="button" data-toc-sec={sec.id} className="uc-toc-sec" data-active={open || undefined} onClick={() => onGo(sec.id, null)}>
                <span className="uc-toc-no">{String(i + 1).padStart(2, "0")}</span>
                {sec.label}
              </button>
              <div className="uc-toc-fold" data-open={open || undefined}>
                <div className="min-h-0 overflow-hidden">
                  {sec.items.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      data-toc-item={it.id}
                      className="uc-toc-item"
                      data-active={it.id === activeItem || undefined}
                      onClick={() => onGo(sec.id, it.id)}
                    >
                      {it.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
