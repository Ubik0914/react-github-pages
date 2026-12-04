"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Pic, Section, vibrate } from "./kit";

const ROWS = [
  { name: "りんご", price: 180, stock: 42 },
  { name: "バナナ", price: 120, stock: 8 },
  { name: "ぶどう", price: 560, stock: 15 },
  { name: "みかん", price: 90, stock: 64 },
  { name: "もも", price: 320, stock: 3 },
];
type Key = keyof (typeof ROWS)[number];

function DataTable() {
  const [key, setKey] = useState<Key>("name");
  const [asc, setAsc] = useState(true);
  const sorted = useMemo(
    () =>
      [...ROWS].sort((a, b) => {
        const r = typeof a[key] === "number" ? (a[key] as number) - (b[key] as number) : String(a[key]).localeCompare(String(b[key]), "ja");
        return asc ? r : -r;
      }),
    [key, asc],
  );
  const H = 34;
  return (
    <div className="p-3 text-sm">
      <div className="grid grid-cols-3 border-b border-[var(--zen-border)] pb-1 text-xs font-semibold">
        {(["name", "price", "stock"] as Key[]).map((k) => (
          <button key={k} type="button" className="flex items-center gap-1 text-left" onClick={() => (k === key ? setAsc(!asc) : (setKey(k), setAsc(true)))}>
            {{ name: "商品", price: "値段", stock: "在庫" }[k]}
            <span className="uc-sortarrow" data-on={k === key || undefined} data-desc={!asc || undefined}>
              ▲
            </span>
          </button>
        ))}
      </div>
      <div className="relative" style={{ height: ROWS.length * H }}>
        {ROWS.map((r) => {
          const idx = sorted.indexOf(r);
          return (
            <div key={r.name} className="uc-trow" style={{ translate: `0 ${idx * H}px`, height: H }}>
              <span>{r.name}</span>
              <span className="tabular-nums">¥{r.price}</span>
              <span className="tabular-nums" style={{ color: r.stock < 10 ? "var(--zen-accent)" : undefined }}>
                {r.stock}
              </span>
            </div>
          );
        })}
      </div>
      <Hint>見出しを押すと並べ替え。行は入れ替わる先へ滑って動く</Hint>
    </div>
  );
}

