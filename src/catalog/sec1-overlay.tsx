"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Lines, Pic, Section, useDrag, useOutside } from "./kit";

function BottomSheet() {
  const [open, setOpen] = useState(false);
  const [dy, setDy] = useState(0);
  const drag = useDrag({
    onMove: (_, y) => setDy(Math.max(0, y)),
    onEnd: (_, y, __, vy) => {
      if (y > 70 || vy > 0.5) setOpen(false);
      setDy(0);
    },
  });
  return (
    <>
      <div className="uc-center">
        <Btn tone="accent" onClick={() => setOpen(true)}>シートを開く</Btn>
      </div>
      <div className="uc-scrim" data-open={open || undefined} onClick={() => setOpen(false)} />
      <div
        className="uc-sheet ws-glass"
        data-open={open || undefined}
        style={dy ? { translate: `0 ${dy}px`, transition: "none" } : undefined}
      >
        <div className="uc-grabber" {...drag}>
          <span />
        </div>
        <p className="mb-3 text-sm font-semibold">共有</p>
        <div className="flex flex-wrap gap-4">
          {[350, 200, 140, 40].map((h) => (
            <Pic key={h} hue={h} className="size-12 shrink-0 rounded-2xl" />
          ))}
        </div>
      </div>
      <Hint>つまみを下へ引くと閉じる</Hint>
    </>
  );
}

function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="uc-center">
        <Btn tone="accent" onClick={() => setOpen(true)}>モーダルを開く</Btn>
      </div>
      <div className="uc-scrim" data-open={open || undefined} onClick={() => setOpen(false)} />
      {open && (
        <div className="uc-modal uc-surface uc-pop">
          <Pic hue={260} className="mb-3 h-16 rounded-xl" />
          <p className="font-semibold">新しいプロジェクト</p>
          <Lines n={2} />
          <div className="mt-4 flex justify-end">
            <Btn onClick={() => setOpen(false)}>閉じる</Btn>
          </div>
        </div>
      )}
    </>
  );
}

function Dialog() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  return (
    <>
      <div className="uc-center flex-col gap-3">
        <Btn tone="danger" onClick={() => setOpen(true)}>ファイルを削除</Btn>
        {result && <span className="uc-pop text-sm text-[var(--zen-muted)]">{result}</span>}
      </div>
      <div className="uc-scrim" data-open={open || undefined} />
      {open && (
        <div role="alertdialog" className="uc-modal uc-surface uc-pop w-64 text-center">
          <p className="font-semibold">削除しますか？</p>
          <p className="mt-1 text-xs text-[var(--zen-muted)]">この操作は取り消せません</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Btn onClick={() => (setOpen(false), setResult("キャンセルしました"))}>キャンセル</Btn>
            <Btn tone="danger" onClick={() => (setOpen(false), setResult("削除しました"))}>
              削除
            </Btn>
          </div>
        </div>
      )}
    </>
  );
}

function Drawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex items-center gap-3 p-3">
        <Btn onClick={() => setOpen(true)} aria-label="メニュー">☰</Btn>
        <span className="text-sm text-[var(--zen-muted)]">左から出る</span>
      </div>
      <div className="uc-scrim" data-open={open || undefined} onClick={() => setOpen(false)} />
      <div className="uc-drawer uc-surface" data-open={open || undefined}>
        {["ホーム", "受信箱", "下書き", "設定"].map((x, i) => (
          <button
            key={x}
            type="button"
            className="uc-list-row"
            style={{ "--i": i } as CSSProperties}
            onClick={() => setOpen(false)}
          >
            {x}
          </button>
        ))}
      </div>
    </>
  );
}

function SideSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold">注文一覧</span>
          <Btn onClick={() => setOpen((o) => !o)}>{open ? "閉じる" : "絞り込み"}</Btn>
        </div>
        <Lines n={4} />
      </div>
      <div className="uc-sidesheet" data-open={open || undefined}>
        <div className="w-44 p-4">
          <p className="mb-2 text-sm font-semibold">絞り込み</p>
          {["未発送", "発送済み", "返品"].map((x) => (
            <label key={x} className="flex items-center gap-2 py-1 text-sm">
              <input type="checkbox" className="accent-[var(--zen-accent)]" /> {x}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function Popover() {
  const [open, setOpen] = useState(false);
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div className="uc-center">
      <div ref={ref} className="relative">
        <Btn onClick={() => setOpen((o) => !o)}>共有設定 ▾</Btn>
        {open && (
          <div className="uc-popover uc-surface uc-pop">
            <span className="uc-arrow" />
            <p className="text-sm font-semibold">リンクを知っている人</p>
            <p className="mt-1 text-xs text-[var(--zen-muted)]">閲覧のみ</p>
            <Btn tone="accent" className="mt-3 w-full" onClick={() => setOpen(false)}>
              リンクをコピー
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
}

function Tooltip() {
  return (
    <div className="uc-center gap-3">
      {[
        ["B", "太字 ⌘B"],
        ["I", "斜体 ⌘I"],
        ["U", "下線 ⌘U"],
      ].map(([k, tip]) => (
        <button key={k} type="button" className="uc-tip-host uc-btn" data-tone="plain">
          {k}
          <span role="tooltip" className="uc-tip">
            {tip}
          </span>
        </button>
      ))}
      <Hint>ボタンに乗せるか、タブキーで移る</Hint>
    </div>
  );
}

function HoverCard() {
  return (
    <div className="uc-center">
      <div className="text-sm">
        作者は
        <span className="uc-hovercard-host">
          <a href="#hover-card" className="font-semibold text-[var(--zen-accent)]" onClick={(e) => e.preventDefault()}>
            @pamoi
          </a>
          <span className="uc-hovercard uc-surface">
            <span className="flex items-center gap-3">
              <Pic hue={330} className="size-10 rounded-full" />
              <span>
                <b className="block text-sm">pamoi</b>
                <span className="text-xs text-[var(--zen-muted)]">ソフトウェアを作る人</span>
              </span>
            </span>
            <span className="mt-3 flex gap-4 text-xs text-[var(--zen-muted)]">
              <span>
                <b className="text-[var(--zen-fg)]">128</b> フォロー
              </span>
              <span>
                <b className="text-[var(--zen-fg)]">1.2k</b> フォロワー
              </span>
            </span>
          </span>
        </span>
        です
      </div>
    </div>
  );
}

function Lightbox() {
  const [open, setOpen] = useState<number | null>(null);
  const [from, setFrom] = useState<DOMRect | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hues = [10, 120, 210, 290];
  const style = useMemo<CSSProperties | undefined>(() => {
    const s = stage.current?.getBoundingClientRect();
    if (!from || !s) return undefined;
    return {
      "--fx": `${from.left - s.left}px`,
      "--fy": `${from.top - s.top}px`,
      "--fw": `${from.width}px`,
      "--fh": `${from.height}px`,
    } as CSSProperties;
  }, [from]);
  return (
    <div ref={stage} className="relative h-full p-4">
      <div className="grid max-w-[300px] grid-cols-4 gap-2">
        {hues.map((h, i) => (
          <button
            key={h}
            type="button"
            aria-label={`写真 ${i + 1}`}
            onClick={(e) => {
              setFrom(e.currentTarget.getBoundingClientRect());
              setOpen(i);
            }}
          >
            <Pic hue={h} className="aspect-square rounded-xl transition-transform hover:scale-105" />
          </button>
        ))}
      </div>
      <Hint>写真を押すと、その場から大きくなる</Hint>
      {open !== null && (
        <div className="uc-lightbox" onClick={() => setOpen(null)} style={style}>
          <Pic hue={hues[open]} className="uc-lightbox-img" />
          <span className="uc-lightbox-cap">
            {open + 1} / {hues.length}
          </span>
        </div>
      )}
    </div>
  );
}

function FullscreenOverlay() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="uc-center">
        <Btn tone="accent" onClick={() => setOpen(true)}>全画面メニュー</Btn>
      </div>
      <div className="uc-fullover" data-open={open || undefined}>
        <button type="button" className="absolute right-4 top-3 text-2xl" onClick={() => setOpen(false)} aria-label="閉じる">
          ×
        </button>
        {["作品", "記事", "プロフィール", "連絡"].map((x, i) => (
          <button
            key={x}
            type="button"
            onClick={() => setOpen(false)}
            className="uc-fullover-item"
            style={{ "--i": i } as CSSProperties}
          >
            {x}
          </button>
        ))}
      </div>
    </>
  );
}

function ContextMenu() {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const [last, setLast] = useState("");
  const area = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);
  const ref = useOutside<HTMLDivElement>(at !== null, () => setAt(null));
  function openAt(cx: number, cy: number) {
    const r = area.current!.getBoundingClientRect();
    setAt({ x: Math.min(cx - r.left, r.width - 170), y: Math.min(cy - r.top, r.height - 150) });
  }
  return (
    <div
      ref={area}
      className="relative h-full p-4"
      onContextMenu={(e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "touch") return;
        const { clientX, clientY } = e;
        timer.current = window.setTimeout(() => openAt(clientX, clientY), 480);
      }}
      onPointerUp={() => timer.current && clearTimeout(timer.current)}
      onPointerMove={() => timer.current && clearTimeout(timer.current)}
    >
      <div className="uc-dashed grid h-full place-items-center text-sm text-[var(--zen-muted)]">
        右クリック、または長押し
        {last && <span className="uc-pop block text-[var(--zen-accent)]">→ {last}</span>}
      </div>
      {at && (
        <div ref={ref} className="uc-menu uc-surface uc-pop absolute" style={{ left: at.x, top: at.y }}>
          {["コピー", "名前を変更", "複製", "削除"].map((x) => (
            <button
              key={x}
              type="button"
              className="uc-menu-item"
              data-danger={x === "削除" || undefined}
              onClick={() => (setLast(x), setAt(null))}
            >
              {x}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const COMMANDS = ["新しいノート", "テーマを切り替える", "設定を開く", "ログアウト", "ノートを検索", "書き出す"];

function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [done, setDone] = useState("");
  const list = COMMANDS.filter((c) => c.includes(q));
  const active = Math.min(sel, Math.max(0, list.length - 1));
  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
  }, [open]);
  return (
    <>
      <div className="uc-center flex-col gap-2">
        <Btn onClick={() => setOpen(true)}>⌘K で開く</Btn>
        {done && <span className="uc-pop text-sm text-[var(--zen-accent)]">実行: {done}</span>}
      </div>
      <div className="uc-scrim" data-open={open || undefined} onClick={() => setOpen(false)} />
      {open && (
        <div className="uc-cmd uc-surface uc-pop">
          <input
            autoFocus
            value={q}
            onChange={(e) => (setQ(e.target.value), setSel(0))}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter" && list[active]) { setDone(list[active]); setOpen(false); }
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder="コマンドを入力…"
            className="uc-input mb-1 w-full"
          />
          {list.map((c, i) => (
            <button
              key={c}
              type="button"
              className="uc-menu-item"
              data-active={i === active || undefined}
              onPointerMove={() => setSel(i)}
              onClick={() => (setDone(c), setOpen(false))}
            >
              {c}
            </button>
          ))}
          {list.length === 0 && <p className="p-3 text-center text-xs text-[var(--zen-muted)]">見つかりません</p>}
        </div>
      )}
    </>
  );
}

export default function OverlaySection() {
  return (
    <Section id="overlay" no={1} title="Overlay & Transition" ja="オーバーレイ・画面遷移">
      <Item en="Bottom Sheet" ja="ボトムシート" desc="画面の下からせり上がるパネル。今の画面を残したまま、追加の操作や選択肢を出す。スマホで指が届きやすい。">
        <BottomSheet />
      </Item>
      <Item en="Modal" ja="モーダル" desc="画面の中央に重なり、閉じるまで後ろを触れなくするパネル。作業を一つに集中させたい時に使う。">
        <Modal />
      </Item>
      <Item en="Dialog" ja="ダイアログ" desc="モーダルの一種で、確認や警告など短い問いかけに答えてもらうもの。答えるまで先へ進めない。">
        <Dialog />
      </Item>
      <Item en="Drawer" ja="ドロワー" desc="画面の端から引き出しのように出てくるパネル。主にメニューを入れる。">
        <Drawer />
      </Item>
      <Item en="Side Sheet" ja="サイドシート" desc="横から出る補助パネル。後ろを暗くせず、本文と並べたまま使える点がドロワーと違う。">
        <SideSheet />
      </Item>
      <Item en="Popover" ja="ポップオーバー" desc="押した要素のすぐそばに浮かぶ小さなパネル。外を押すと閉じる。">
        <Popover />
      </Item>
      <Item en="Tooltip" ja="ツールチップ" desc="要素に乗せた時だけ出る短い説明。中に操作は置かない。" h={180}>
        <Tooltip />
      </Item>
      <Item en="Hover Card" ja="ホバーカード" desc="リンクに乗せると出る、行き先の中身の要約カード。開かずに中身が分かる。" h={200}>
        <HoverCard />
      </Item>
      <Item en="Lightbox" ja="ライトボックス" desc="画像を押すと全面に拡大して見せる表示。背景を暗くし、画像だけに目を向けさせる。">
        <Lightbox />
      </Item>
      <Item en="Fullscreen Overlay" ja="全画面オーバーレイ" desc="画面全体を覆う層。メニューや検索を大きく見せたい時に使う。">
        <FullscreenOverlay />
      </Item>
      <Item en="Context Menu" ja="コンテキストメニュー" desc="右クリックや長押しで、その場所に出る操作の一覧。押した対象に合わせた操作だけを出す。">
        <ContextMenu />
      </Item>
      <Item en="Command Palette" ja="コマンドパレット" desc="キーボードで呼び出し、文字を打って操作を探して実行する入力欄。メニューを辿らずに済む。" h={320}>
        <CommandPalette />
      </Item>
    </Section>
  );
}
