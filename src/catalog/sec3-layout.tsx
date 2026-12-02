"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Lines, Pic, Section, useDrag } from "./kit";

function SplitView() {
  const [split, setSplit] = useState(true);
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <Btn className="self-start" onClick={() => setSplit((s) => !s)}>
        {split ? "1画面にする" : "左右に分ける"}
      </Btn>
      <div className="flex min-h-0 flex-1 gap-2">
        <div className="uc-pane uc-surface flex-1 transition-all duration-500">
          <p className="mb-2 text-xs font-semibold">エディタ</p>
          <Lines n={3} />
        </div>
        <div className="uc-pane uc-surface transition-all duration-500" style={{ flex: split ? 1 : 0, opacity: split ? 1 : 0, padding: split ? undefined : 0 }}>
          <p className="mb-2 text-xs font-semibold">プレビュー</p>
          <Pic hue={200} className="h-12 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

function SplitPane() {
  const [w, setW] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const base = useRef(50);
  const drag = useDrag({
    onStart: () => {
      base.current = w;
    },
    onMove: (dx) => {
      const width = box.current?.clientWidth ?? 300;
      setW(Math.min(80, Math.max(20, base.current + (dx / width) * 100)));
    },
  });
  return (
    <div ref={box} className="flex h-full p-3">
      <div className="uc-pane uc-surface" style={{ width: `${w}%` }}>
        <p className="text-xs font-semibold">{Math.round(w)}%</p>
        <Lines n={3} />
      </div>
      <div className="uc-divider" {...drag} role="separator" aria-orientation="vertical">
        <span />
      </div>
      <div className="uc-pane uc-surface flex-1">
        <p className="text-xs font-semibold">{Math.round(100 - w)}%</p>
        <Lines n={3} />
      </div>
    </div>
  );
}

const MAILS = [
  ["山田さん", "見積もりの件", 20],
  ["佐藤さん", "来週の打ち合わせ", 160],
  ["鈴木さん", "資料を送ります", 260],
] as const;

function MasterDetail() {
  const [i, setI] = useState(0);
  return (
    <div className="flex h-full gap-2 p-3">
      <div className="w-2/5 shrink-0">
        {MAILS.map(([who, subj], j) => (
          <button key={who} type="button" className="uc-list-row flex-col !items-start" data-active={i === j || undefined} onClick={() => setI(j)}>
            <b className="text-xs">{who}</b>
            <span className="truncate text-[11px] text-[var(--zen-muted)]">{subj}</span>
          </button>
        ))}
      </div>
      <div key={i} className="uc-pane uc-surface uc-slide-in flex-1">
        <Pic hue={MAILS[i][2]} className="mb-2 h-10 rounded-lg" />
        <p className="text-sm font-semibold">{MAILS[i][1]}</p>
        <p className="mb-2 text-xs text-[var(--zen-muted)]">{MAILS[i][0]}</p>
        <Lines n={2} />
      </div>
    </div>
  );
}

function Bento() {
  const tiles: [string, string, number][] = [
    ["col-span-2 row-span-2", "売上", 350],
    ["", "訪問", 200],
    ["", "注文", 140],
    ["col-span-2", "今週の動き", 40],
    ["", "在庫", 280],
  ];
  return (
    <div className="grid h-full auto-rows-[56px] grid-cols-4 gap-2 p-3">
      {tiles.map(([span, label, h], i) => (
        <div key={label} className={`uc-bento ${span} uc-rise`} style={{ "--i": i } as CSSProperties}>
          <Pic hue={h} className="absolute inset-0 opacity-25" />
          <span className="relative text-xs font-semibold">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Masonry() {
  const [items, setItems] = useState([90, 140, 70, 120, 100, 80, 130]);
  return (
    <div className="flex h-full flex-col p-3">
      <Btn className="mb-2 self-start" onClick={() => setItems((x) => [60 + Math.round(Math.random() * 90), ...x].slice(0, 12))}>
        追加
      </Btn>
      <div className="uc-scroll min-h-0 flex-1">
        <div className="columns-3 gap-2">
          {items.map((h, i) => (
            <Pic key={`${items.length - i}`} hue={(h * 3) % 360} className="uc-pop mb-2 break-inside-avoid rounded-xl" style={{ height: h }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CardGrid() {
  const [min, setMin] = useState(90);
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <label className="flex items-center gap-2 text-xs">
        カードの最小幅 {min}px
        <input type="range" min={60} max={160} value={min} onChange={(e) => setMin(+e.target.value)} className="uc-range flex-1" />
      </label>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="uc-surface rounded-xl p-2 transition-all duration-300">
            <Pic hue={i * 50} className="mb-1 h-8 rounded-md" />
            <span className="uc-line" style={{ width: "70%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StickyHeader() {
  const [y, setY] = useState(0);
  const small = y > 30;
  return (
    <div className="uc-scroll relative h-full" onScroll={(e) => setY(e.currentTarget.scrollTop)}>
      <header className="uc-stickyhead" data-small={small || undefined}>
        <span className="uc-stickyhead-title">お知らせ</span>
      </header>
      <div className="p-4">
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} className="mb-3">
            <Lines n={2} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StickyFooter() {
  const [n, setN] = useState(1);
  return (
    <div className="flex h-full flex-col">
      <div className="uc-scroll flex-1 p-4">
        {Array.from({ length: n }, (_, i) => (
          <div key={i} className="uc-rise mb-3">
            <Lines n={2} />
          </div>
        ))}
        <div className="flex gap-2">
          <Btn onClick={() => setN((x) => x + 2)}>本文を増やす</Btn>
          <Btn onClick={() => setN(1)}>戻す</Btn>
        </div>
      </div>
      <footer className="border-t border-[var(--zen-border)] px-4 py-2 text-center text-xs text-[var(--zen-muted)]">
        フッターは常に下にいる
      </footer>
    </div>
  );
}

function Fab() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-full p-4">
      <Lines n={4} />
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
        {["写真", "メモ", "リンク"].map((x, i) => (
          <span key={x} className="uc-fab-item uc-surface" data-open={open || undefined} style={{ "--i": 2 - i } as CSSProperties}>
            {x}
          </span>
        ))}
        <button type="button" className="uc-fab" data-open={open || undefined} onClick={() => setOpen((o) => !o)} aria-label="作成">
          +
        </button>
      </div>
    </div>
  );
}

function Dock() {
  const [mx, setMx] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const icons = [350, 30, 60, 140, 200, 260, 300];
  return (
    <div className="flex h-full items-end justify-center pb-5">
      <div
        ref={ref}
        className="uc-dock ws-glass"
        onPointerMove={(e) => setMx(e.clientX)}
        onPointerLeave={() => setMx(null)}
      >
        {icons.map((h) => (
          <DockIcon key={h} hue={h} mx={mx} />
        ))}
      </div>
      <Hint>上を横になぞると、近いものほど大きくなる</Hint>
    </div>
  );
}

function DockIcon({ hue, mx }: { hue: number; mx: number | null }) {
  const ref = useRef<HTMLDivElement>(null);
  let s = 1;
  if (mx !== null && ref.current) {
    const r = ref.current.getBoundingClientRect();
    const d = Math.abs(mx - (r.left + r.width / 2));
    s = 1 + Math.max(0, 1 - d / 110) * 0.7;
  }
  return (
    <div ref={ref} className="uc-dock-icon" style={{ width: 38 * s, height: 38 * s }}>
      <Pic hue={hue} className="size-full rounded-[28%]" />
    </div>
  );
}

function SidebarLayout() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-full">
      <aside className="uc-sidebar" data-open={open || undefined}>
        <div className="w-32 p-2">
          {["概要", "メンバー", "請求", "設定"].map((x, i) => (
            <p key={x} className="uc-list-row" data-active={i === 0 || undefined}>
              {x}
            </p>
          ))}
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-3">
        <Btn onClick={() => setOpen((o) => !o)}>{open ? "‹ たたむ" : "› ひらく"}</Btn>
        <div className="mt-3">
          <Lines n={3} />
        </div>
      </main>
    </div>
  );
}

function FullBleed() {
  const [bleed, setBleed] = useState(true);
  return (
    <div className="uc-scroll h-full py-3">
      <div className="mx-auto max-w-[70%]">
        <Btn className="mb-2" onClick={() => setBleed((b) => !b)}>
          {bleed ? "本文の幅に収める" : "画面の端まで広げる"}
        </Btn>
        <Lines n={2} />
      </div>
      <div className="my-3 transition-all duration-500" style={{ marginLeft: bleed ? 0 : "15%", marginRight: bleed ? 0 : "15%" }}>
        <Pic hue={190} className="h-20 transition-all duration-500" style={{ borderRadius: bleed ? 0 : 12 }} />
      </div>
      <div className="mx-auto max-w-[70%]">
        <Lines n={2} />
      </div>
    </div>
  );
}

function Breakpoints() {
  const [w, setW] = useState(100);
  const cols = w < 45 ? 1 : w < 75 ? 2 : 3;
  const name = w < 45 ? "スマホ" : w < 75 ? "タブレット" : "PC";
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <label className="flex items-center gap-2 text-xs">
        幅 {w}%
        <input type="range" min={30} max={100} value={w} onChange={(e) => setW(+e.target.value)} className="uc-range flex-1" />
      </label>
      <div className="uc-surface mx-auto rounded-xl p-2 transition-[width] duration-200" style={{ width: `${w}%` }}>
        <p key={name} className="uc-fade mb-2 text-xs font-semibold">
          {name}：{cols} 列
        </p>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: 6 }, (_, i) => (
            <Pic key={i} hue={i * 40 + 180} className="h-7 rounded-md transition-all duration-300" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LayoutSection() {
  return (
    <Section id="layout" no={3} title="Layout" ja="レイアウト・配置">
      <Item en="Split View" ja="分割ビュー" desc="画面を左右に分け、二つの画面を同時に見せる。片方を閉じて一画面にも戻せる。">
        <SplitView />
      </Item>
      <Item en="Split Pane" ja="分割ペイン" desc="分割の境目をつかんで、左右の幅を自分で変えられる形。" h={180}>
        <SplitPane />
      </Item>
      <Item en="Master-Detail Layout" ja="マスター・詳細レイアウト" desc="左に一覧、右に選んだ項目の詳細。一覧を選ぶと詳細だけが入れ替わる。">
        <MasterDetail />
      </Item>
      <Item en="Bento Grid" ja="ベントーグリッド" desc="大きさの違うタイルを弁当箱のように組み合わせて並べる配置。大事なものほど大きくする。" h={220}>
        <Bento />
      </Item>
      <Item en="Masonry Layout" ja="メイソンリーレイアウト" desc="高さの違う項目を、すき間なく縦に積んでいく配置。写真の一覧に多い。" h={240}>
        <Masonry />
      </Item>
      <Item en="Card Grid" ja="カードグリッド" desc="同じ形のカードを格子状に並べる配置。幅に合わせて列の数が変わる。">
        <CardGrid />
      </Item>
      <Item en="Sticky Header" ja="固定ヘッダー" desc="スクロールしても上に残るヘッダー。下げると小さくまとまる作りが多い。" h={220}>
        <StickyHeader />
      </Item>
      <Item en="Sticky Footer" ja="固定フッター" desc="本文が短くてもフッターを画面の下端に置き、長ければ本文の後ろに続ける作り。" h={220}>
        <StickyFooter />
      </Item>
      <Item en="Floating Action Button / FAB" ja="フローティングアクションボタン" desc="画面の隅に浮かぶ丸いボタン。その画面で一番よく使う操作を置く。" h={220}>
        <Fab />
      </Item>
      <Item en="Dock" ja="ドック" desc="よく使うものを並べた棚。指やマウスの近くの項目が大きくなる。" h={160}>
        <Dock />
      </Item>
      <Item en="Sidebar Layout" ja="サイドバーレイアウト" desc="横にメニューの列を置き、残りを本文に使う配置。たためば本文が広がる。" h={180}>
        <SidebarLayout />
      </Item>
      <Item en="Full-Bleed Layout" ja="全幅レイアウト" desc="本文は読みやすい幅に収め、写真などだけを画面の端まで広げる配置。" h={240}>
        <FullBleed />
      </Item>
      <Item en="Responsive Breakpoint" ja="レスポンシブブレークポイント" desc="画面の幅が決めた値を越えた所で、並べ方を切り替える仕組み。" h={200}>
        <Breakpoints />
      </Item>
    </Section>
  );
}
