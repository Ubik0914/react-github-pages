"use client";

import { useEffect, useState } from "react";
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

function jump(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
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
export default function Catalog() {
  const [active, setActive] = useState<string>("overlay");

  // Which category is on screen, for the bar along the top.
  useEffect(() => {
    const els = CATEGORIES.map(([id]) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // Keep the active chip in view in the strip.
  useEffect(() => {
    document.querySelector(`[data-cat="${active}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <div className="uc">
      <nav className="uc-catnav ws-glass" aria-label="分類">
        {CATEGORIES.map(([id, label], i) => (
          <button key={id} type="button" data-cat={id} data-active={active === id || undefined} onClick={() => jump(id)}>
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
  );
}