function Virtualized() {
  const N = 10000;
  const H = 32;
  const VIEW = 200;
  const [top, setTop] = useState(0);
  const first = Math.max(0, Math.floor(top / H) - 3);
  const last = Math.min(N, Math.ceil((top + VIEW) / H) + 3);
  return (
    <div className="p-3">
      <p className="mb-2 text-xs text-[var(--zen-muted)]">
        全 {N.toLocaleString()} 行のうち、作られているのは <b className="text-[var(--zen-accent)]">{last - first}</b> 行だけ
      </p>
      <div className="uc-scroll relative rounded-xl border border-[var(--zen-border)]" style={{ height: VIEW }} onScroll={(e) => setTop(e.currentTarget.scrollTop)}>
        <div style={{ height: N * H, position: "relative" }}>
          {Array.from({ length: last - first }, (_, j) => {
            const i = first + j;
            return (
              <div key={i} className="absolute inset-x-0 flex items-center gap-2 border-b border-[var(--zen-border)] px-3 text-sm" style={{ top: i * H, height: H }}>
                <span className="w-14 text-xs tabular-nums text-[var(--zen-muted)]">#{i + 1}</span>
                行 {i + 1}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function InfiniteCarousel() {
  const items = [10, 50, 120, 180, 220, 280, 320];
  return (
    <div className="flex h-full flex-col justify-center gap-3 py-4">
      <div className="uc-marquee">
        <div className="uc-marquee-track">
          {[...items, ...items].map((h, i) => (
            <Pic key={i} hue={h} className="h-20 w-28 shrink-0 rounded-xl" />
          ))}
        </div>
      </div>
      <Hint>終わりが始まりにつながり、途切れず回り続ける。乗せると止まる</Hint>
    </div>
  );
}

function Timeline() {
  const ev = [
    ["2024", "専門学校を卒業"],
    ["2025", "エンジニアとして働き始める"],
    ["2026", "個人開発を始める"],
    ["今", "このサイトを作る"],
  ];
  const [k, setK] = useState(0);
  return (
    <div className="p-4">
      <ol key={k} className="uc-timeline">
        {ev.map(([y, t], i) => (
          <li key={y} style={{ "--i": i } as CSSProperties}>
            <span className="uc-timeline-dot" />
            <b className="text-xs text-[var(--zen-accent)]">{y}</b>
            <p className="text-sm">{t}</p>
          </li>
        ))}
      </ol>
      <Btn onClick={() => setK((x) => x + 1)}>もう一度</Btn>
    </div>
  );
}

const ACTS = ["さんがコメントしました", "さんが写真を追加しました", "さんがいいねしました", "さんがフォローしました"];
const WHO = ["佐藤", "鈴木", "高橋", "田中", "伊藤"];

function ActivityFeed() {
  const [feed, setFeed] = useState<{ id: number; text: string; hue: number }[]>([
    { id: 0, text: "山田さんが参加しました", hue: 200 },
  ]);
  const [live, setLive] = useState(true);
  const seq = useRef(1);
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => {
      const id = seq.current++;
      setFeed((f) => [{ id, text: `${WHO[id % WHO.length]}${ACTS[id % ACTS.length]}`, hue: (id * 67) % 360 }, ...f].slice(0, 5));
    }, 1600);
    return () => window.clearInterval(t);
  }, [live]);
  return (
    <div className="p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs">
          {live && <span className="uc-pulse" />} {live ? "更新中" : "停止中"}
        </span>
        <Btn onClick={() => setLive((l) => !l)}>{live ? "止める" : "再開"}</Btn>
      </div>
      {feed.map((f) => (
        <div key={f.id} className="uc-feed-row">
          <Pic hue={f.hue} className="size-7 shrink-0 rounded-full" />
          <span className="text-sm">{f.text}</span>
        </div>
      ))}
    </div>
  );
}

function Kanban() {
  const cols = ["やる", "進行中", "完了"];
  const [cards, setCards] = useState([
    { t: "企画を書く", c: 0 },
    { t: "画面を作る", c: 1 },
    { t: "テスト", c: 0 },
    { t: "公開", c: 2 },
  ]);
  const [drag, setDrag] = useState<{ i: number; x: number; y: number } | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const colAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-col]");
    return el ? Number(el.dataset.col) : null;
  };
  return (
    <div className="grid h-full grid-cols-3 gap-2 p-3">
      {cols.map((name, c) => (
        <div key={name} data-col={c} className="uc-zone" data-over={over === c || undefined}>
          <p className="mb-2 text-xs font-semibold">
            {name} <span className="text-[var(--zen-muted)]">{cards.filter((x) => x.c === c).length}</span>
          </p>
          {cards.map((card, i) =>
            card.c !== c ? null : (
              <div
                key={card.t}
                className="uc-dragitem uc-surface uc-pop touch-none"
                style={drag?.i === i ? { translate: `${drag.x}px ${drag.y}px`, zIndex: 10, rotate: "3deg", transition: "none" } : undefined}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  (e.currentTarget as HTMLElement).dataset.sx = String(e.clientX);
                  (e.currentTarget as HTMLElement).dataset.sy = String(e.clientY);
                  setDrag({ i, x: 0, y: 0 });
                }}
                onPointerMove={(e) => {
                  if (drag?.i !== i) return;
                  const el = e.currentTarget as HTMLElement;
                  setDrag({ i, x: e.clientX - Number(el.dataset.sx), y: e.clientY - Number(el.dataset.sy) });
                  el.style.pointerEvents = "none";
                  setOver(colAt(e.clientX, e.clientY));
                  el.style.pointerEvents = "";
                }}
                onPointerUp={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.pointerEvents = "none";
                  const to = colAt(e.clientX, e.clientY);
                  el.style.pointerEvents = "";
                  if (to !== null && to !== card.c) {
                    setCards((cs) => cs.map((x, j) => (j === i ? { ...x, c: to } : x)));
                    vibrate();
                  }
                  setDrag(null);
                  setOver(null);
                }}
              >
                {card.t}
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

type Node = { name: string; children?: Node[] };
const FS: Node[] = [
  { name: "src", children: [{ name: "app", children: [{ name: "page.tsx" }, { name: "layout.tsx" }] }, { name: "lib", children: [{ name: "utils.ts" }] }] },
  { name: "public", children: [{ name: "logo.svg" }] },
  { name: "package.json" },
];

function TreeNode({ node, depth }: { node: Node; depth: number }) {
  const [open, setOpen] = useState(depth === 0 && node.name === "src");
  const dir = !!node.children;
  return (
    <div>
      <button type="button" className="uc-list-row !py-1 text-sm" style={{ paddingLeft: 8 + depth * 16 }} onClick={() => dir && setOpen((o) => !o)}>
        <span className="uc-tri w-3 text-[9px]" data-open={open || undefined} style={{ visibility: dir ? "visible" : "hidden" }}>
          ▶
        </span>
        {dir ? "📁" : "📄"} {node.name}
      </button>
      {dir && (
        <div className="uc-fold" data-open={open || undefined}>
          <div className="min-h-0 overflow-hidden">
            {node.children!.map((c) => (
              <TreeNode key={c.name} node={c} depth={depth + 1} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TreeView() {
  return (
    <div className="p-3">
      {FS.map((n) => (
        <TreeNode key={n.name} node={n} depth={0} />
      ))}
    </div>
  );
}

function Heatmap() {
  const cells = useMemo(() => Array.from({ length: 7 * 16 }, (_, i) => Math.max(0, Math.round(Math.sin(i * 1.7) * 2 + Math.cos(i * 0.31) * 2 + 1))), []);
  const [tip, setTip] = useState<{ i: number; v: number } | null>(null);
  return (
    <div className="p-4">
      <div className="grid max-w-[400px] grid-flow-col grid-rows-7 gap-[3px] [grid-auto-columns:minmax(0,1fr)]">
        {cells.map((v, i) => (
          <span
            key={i}
            className="uc-heat"
            data-v={Math.min(4, v)}
            style={{ "--i": i } as CSSProperties}
            onPointerEnter={() => setTip({ i, v })}
            onPointerLeave={() => setTip(null)}
          />
        ))}
      </div>
      <p className="mt-3 h-4 text-xs text-[var(--zen-muted)]">{tip ? `${Math.floor(tip.i / 7) + 1}週目・${"日月火水木金土"[tip.i % 7]}曜日：${tip.v} 件` : "マスに乗せると数が出る"}</p>
    </div>
  );
}

function spark(data: number[], w = 120, h = 32) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  return data.map((d, i) => `${(i / (data.length - 1)) * w},${h - ((d - min) / (max - min || 1)) * h}`).join(" ");
}

function Sparkline() {
  const [k, setK] = useState(0);
  const sets = useMemo(
    () => ["売上", "訪問", "解約"].map((n, j) => ({ n, d: Array.from({ length: 14 }, (_, i) => 10 + Math.sin(i * 0.8 + j + k) * 6 + i * (j === 2 ? -0.4 : 0.6) + ((i * 7 + k * 3) % 5)) })),
    [k],
  );
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-4">
      {sets.map(({ n, d }) => (
        <div key={n + k} className="flex items-center gap-3 text-sm">
          <span className="w-12">{n}</span>
          <svg width="120" height="32" className="overflow-visible">
            <polyline className="uc-spark" points={spark(d)} fill="none" stroke="var(--zen-accent)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <span className="tabular-nums text-xs" style={{ color: d[13] >= d[0] ? "#16a34a" : "var(--zen-accent)" }}>
            {d[13] >= d[0] ? "▲" : "▼"} {Math.abs(((d[13] - d[0]) / d[0]) * 100).toFixed(0)}%
          </span>
        </div>
      ))}
      <Btn className="self-start" onClick={() => setK((x) => x + 1)}>更新</Btn>
    </div>
  );
}

function CountUp({ to, k }: { to: number; k: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1100);
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, k]);
  return <>{v.toLocaleString()}</>;
}

function StatCard() {
  const [k, setK] = useState(0);
  const stats = [
    ["今月の売上", 1284000, "+12%", true],
    ["新規ユーザー", 3420, "+4%", true],
    ["解約率", 23, "-0.8pt", false],
  ] as const;
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="grid grid-cols-3 gap-2">
        {stats.map(([label, v, d, up], i) => (
          <div key={label} className="uc-surface uc-rise rounded-xl p-2.5" style={{ "--i": i } as CSSProperties}>
            <p className="text-[10px] text-[var(--zen-muted)]">{label}</p>
            <p className="text-base font-bold tabular-nums sm:text-lg">
              <CountUp to={v} k={k} />
            </p>
            <span className="text-[10px]" style={{ color: up ? "#16a34a" : "var(--zen-accent)" }}>
              {d}
            </span>
          </div>
        ))}
      </div>
      <Btn className="self-start" onClick={() => setK((x) => x + 1)}>もう一度</Btn>
    </div>
  );
}

function DataViz() {
  const sets = {
    今年: [40, 62, 55, 78, 90, 70],
    去年: [30, 45, 50, 48, 60, 72],
  };
  const [s, setS] = useState<keyof typeof sets>("今年");
  const [hover, setHover] = useState<number | null>(null);
  const d = sets[s];
  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex gap-2">
        {(Object.keys(sets) as (keyof typeof sets)[]).map((k) => (
          <button key={k} type="button" className="uc-chip" data-on={k === s || undefined} onClick={() => setS(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-2 border-b border-[var(--zen-border)]">
        {d.map((v, i) => (
          <div key={i} className="relative flex h-full flex-1 flex-col justify-end" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
            {hover === i && <span className="uc-pop absolute -top-1 left-1/2 -translate-x-1/2 rounded bg-[var(--zen-fg)] px-1.5 text-[10px] text-[var(--zen-bg)]">{v}</span>}
            <div className="uc-barchart" style={{ height: `${v}%`, opacity: hover === null || hover === i ? 1 : 0.45 }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-2 text-center text-[10px] text-[var(--zen-muted)]">
        {["1月", "2月", "3月", "4月", "5月", "6月"].map((m) => (
          <span key={m} className="flex-1">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function DataSection() {
  return (
    <Section id="data" no={8} title="Data Display" ja="データ・情報表示">
      <Item en="Data Table" ja="データテーブル" desc="行と列で数値や項目を並べる表。見出しで並べ替えたり絞り込んだりできる。" h={250}>
        <DataTable />
      </Item>
      <Item en="Virtualized List" ja="仮想化リスト" desc="とても長い一覧でも、画面に見えている行だけを作って軽く保つ仕組み。" h={260}>
        <Virtualized />
      </Item>
      <Item en="Infinite Carousel" ja="無限カルーセル" desc="最後の次が最初につながり、終わりなく流れ続ける横並び。" h={160}>
        <InfiniteCarousel />
      </Item>
      <Item en="Timeline" ja="タイムライン" desc="出来事を時間の順に一本の線へ並べる表示。" h={280}>
        <Timeline />
      </Item>
      <Item en="Activity Feed" ja="アクティビティフィード" desc="誰が何をしたかを新しい順に流す一覧。新しいものは上から入ってくる。" h={280}>
        <ActivityFeed />
      </Item>
      <Item en="Kanban Board" ja="カンバンボード" desc="作業を状態ごとの列に分けたカードで並べる板。カードを列の間で動かして進み具合を表す。" h={240}>
        <Kanban />
      </Item>
      <Item en="Tree View" ja="ツリービュー" desc="フォルダのように入れ子になった項目を、開け閉めしながらたどる表示。" h={240}>
        <TreeView />
      </Item>
      <Item en="Heatmap" ja="ヒートマップ" desc="数の多さを色の濃さで並べた表。偏りや流れがひと目で分かる。" h={240}>
        <Heatmap />
      </Item>
      <Item en="Sparkline" ja="スパークライン" desc="軸も目盛りも省いた、文中に収まる小さな折れ線。傾向だけを伝える。" h={200}>
        <Sparkline />
      </Item>
      <Item en="Stat Card" ja="統計カード" desc="大事な数字を一つ大きく見せ、増減を添えたカード。" h={170}>
        <StatCard />
      </Item>
      <Item en="Data Visualization" ja="データビジュアライゼーション" desc="数値を棒や線などの図にして、比べやすく見せること。" h={240}>
        <DataViz />
      </Item>
    </Section>
  );
}
