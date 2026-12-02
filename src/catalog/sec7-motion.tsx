"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Lines, Pic, Section, useDrag, useSeen } from "./kit";

function Micro() {
  const [liked, setLiked] = useState(false);
  const [on, setOn] = useState(false);
  const [checked, setChecked] = useState(false);
  const [burst, setBurst] = useState(0);
  return (
    <div className="uc-center gap-8">
      <button
        type="button"
        className="uc-heart"
        data-on={liked || undefined}
        aria-label="いいね"
        onClick={() => {
          setLiked((l) => !l);
          if (!liked) setBurst((b) => b + 1);
        }}
      >
        ♥
        {liked && (
          <span key={burst} className="uc-burst" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} style={{ "--a": `${i * 45}deg` } as CSSProperties} />
            ))}
          </span>
        )}
      </button>
      <button type="button" role="switch" aria-checked={on} className="uc-switch" onClick={() => setOn((o) => !o)}>
        <span />
      </button>
      <button type="button" role="checkbox" aria-checked={checked} className="uc-cbox" onClick={() => setChecked((c) => !c)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 5 5 9-10" />
        </svg>
      </button>
    </div>
  );
}

function Parallax() {
  const [y, setY] = useState(0);
  return (
    <div className="uc-scroll relative h-full" onScroll={(e) => setY(e.currentTarget.scrollTop)}>
      <div className="relative h-[520px] overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(#fbc2eb, #a6c1ee)", translate: `0 ${y * 0.85}px` }} />
        <div className="uc-mountain" style={{ translate: `0 ${y * 0.55}px`, background: "#7c8fc4", bottom: 260 }} />
        <div className="uc-mountain uc-mountain-2" style={{ translate: `0 ${y * 0.3}px`, background: "#4a5a8c", bottom: 230 }} />
        <p className="absolute inset-x-0 top-24 text-center text-lg font-bold text-white" style={{ translate: `0 ${y * 0.7}px` }}>
          下へスクロール
        </p>
        <div className="absolute inset-x-0 bottom-0 h-[240px] bg-[var(--zen-card-tint)] p-4">
          <Lines n={4} />
        </div>
      </div>
    </div>
  );
}

function Spring() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useDrag({
    onStart: () => setDragging(true),
    onMove: (x, y) => setPos({ x, y }),
    onEnd: () => {
      setDragging(false);
      setPos({ x: 0, y: 0 });
    },
  });
  return (
    <div className="uc-center">
      <div
        className="uc-ball"
        {...drag}
        style={{
          translate: `${pos.x}px ${pos.y}px`,
          transition: dragging ? "none" : "translate 700ms cubic-bezier(0.34, 1.8, 0.5, 1)",
          scale: dragging ? "1.1" : "1",
        }}
      />
      <Hint>引っぱって離す。行き過ぎてから戻るのがばねの動き</Hint>
    </div>
  );
}

const EASES = [
  ["linear", "linear", "一定の速さ"],
  ["ease-in", "cubic-bezier(0.5, 0, 0.9, 0.4)", "だんだん速く"],
  ["ease-out", "cubic-bezier(0.16, 1, 0.3, 1)", "だんだん遅く"],
  ["ease-in-out", "cubic-bezier(0.65, 0, 0.35, 1)", "ゆっくり始めてゆっくり止まる"],
  ["spring", "cubic-bezier(0.34, 1.7, 0.6, 1)", "行き過ぎて戻る"],
] as const;

function Easing() {
  const [go, setGo] = useState(false);
  return (
    <div className="flex h-full flex-col gap-2 p-4">
      {EASES.map(([name, curve, ja]) => (
        <div key={name} className="flex items-center gap-3">
          <span className="w-24 shrink-0 font-mono text-[11px]">{name}</span>
          <div className="relative h-6 flex-1 rounded-full bg-[var(--zen-code-bg)]">
            <span className="uc-ease-dot" style={{ left: go ? "calc(100% - 24px)" : "0", transition: `left 1200ms ${curve}` }} />
          </div>
          <span className="hidden w-40 text-[11px] text-[var(--zen-muted)] sm:block">{ja}</span>
        </div>
      ))}
      <Btn className="mt-1 self-start" tone="accent" onClick={() => setGo((g) => !g)}>
        動かす
      </Btn>
    </div>
  );
}

