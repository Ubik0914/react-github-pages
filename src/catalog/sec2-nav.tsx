"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Lines, Pic, Section } from "./kit";

function Breadcrumb() {
  const [path, setPath] = useState(["ホーム", "家電", "キッチン", "電子レンジ"]);
  const more = ["オーブン機能付き", "30L"];
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="パンくず">
        {path.map((p, i) => (
          <span key={p} className="uc-crumb flex items-center gap-1" style={{ "--i": i } as CSSProperties}>
            {i > 0 && <span className="text-[var(--zen-muted)]">›</span>}
            {i === path.length - 1 ? (
              <b>{p}</b>
            ) : (
              <button type="button" className="uc-link" onClick={() => setPath(path.slice(0, i + 1))}>
                {p}
              </button>
            )}
          </span>
        ))}
      </nav>
      <div className="flex gap-2">
        <Btn onClick={() => setPath((p) => [...p, more[(p.length - 4 + 2) % 2]])}>さらに奥へ</Btn>
      </div>
      <Hint>途中の階層を押すと、そこまで戻る</Hint>
    </div>
  );
}

const TABS = [
  ["⌂", "ホーム", 350],
  ["⌕", "検索", 200],
  ["♡", "保存", 140],
  ["☺", "自分", 40],
] as const;

