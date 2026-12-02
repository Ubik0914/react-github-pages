"use client";

import { useRef, useState, type ReactNode } from "react";
import { Btn, Hint, Item, Lines, Pic, Section, useDrag, vibrate } from "./kit";

/** A small phone, for the demos that are about the edges of the screen. */
function Phone({ children, notch = true }: { children: ReactNode; notch?: boolean }) {
  return (
    <div className="uc-phone">
      {notch && <span className="uc-phone-notch" />}
      <div className="uc-phone-screen">{children}</div>
      <span className="uc-phone-home" />
    </div>
  );
}

const CARDS = [
  ["Kyoto", 20],
  ["Osaka", 200],
  ["Kobe", 300],
  ["Nara", 120],
] as const;

function SwipeGesture() {
  const [i, setI] = useState(0);
  const [dx, setDx] = useState(0);
  const [fly, setFly] = useState<number>(0);
  const drag = useDrag({
    onMove: (x) => setDx(x),
    onEnd: (x, _, vx) => {
      if (Math.abs(x) > 90 || Math.abs(vx) > 0.6) {
        const dir = Math.sign(x || vx);
        setFly(dir);
        vibrate();
        window.setTimeout(() => {
          setI((n) => (n + 1) % CARDS.length);
          setFly(0);
          setDx(0);
        }, 260);
      } else setDx(0);
    },
  });
  const cur = CARDS[i];
  const next = CARDS[(i + 1) % CARDS.length];
  const x = fly ? fly * 400 : dx;
  return (
    <div className="relative grid h-full place-items-center">
      <Pic hue={next[1]} className="absolute h-40 w-32 scale-95 rounded-2xl opacity-60" />
      <div
        {...drag}
        className="uc-swipecard touch-none"
        style={{ translate: `${x}px 0`, rotate: `${x / 18}deg`, transition: dx && !fly ? "none" : undefined }}
      >
        <Pic hue={cur[1]} className="grid size-full place-items-end rounded-2xl p-3 font-bold text-white">
          {cur[0]}
        </Pic>
        <span className="uc-swipe-label left-2 text-emerald-400" style={{ opacity: Math.max(0, x / 90) }}>
          LIKE
        </span>
        <span className="uc-swipe-label right-2 text-rose-400" style={{ opacity: Math.max(0, -x / 90) }}>
          NOPE
        </span>
      </div>
      <Hint>カードを左右へ払う</Hint>
    </div>
  );
}

function SwipeActionRow({ label }: { label: string }) {
  const [x, setX] = useState(0);
  const [base, setBase] = useState(0);
  const [gone, setGone] = useState(false);
  const drag = useDrag({
    onMove: (dx) => setX(Math.max(-150, Math.min(80, base + dx))),
    onEnd: (dx, _, vx) => {
      const v = base + dx;
      if (v < -130) {
        setGone(true);
        vibrate(20);
        return;
      }
      const n = vx < -0.4 || v < -50 ? -110 : vx > 0.4 || v > 40 ? 70 : 0;
      setX(n);
      setBase(n);
    },
  });
  return (
    <div className="uc-fold" data-open={!gone || undefined}>
      <div className="min-h-0 overflow-hidden">
        <div className="relative mb-1 overflow-hidden rounded-xl">
          <div className="absolute inset-y-0 left-0 flex w-20 items-center justify-center bg-sky-500 text-xs text-white">既読</div>
          <div className="absolute inset-y-0 right-0 flex">
            <span className="flex w-14 items-center justify-center bg-amber-500 text-xs text-white">保留</span>
            <span className="flex w-14 items-center justify-center bg-rose-500 text-xs text-white" style={{ width: x < -110 ? -x - 56 : 56 }}>
              削除
            </span>
          </div>
          <div {...drag} className="uc-surface relative flex touch-pan-y items-center gap-3 rounded-xl p-3 text-sm" style={{ translate: `${x}px 0`, transition: "translate 300ms cubic-bezier(0.16,1,0.3,1)" }}>
            <Pic hue={label.length * 40} className="size-8 shrink-0 rounded-full" />
            {label}
          </div>
        </div>
      </div>
    </div>
  );
}