function SharedElement() {
  const [open, setOpen] = useState<number | null>(null);
  const [rect, setRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const hues = [20, 160, 260];
  function show(i: number, el: HTMLElement) {
    const b = box.current!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setRect({ x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height });
    setOpen(i);
    setExpanded(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setExpanded(true)));
  }
  function hide() {
    setExpanded(false);
    window.setTimeout(() => setOpen(null), 450);
  }
  return (
    <div ref={box} className="relative h-full p-3">
      <div className="grid grid-cols-3 gap-2">
        {hues.map((h, i) => (
          <button key={h} type="button" onClick={(e) => show(i, e.currentTarget)} style={{ opacity: open === i ? 0 : 1 }}>
            <Pic hue={h} className="aspect-[4/5] rounded-xl" />
          </button>
        ))}
      </div>
      <Hint>写真が詳しい画面の見出しへそのまま移る</Hint>
      {open !== null && rect && (
        <div className="absolute inset-0 z-10" onClick={hide}>
          <div
            className="absolute bg-[var(--zen-card-tint)]"
            style={{ inset: 0, opacity: expanded ? 1 : 0, transition: "opacity 400ms" }}
          />
          <Pic
            hue={hues[open]}
            className="absolute"
            style={{
              left: expanded ? 0 : rect.x,
              top: expanded ? 0 : rect.y,
              width: expanded ? "100%" : rect.w,
              height: expanded ? 110 : rect.h,
              borderRadius: expanded ? 0 : 12,
              transition: "all 450ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          <div className="absolute inset-x-0 top-[118px] p-3" style={{ opacity: expanded ? 1 : 0, transition: "opacity 300ms 200ms" }}>
            <p className="font-semibold">作品 {open + 1}</p>
            <Lines n={2} />
          </div>
        </div>
      )}
    </div>
  );
}

function Crossfade() {
  const [b, setB] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4">
      <div className="relative h-28 w-48">
        <Pic hue={30} className="absolute inset-0 grid place-items-center rounded-2xl font-bold text-white transition-opacity duration-700" style={{ opacity: b ? 0 : 1 }}>
          朝
        </Pic>
        <Pic hue={240} className="absolute inset-0 grid place-items-center rounded-2xl font-bold text-white transition-opacity duration-700" style={{ opacity: b ? 1 : 0 }}>
          夜
        </Pic>
      </div>
      <Btn onClick={() => setB((x) => !x)}>切り替える</Btn>
    </div>
  );
}

function Morphing() {
  const shapes = ["50%", "16px", "30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 8px 8px"];
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  return (
    <div className="uc-center gap-10">
      <button
        type="button"
        aria-label="形を変える"
        onClick={() => setI((x) => (x + 1) % shapes.length)}
        className="size-24 transition-all duration-700"
        style={{
          borderRadius: shapes[i],
          rotate: `${i * 45}deg`,
          background: `linear-gradient(135deg, hsl(${330 + i * 30} 80% 65%), hsl(${20 + i * 30} 80% 55%))`,
          transitionTimingFunction: "cubic-bezier(0.34, 1.4, 0.64, 1)",
        }}
      />
      <button type="button" className="uc-playbtn" data-play={play || undefined} onClick={() => setPlay((p) => !p)} aria-label={play ? "停止" : "再生"}>
        <i />
        <i />
      </button>
      <Hint>形が切り替わらず、つながって変わる</Hint>
    </div>
  );
}

function Stagger() {
  const [k, setK] = useState(0);
  return (
    <div className="p-4">
      <div key={k}>
        {["受信箱", "下書き", "送信済み", "迷惑メール", "ゴミ箱"].map((x, i) => (
          <div key={x} className="uc-stagger uc-list-row" style={{ "--i": i } as CSSProperties}>
            {x}
          </div>
        ))}
      </div>
      <Btn className="mt-2" onClick={() => setK((x) => x + 1)}>もう一度</Btn>
    </div>
  );
}

function Reveal() {
  const [k, setK] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
      <div key={k} className="flex flex-col items-center gap-3">
        <h4 className="uc-reveal-text text-2xl font-extrabold tracking-tight">Hello, world.</h4>
        <Pic hue={300} className="uc-reveal-circle h-16 w-40 rounded-xl" />
      </div>
      <Btn onClick={() => setK((x) => x + 1)}>もう一度</Btn>
    </div>
  );
}