function TabBar() {
  const [tab, setTab] = useState(0);
  return (
    <div className="flex h-full flex-col">
      <div key={tab} className="uc-fade flex-1 p-4">
        <p className="mb-2 text-sm font-semibold">{TABS[tab][1]}</p>
        <Pic hue={TABS[tab][2]} className="h-20 rounded-xl" />
      </div>
      <nav className="uc-tabbar">
        <span className="uc-tabbar-ind" style={{ translate: `${tab * 100}% 0` }} />
        {TABS.map(([ic, label], i) => (
          <button key={label} type="button" data-active={tab === i || undefined} onClick={() => setTab(i)}>
            <span className="text-lg leading-none">{ic}</span>
            <span className="text-[10px]">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function Segmented() {
  const opts = ["日", "週", "月"];
  const [i, setI] = useState(1);
  return (
    <div className="uc-center flex-col gap-4">
      <div className="uc-seg" style={{ "--n": opts.length } as CSSProperties}>
        <span className="uc-seg-thumb" style={{ translate: `${i * 100}% 0` }} />
        {opts.map((o, j) => (
          <button key={o} type="button" data-active={i === j || undefined} onClick={() => setI(j)}>
            {o}
          </button>
        ))}
      </div>
      <p key={i} className="uc-fade text-sm text-[var(--zen-muted)]">
        {opts[i]}ごとの表示
      </p>
    </div>
  );
}

function NavRail() {
  const items = ["⌂", "✉", "★", "⚙"];
  const labels = ["ホーム", "受信", "お気に入り", "設定"];
  const [i, setI] = useState(0);
  return (
    <div className="flex h-full">
      <nav className="uc-rail">
        {items.map((ic, j) => (
          <button key={ic} type="button" data-active={i === j || undefined} onClick={() => setI(j)}>
            <span className="uc-rail-pill">{ic}</span>
            <span className="text-[10px]">{labels[j]}</span>
          </button>
        ))}
      </nav>
      <div key={i} className="uc-fade flex-1 p-4">
        <p className="mb-2 text-sm font-semibold">{labels[i]}</p>
        <Lines n={3} />
      </div>
    </div>
  );
}

function NavDrawer() {
  const [open, setOpen] = useState(true);
  const [i, setI] = useState(0);
  const labels = ["受信トレイ", "スター付き", "送信済み", "ゴミ箱"];
  return (
    <div className="flex h-full overflow-hidden">
      <nav className="uc-navdrawer" data-open={open || undefined}>
        <div className="w-40 p-2">
          {labels.map((l, j) => (
            <button key={l} type="button" className="uc-list-row" data-active={i === j || undefined} onClick={() => setI(j)}>
              {l}
            </button>
          ))}
        </div>
      </nav>
      <div className="min-w-0 flex-1 p-3">
        <Btn onClick={() => setOpen((o) => !o)} aria-label="ナビを開閉">☰</Btn>
        <p key={i} className="uc-fade mt-3 text-sm font-semibold">
          {labels[i]}
        </p>
        <Lines n={2} />
      </div>
    </div>
  );
}

function FloatingNav() {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  return (
    <div className="relative h-full">
      <div
        className="uc-scroll h-full p-4"
        onScroll={(e) => {
          const y = e.currentTarget.scrollTop;
          setHidden(y > last.current && y > 20);
          last.current = y;
        }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="mb-3">
            <Lines n={2} />
          </div>
        ))}
      </div>
      <nav className="uc-floatnav ws-glass" data-hidden={hidden || undefined}>
        {["ホーム", "探す", "通知"].map((x, i) => (
          <span key={x} data-active={i === 0 || undefined}>
            {x}
          </span>
        ))}
      </nav>
      <Hint>中をスクロールすると、下げる間は隠れる</Hint>
    </div>
  );
}

function StickyNav() {
  const [stuck, setStuck] = useState(false);
  return (
    <div className="uc-scroll h-full" onScroll={(e) => setStuck(e.currentTarget.scrollTop > 56)}>
      <Pic hue={200} className="flex h-14 items-end p-3 text-sm font-semibold text-white">
        記事のタイトル
      </Pic>
      <nav className="uc-stickynav" data-stuck={stuck || undefined}>
        {["概要", "使い方", "料金", "FAQ"].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </nav>
      <div className="p-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="mb-3">
            <Lines n={2} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MegaMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-full" onMouseLeave={() => setOpen(false)}>
      <nav className="flex gap-1 border-b border-[var(--zen-border)] px-3 py-2 text-sm">
        <button
          type="button"
          className="uc-navlink"
          data-active={open || undefined}
          onMouseEnter={() => setOpen(true)}
          onClick={() => setOpen((o) => !o)}
        >
          製品 ▾
        </button>
        <span className="uc-navlink">料金</span>
        <span className="uc-navlink">会社</span>
      </nav>
      {open && (
        <div className="uc-mega uc-surface">
          {[
            ["作る", ["エディタ", "テンプレート", "AI 補助"]],
            ["共有", ["公開ページ", "コメント", "権限"]],
            ["つなぐ", ["API", "Webhook", "連携一覧"]],
          ].map(([head, items], c) => (
            <div key={head as string} className="uc-mega-col" style={{ "--i": c } as CSSProperties}>
              <p className="mb-1 text-[11px] font-bold tracking-widest text-[var(--zen-muted)]">{head as string}</p>
              {(items as string[]).map((x) => (
                <p key={x} className="uc-list-row">
                  {x}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
      <Hint>「製品」に乗せる、または押す</Hint>
    </div>
  );
}

function Pagination() {
  const total = 9;
  const [p, setP] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
      <p key={p} className="uc-fade text-sm text-[var(--zen-muted)]">
        {(p - 1) * 10 + 1}〜{p * 10} 件目
      </p>
      <div className="uc-pager">
        <button type="button" disabled={p === 1} onClick={() => setP(p - 1)}>
          ‹
        </button>
        <div className="relative flex">
          <span className="uc-pager-ind" style={{ translate: `${(p - 1) * 100}% 0` }} />
          {Array.from({ length: total }, (_, i) => (
            <button key={i} type="button" data-active={p === i + 1 || undefined} onClick={() => setP(i + 1)}>
              {i + 1}
            </button>
          ))}
        </div>
        <button type="button" disabled={p === total} onClick={() => setP(p + 1)}>
          ›
        </button>
      </div>
    </div>
  );
}

function InfiniteScroll() {
  const [n, setN] = useState(6);
  const [loading, setLoading] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !loading && n < 60) {
          setLoading(true);
          window.setTimeout(() => {
            setN((x) => x + 6);
            setLoading(false);
          }, 700);
        }
      },
      { root: box.current, rootMargin: "40px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loading, n]);
  return (
    <div ref={box} className="uc-scroll h-full p-3">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="uc-rise mb-2 flex items-center gap-3" style={{ "--i": i % 6 } as CSSProperties}>
          <Pic hue={(i * 37) % 360} className="size-9 shrink-0 rounded-lg" />
          <span className="text-sm">項目 {i + 1}</span>
        </div>
      ))}
      <div ref={sentinel} className="flex justify-center py-3">
        {loading ? <span className="uc-spinner" /> : <span className="text-xs text-[var(--zen-muted)]">下へ</span>}
      </div>
    </div>
  );
}

function AnchorNav() {
  const secs = ["はじめに", "準備", "手順", "まとめ"];
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="flex h-full">
      <nav className="relative w-24 shrink-0 border-r border-[var(--zen-border)] py-2 text-xs">
        <span className="uc-anchor-bar" style={{ translate: `0 ${active * 32}px` }} />
        {secs.map((s, i) => (
          <button
            key={s}
            type="button"
            className="uc-anchor"
            data-active={active === i || undefined}
            onClick={() => box.current?.querySelector(`[data-sec="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            {s}
          </button>
        ))}
      </nav>
      <div
        ref={box}
        className="uc-scroll relative flex-1 p-3"
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop;
          const els = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-sec]")];
          let a = 0;
          els.forEach((el, i) => {
            if (el.offsetTop - 24 <= top) a = i;
          });
          setActive(a);
        }}
      >
        {secs.map((s, i) => (
          <div key={s} data-sec={i} className="mb-4">
            <p className="mb-2 text-sm font-semibold">{s}</p>
            <Lines n={4} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function NavSection() {
  return (
    <Section id="navigation" no={2} title="Navigation" ja="ナビゲーション">
      <Item en="Breadcrumb" ja="パンくずリスト" desc="今いる場所までの道のりを、上の階層から順に並べたもの。途中を押すとそこへ戻れる。" h={200}>
        <Breadcrumb />
      </Item>
      <Item en="Tab Bar" ja="タブバー" desc="画面の下に並ぶ、主な行き先の切り替えボタン。スマホアプリの基本の形。">
        <TabBar />
      </Item>
      <Item en="Segmented Control" ja="セグメントコントロール" desc="同じ内容の見せ方を、少数の選択肢から一つ選んで切り替える横並びのボタン。" h={180}>
        <Segmented />
      </Item>
      <Item en="Navigation Rail" ja="ナビゲーションレール" desc="画面の左に縦に並ぶ細いナビ。タブバーをタブレットや PC 向けに縦にしたもの。">
        <NavRail />
      </Item>
      <Item en="Navigation Drawer" ja="ナビゲーションドロワー" desc="行き先の一覧をしまっておけるパネル。開いたまま本文と並べることもできる。">
        <NavDrawer />
      </Item>
      <Item en="Floating Navigation" ja="フローティングナビゲーション" desc="画面の端から少し浮いて置かれるナビ。スクロールで隠れたり戻ったりする。" h={240}>
        <FloatingNav />
      </Item>
      <Item en="Sticky Navigation" ja="固定ナビゲーション" desc="スクロールして上端に届くと、そこに貼り付いて残るナビ。" h={240}>
        <StickyNav />
      </Item>
      <Item en="Mega Menu" ja="メガメニュー" desc="一つの項目から、分類ごとの列を持つ大きなメニューを広げるもの。項目の多いサイト向け。" h={240}>
        <MegaMenu />
      </Item>
      <Item en="Pagination" ja="ページネーション" desc="長い一覧をページに分け、番号で行き来させるもの。今どこにいるかが分かりやすい。" h={180}>
        <Pagination />
      </Item>
      <Item en="Infinite Scroll" ja="無限スクロール" desc="下端に近づくと、次の分を自動で読み足す一覧。ページを押す手間がない。" h={220}>
        <InfiniteScroll />
      </Item>
      <Item en="Anchor Navigation" ja="アンカーナビゲーション" desc="同じページ内の見出しへ飛ぶ目次。読んでいる位置に合わせて印が動く。" h={220}>
        <AnchorNav />
      </Item>
    </Section>
  );
}