function SwipeActions() {
  return (
    <div className="p-3">
      {["田中さん：明日の件", "経理：請求書", "ニュースレター"].map((l) => (
        <SwipeActionRow key={l} label={l} />
      ))}
      <Hint>行を左右へ引く。左へ大きく引ききると、そのまま削除</Hint>
    </div>
  );
}

function PullToRefresh() {
  const [pull, setPull] = useState(0);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState(["最初の投稿", "二つ目の投稿", "三つ目の投稿"]);
  const box = useRef<HTMLDivElement>(null);
  const drag = useDrag({
    onStart: () => (box.current?.scrollTop ?? 0) <= 0 && !loading,
    onMove: (_, dy) => setPull(Math.max(0, Math.min(110, dy * 0.5))),
    onEnd: () => {
      if (pull >= 60) {
        setLoading(true);
        setPull(56);
        vibrate();
        window.setTimeout(() => {
          setItems((x) => [`新しい投稿 ${x.length - 2}`, ...x]);
          setLoading(false);
          setPull(0);
        }, 1100);
      } else setPull(0);
    },
  });
  return (
    <Phone>
      <div ref={box} {...drag} className="relative h-full touch-none overflow-hidden">
        <div className="absolute inset-x-0 top-0 flex justify-center" style={{ height: pull, transition: loading || pull === 0 ? "height 300ms" : "none" }}>
          <span className={loading ? "uc-spinner mt-3" : "mt-3 text-lg text-[var(--zen-muted)]"} style={{ rotate: loading ? undefined : `${pull * 3}deg`, opacity: Math.min(1, pull / 40) }}>
            {loading ? null : "↻"}
          </span>
        </div>
        <div className="p-3" style={{ translate: `0 ${pull}px`, transition: loading || pull === 0 ? "translate 300ms" : "none" }}>
          {items.map((it, i) => (
            <div key={it} className={`mb-2 rounded-lg bg-[var(--zen-code-bg)] p-2 text-xs ${i === 0 ? "uc-pop" : ""}`}>
              {it}
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

function LongPress() {
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef(0);
  function start() {
    setDone(false);
    const t0 = performance.now();
    const tick = (t: number) => {
      const v = Math.min(1, (t - t0) / 800);
      setP(v);
      if (v < 1) raf.current = requestAnimationFrame(tick);
      else {
        setDone(true);
        vibrate(30);
      }
    };
    raf.current = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(raf.current);
    if (!done) setP(0);
  }
  const c = 2 * Math.PI * 34;
  return (
    <div className="uc-center flex-col gap-3">
      <button
        type="button"
        className="uc-longbtn"
        data-done={done || undefined}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onContextMenu={(e) => e.preventDefault()}
        onClick={() => done && (setDone(false), setP(0))}
      >
        <svg width="76" height="76" viewBox="0 0 76 76" className="absolute -rotate-90">
          <circle cx="38" cy="38" r="34" stroke="var(--zen-accent)" strokeWidth="4" fill="none" strokeDasharray={c} strokeDashoffset={c * (1 - p)} strokeLinecap="round" />
        </svg>
        {done ? "✓" : "押し続ける"}
      </button>
      <Hint>{done ? "長押しで決まった。押すと戻る" : "ふつうに押すのと区別し、誤って消すなどを防ぐ"}</Hint>
    </div>
  );
}

function Haptic() {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; k: string }[]>([]);
  const seq = useRef(0);
  const can = typeof navigator !== "undefined" && "vibrate" in navigator;
  const kinds: [string, number | number[]][] = [
    ["軽い", 8],
    ["中くらい", 20],
    ["重い", 45],
    ["成功", [12, 60, 12]],
    ["警告", [30, 50, 30, 50, 30]],
  ];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4">
      <div className="flex flex-wrap justify-center gap-2">
        {kinds.map(([k, pat]) => (
          <button
            key={k}
            type="button"
            className="uc-btn relative overflow-hidden"
            data-tone="plain"
            onPointerDown={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const id = ++seq.current;
              setRipples((x) => [...x, { id, x: e.clientX - r.left, y: e.clientY - r.top, k }]);
              window.setTimeout(() => setRipples((x) => x.filter((q) => q.id !== id)), 600);
              if (can) navigator.vibrate(pat);
            }}
          >
            {k}
            {ripples
              .filter((q) => q.k === k)
              .map((q) => (
                <span key={q.id} className="uc-ripple" style={{ left: q.x, top: q.y }} />
              ))}
          </button>
        ))}
      </div>
      <Hint>{can ? "震える端末なら、強さの違いが指に伝わる" : "この端末は震えないので、波紋だけ出る（iPhone の Safari も震えない）"}</Hint>
    </div>
  );
}

function EdgeSwipe() {
  const [screen, setScreen] = useState(1);
  const [dx, setDx] = useState(0);
  const drag = useDrag({
    onStart: (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      return screen === 1 && e.clientX - r.left < 28;
    },
    onMove: (x) => setDx(Math.max(0, x)),
    onEnd: (x, _, vx) => {
      if (x > 80 || vx > 0.5) {
        setScreen(0);
        vibrate();
      }
      setDx(0);
    },
  });
  return (
    <Phone>
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0 p-3" style={{ translate: screen === 1 ? `${-30 + (dx / 2.4) }%` : "0", filter: screen === 1 ? "brightness(0.7)" : undefined, transition: dx ? "none" : "translate 400ms cubic-bezier(0.16,1,0.3,1)" }}>
          <p className="mb-2 text-xs font-semibold">受信箱</p>
          {["山田", "佐藤", "鈴木"].map((n) => (
            <button key={n} type="button" className="mb-1 block w-full rounded-lg bg-[var(--zen-code-bg)] p-2 text-left text-xs" onClick={() => setScreen(1)}>
              {n}さん
            </button>
          ))}
        </div>
        <div
          {...drag}
          className="absolute inset-0 touch-pan-y bg-[var(--zen-card-tint)] p-3 shadow-[-20px_0_40px_-20px_rgb(0_0_0/0.5)]"
          style={{ translate: screen === 1 ? `${dx}px 0` : "100% 0", transition: dx ? "none" : "translate 400ms cubic-bezier(0.16,1,0.3,1)" }}
        >
          <span className="absolute inset-y-0 left-0 w-[28px] bg-[var(--zen-accent)] opacity-15" />
          <p className="mb-2 text-xs font-semibold">‹ 山田さん</p>
          <Lines n={4} />
        </div>
      </div>
    </Phone>
  );
}

function SnapScroll() {
  const [i, setI] = useState(0);
  const hues = [10, 80, 160, 230, 300];
  return (
    <div className="flex h-full flex-col justify-center gap-3 py-3">
      <div
        className="uc-snap"
        onScroll={(e) => {
          const el = e.currentTarget;
          setI(Math.round(el.scrollLeft / (el.firstElementChild as HTMLElement).offsetWidth));
        }}
      >
        {hues.map((h, j) => (
          <Pic key={h} hue={h} className="uc-snap-item grid place-items-center text-2xl font-bold text-white">
            {j + 1}
          </Pic>
        ))}
      </div>
      <div className="flex justify-center gap-1.5">
        {hues.map((h, j) => (
          <span key={h} className="uc-dot" data-on={i === j || undefined} />
        ))}
      </div>
    </div>
  );
}

function SafeArea() {
  const [respect, setRespect] = useState(true);
  return (
    <div className="flex h-full items-center justify-center gap-5 p-3">
      <Phone>
        <div className="relative h-full">
          {respect && (
            <>
              <span className="uc-safe-band top-0 h-6" />
              <span className="uc-safe-band bottom-0 h-4" />
            </>
          )}
          <div className="absolute inset-x-0 flex items-center justify-between bg-[var(--zen-accent)] px-2 text-[10px] font-semibold text-white transition-all duration-500" style={{ top: respect ? 24 : 0, height: 26 }}>
            <span>‹</span>
            <span>タイトル</span>
            <span>⋯</span>
          </div>
          <div className="absolute inset-x-0 flex justify-around bg-[var(--zen-card-tint)] py-1.5 text-[10px] transition-all duration-500" style={{ bottom: respect ? 16 : 0 }}>
            <span>⌂</span>
            <span>⌕</span>
            <span>☺</span>
          </div>
        </div>
      </Phone>
      <div className="flex max-w-40 flex-col gap-2">
        <Btn onClick={() => setRespect((r) => !r)}>{respect ? "無視してみる" : "守る"}</Btn>
        <p className="text-xs text-[var(--zen-muted)]">{respect ? "切り欠きと下の線を避けて置いている" : "切り欠きと下の線にボタンが隠れる"}</p>
      </div>
    </div>
  );
}

function StickyActionBar() {
  return (
    <Phone>
      <div className="relative h-full">
        <div className="uc-scroll h-full pb-14">
          <Pic hue={30} className="h-24" />
          <div className="p-3">
            <p className="text-sm font-semibold">革のトートバッグ</p>
            <p className="mb-2 text-xs text-[var(--zen-muted)]">¥18,700</p>
            <Lines n={8} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex gap-2 border-t border-[var(--zen-border)] bg-[var(--zen-card-tint)] p-2">
          <span className="grid w-9 place-items-center rounded-lg border border-[var(--zen-border)] text-sm">♡</span>
          <button type="button" className="flex-1 rounded-lg bg-[var(--zen-accent)] py-2 text-xs font-semibold text-[var(--zen-accent-fg)] active:scale-95">
            カートに入れる
          </button>
        </div>
      </div>
    </Phone>
  );
}

export default function MobileSection() {
  return (
    <Section id="mobile" no={9} title="Touch" ja="モバイル・タッチ操作">
      <Item en="Swipe Gesture" ja="スワイプジェスチャー" desc="指で払う動き。進む・戻る・選ぶなどを、ボタンを探さずに行える。" h={240}>
        <SwipeGesture />
      </Item>
      <Item en="Swipe Actions" ja="スワイプアクション" desc="一覧の行を横へ引くと、その行への操作ボタンが現れる形。" h={240}>
        <SwipeActions />
      </Item>
      <Item en="Pull to Refresh" ja="引っ張って更新" desc="一覧の一番上でさらに下へ引くと、新しい内容を読み込む操作。" h={300}>
        <PullToRefresh />
      </Item>
      <Item en="Long Press" ja="長押し" desc="押したまま少し待つ操作。ふつうの押す操作と分けて、別のことに使う。" h={190}>
        <LongPress />
      </Item>
      <Item en="Haptic Feedback" ja="触覚フィードバック" desc="端末を短く震わせて、操作が通ったことを指に伝えるもの。" h={180}>
        <Haptic />
      </Item>
      <Item en="Edge Swipe" ja="エッジスワイプ" desc="画面の端から指を引き込む操作。端の細い帯から右へ引くと前の画面へ戻る。" h={300}>
        <EdgeSwipe />
      </Item>
      <Item en="Snap Scrolling" ja="スナップスクロール" desc="スクロールを止めた時、項目の区切りにぴたりと合わせて止まる動き。" h={190}>
        <SnapScroll />
      </Item>
      <Item en="Safe Area" ja="セーフエリア" desc="画面の切り欠きや丸い角、下のバーに隠れない、安全に置ける範囲。" h={300}>
        <SafeArea />
      </Item>
      <Item en="Sticky Action Bar" ja="固定アクションバー" desc="スクロールしても画面の下に残る、主な操作のための帯。" h={300}>
        <StickyActionBar />
      </Item>
    </Section>
  );
}