function ScrollItem({ i }: { i: number }) {
  const { ref, seen } = useSeen<HTMLDivElement>("-20px");
  return (
    <div ref={ref} className="uc-scrollin mb-3 flex items-center gap-3" data-in={seen || undefined}>
      <Pic hue={i * 40} className="size-12 shrink-0 rounded-xl" />
      <Lines n={2} widths={[90, 60]} />
    </div>
  );
}

function ScrollTriggered() {
  return (
    <div className="uc-scroll h-full p-4">
      <p className="mb-24 text-center text-xs text-[var(--zen-muted)]">↓ 中をスクロール</p>
      {Array.from({ length: 8 }, (_, i) => (
        <ScrollItem key={i} i={i} />
      ))}
    </div>
  );
}

function PageTransition() {
  const pages = ["一覧", "詳細", "購入"];
  const [p, setP] = useState(0);
  const [dir, setDir] = useState(1);
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div key={p} className={`flex-1 p-4 ${dir > 0 ? "uc-from-right" : "uc-from-left"}`}>
        <p className="mb-2 font-semibold">{pages[p]}</p>
        <Pic hue={p * 100 + 20} className="mb-2 h-14 rounded-xl" />
        <Lines n={2} />
      </div>
      <div className="flex justify-between border-t border-[var(--zen-border)] p-2">
        <Btn disabled={p === 0} onClick={() => (setDir(-1), setP(p - 1))}>‹ 戻る</Btn>
        <Btn tone="accent" disabled={p === pages.length - 1} onClick={() => (setDir(1), setP(p + 1))}>
          進む ›
        </Btn>
      </div>
    </div>
  );
}

export default function MotionSection() {
  return (
    <Section id="motion" no={7} title="Motion" ja="視覚的な演出・動き">
      <Item en="Microinteractions" ja="マイクロインタラクション" desc="押す・切り替えるといった小さな操作に返す、ごく短い反応。押した手応えを生む。" h={160}>
        <Micro />
      </Item>
      <Item en="Parallax Scrolling" ja="パララックススクロール" desc="スクロールの時、手前と奥の層を違う速さで動かして奥行きを出す演出。" h={220}>
        <Parallax />
      </Item>
      <Item en="Spring Animation" ja="スプリングアニメーション" desc="ばねのように少し行き過ぎてから落ち着く動き。指で動かした物の戻りが自然に見える。" h={200}>
        <Spring />
      </Item>
      <Item en="Easing" ja="イージング" desc="動きの速さの変わり方。同じ距離と時間でも、曲線しだいで印象が大きく変わる。" h={240}>
        <Easing />
      </Item>
      <Item en="Shared Element Transition" ja="共有要素トランジション" desc="前の画面の要素が、次の画面の同じ要素へそのまま移る遷移。どこから来たかが分かる。" h={240}>
        <SharedElement />
      </Item>
      <Item en="Crossfade" ja="クロスフェード" desc="古いものが消えるのと同時に、新しいものが現れる切り替え。" h={200}>
        <Crossfade />
      </Item>
      <Item en="Morphing" ja="モーフィング" desc="ある形から別の形へ、途切れずに形を変える動き。再生と停止の印などに使う。" h={180}>
        <Morphing />
      </Item>
      <Item en="Stagger Animation" ja="スタガーアニメーション" desc="並んだ要素を少しずつ時間をずらして動かす演出。目が上から順に追える。" h={260}>
        <Stagger />
      </Item>
      <Item en="Reveal Animation" ja="リビールアニメーション" desc="隠れていたものを、幕を引くように見せていく演出。" h={200}>
        <Reveal />
      </Item>
      <Item en="Scroll-Triggered Animation" ja="スクロール連動アニメーション" desc="要素が画面に入った時に動き出す演出。読み進めるのに合わせて現れる。" h={220}>
        <ScrollTriggered />
      </Item>
      <Item en="Page Transition" ja="ページトランジション" desc="画面を移る時の動き。進む時は右から、戻る時は左から来ると、前後の関係が分かる。" h={220}>
        <PageTransition />
      </Item>
    </Section>
  );
}
