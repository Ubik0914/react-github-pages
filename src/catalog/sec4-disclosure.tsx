"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Btn, Hint, Item, Lines, Pic, Section } from "./kit";

/** Height that animates open and shut. */
function Fold({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className="uc-fold" data-open={open || undefined}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

const FAQ = [
  ["送料はかかりますか？", "3,000円以上のご注文で無料です。"],
  ["返品はできますか？", "届いてから7日以内なら受け付けます。"],
  ["支払い方法は？", "カードと銀行振込が使えます。"],
];

function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="p-3">
      {FAQ.map(([q, a], i) => (
        <div key={q} className="border-b border-[var(--zen-border)]">
          <button type="button" className="uc-acc-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {q}
            <span className="uc-chev" data-open={open === i || undefined}>
              ⌄
            </span>
          </button>
          <Fold open={open === i}>
            <p className="pb-3 text-sm text-[var(--zen-fg-dim)]">{a}</p>
          </Fold>
        </div>
      ))}
      <Hint>一つ開くと、ほかは閉じる</Hint>
    </div>
  );
}

function Collapsible() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className="p-3">
      {["通知", "表示", "プライバシー"].map((t, i) => (
        <div key={t} className="mb-2">
          <button
            type="button"
            className="uc-acc-head !py-2 text-xs font-bold tracking-widest text-[var(--zen-muted)]"
            onClick={() =>
              setOpen((s) => {
                const n = new Set(s);
                if (n.has(i)) n.delete(i);
                else n.add(i);
                return n;
              })
            }
          >
            {t}
            <span className="uc-chev" data-open={open.has(i) || undefined}>
              ⌄
            </span>
          </button>
          <Fold open={open.has(i)}>
            <div className="pb-2">
              <Lines n={2} />
            </div>
          </Fold>
        </div>
      ))}
      <Hint>いくつ開いても、ほかには影響しない</Hint>
    </div>
  );
}

function ExpandableCard() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-3">
      <button type="button" className="uc-xcard uc-surface" data-open={open || undefined} onClick={() => setOpen((o) => !o)}>
        <Pic hue={170} className="uc-xcard-img" />
        <div className="p-3 text-left">
          <p className="font-semibold">京都 2泊3日</p>
          <p className="text-xs text-[var(--zen-muted)]">押すと広がる</p>
          <Fold open={open}>
            <div className="pt-2">
              <Lines n={3} />
            </div>
          </Fold>
        </div>
      </button>
    </div>
  );
}

function Disclosure() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-4">
      <button type="button" className="flex items-center gap-2 text-sm font-semibold" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="uc-tri" data-open={open || undefined}>
          ▶
        </span>
        詳しい仕様
      </button>
      <Fold open={open}>
        <ul className="mt-2 list-disc pl-6 text-sm text-[var(--zen-fg-dim)]">
          <li>重さ 1.2kg</li>
          <li>大きさ 30 × 20 × 2cm</li>
          <li>電池 10時間</li>
        </ul>
      </Fold>
      <Hint>一つの見出しと、その中身だけの最小の開閉</Hint>
    </div>
  );
}

const TREE: Record<string, string[]> = {
  設定: ["アカウント", "通知", "表示"],
  アカウント: ["名前", "メール", "パスワード"],
  通知: ["メール通知", "プッシュ通知"],
  表示: ["テーマ", "文字の大きさ"],
};

function NestedNav() {
  const [stack, setStack] = useState(["設定"]);
  const [dir, setDir] = useState(1);
  const cur = stack[stack.length - 1];
  return (
    <div className="flex h-full flex-col overflow-hidden p-3">
      <div className="mb-2 flex h-8 items-center gap-2">
        {stack.length > 1 && (
          <button type="button" className="uc-link text-sm" onClick={() => (setDir(-1), setStack((s) => s.slice(0, -1)))}>
            ‹ {stack[stack.length - 2]}
          </button>
        )}
        <b className="ml-auto mr-auto text-sm">{cur}</b>
      </div>
      <div key={cur} className={dir > 0 ? "uc-from-right" : "uc-from-left"}>
        {(TREE[cur] ?? ["（ここが一番下）"]).map((x) => (
          <button
            key={x}
            type="button"
            className="uc-list-row justify-between"
            onClick={() => TREE[x] && (setDir(1), setStack((s) => [...s, x]))}
          >
            {x}
            {TREE[x] && <span className="text-[var(--zen-muted)]">›</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function Progressive() {
  const [level, setLevel] = useState(0);
  return (
    <div className="p-3">
      <input className="uc-input mb-2 w-full" placeholder="タイトル" />
      <Fold open={level >= 1}>
        <div className="flex flex-col gap-2 pb-2">
          <input className="uc-input" placeholder="タグ" />
          <input className="uc-input" placeholder="公開日" />
        </div>
      </Fold>
      <Fold open={level >= 2}>
        <div className="flex flex-col gap-2 pb-2">
          <input className="uc-input" placeholder="カスタム URL" />
          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" className="accent-[var(--zen-accent)]" /> 検索エンジンに載せない
          </label>
        </div>
      </Fold>
      {level < 2 ? (
        <button type="button" className="uc-link text-sm" onClick={() => setLevel((l) => l + 1)}>
          {level === 0 ? "＋ その他の設定" : "＋ 上級者向けの設定"}
        </button>
      ) : (
        <button type="button" className="uc-link text-sm" onClick={() => setLevel(0)}>
          − たたむ
        </button>
      )}
    </div>
  );
}

function InlineExpansion() {
  const [open, setOpen] = useState(false);
  const full =
    "朝はコーヒーを淹れてから仕事を始める。午前は書く仕事、午後は人と話す仕事に分けると集中が続く。夜は翌日の予定だけ決めて、早めに寝る。";
  return (
    <div className="p-4 text-sm leading-7">
      <p>
        {open ? full : `${full.slice(0, 36)}…`}{" "}
        <button type="button" className="uc-link" onClick={() => setOpen((o) => !o)}>
          {open ? "閉じる" : "続きを読む"}
        </button>
      </p>
      <Hint>別の画面へ移らず、その場で文が伸びる</Hint>
    </div>
  );
}

function HoverReveal() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="uc-center">
      <div className="uc-reveal uc-surface" tabIndex={0}>
        <Pic hue={20} className="h-24 rounded-t-[inherit]" />
        <div className="p-3">
          <p className="text-sm font-semibold">夕方の海</p>
          <p className="text-xs text-[var(--zen-muted)]">乗せると操作が出る</p>
        </div>
        <div className="uc-reveal-actions">
          <Btn onClick={() => setLiked((l) => !l)}>{liked ? "♥" : "♡"}</Btn>
          <Btn>共有</Btn>
        </div>
      </div>
    </div>
  );
}

function PeekView() {
  const [peek, setPeek] = useState<number | null>(null);
  const t = useRef<number | null>(null);
  const items = [["旅行の計画", 30], ["読書メモ", 200], ["買い物リスト", 120]] as const;
  return (
    <div className="relative h-full p-3">
      {items.map(([title], i) => (
        <button
          key={title}
          type="button"
          className="uc-list-row select-none"
          onPointerDown={() => (t.current = window.setTimeout(() => setPeek(i), 300))}
          onPointerUp={() => (t.current && clearTimeout(t.current), setPeek(null))}
          onPointerLeave={() => (t.current && clearTimeout(t.current), setPeek(null))}
          onContextMenu={(e) => e.preventDefault()}
        >
          {title}
        </button>
      ))}
      <Hint>押したままにすると中身をのぞける。離すと戻る</Hint>
      {peek !== null && (
        <div className="uc-peek">
          <div className="uc-peek-card uc-surface">
            <Pic hue={items[peek][1]} className="mb-2 h-16 rounded-xl" />
            <p className="mb-1 text-sm font-semibold">{items[peek][0]}</p>
            <Lines n={3} />
          </div>
        </div>
      )}
    </div>
  );
}

function ExpandableRow() {
  const [open, setOpen] = useState<number | null>(null);
  const rows = [
    ["#1042", "発送済み", "¥4,800"],
    ["#1043", "準備中", "¥12,300"],
    ["#1044", "発送済み", "¥2,100"],
  ];
  return (
    <div className="p-3 text-sm">
      {rows.map(([id, st, sum], i) => (
        <div key={id} className="border-b border-[var(--zen-border)]">
          <button type="button" className="grid w-full grid-cols-[1.5rem_1fr_1fr_1fr] items-center py-2 text-left" onClick={() => setOpen(open === i ? null : i)}>
            <span className="uc-tri text-[10px]" data-open={open === i || undefined}>
              ▶
            </span>
            <span>{id}</span>
            <span className="text-[var(--zen-muted)]">{st}</span>
            <span className="text-right">{sum}</span>
          </button>
          <Fold open={open === i}>
            <div className="mb-2 ml-6 rounded-lg bg-[var(--zen-code-bg)] p-2 text-xs" style={{ "--i": 0 } as CSSProperties}>
              届け先: 東京都… ／ 商品 2 点 ／ 追跡番号 1234-5678
            </div>
          </Fold>
        </div>
      ))}
    </div>
  );
}

export default function DisclosureSection() {
  return (
    <Section id="disclosure" no={4} title="Disclosure" ja="表示・開閉パターン">
      <Item en="Accordion" ja="アコーディオン" desc="見出しを押すと中身が開く一覧。一つ開くとほかが閉じる作りが多い。">
        <Accordion />
      </Item>
      <Item en="Collapsible Section" ja="折りたたみセクション" desc="見出しごとに独立して開け閉めできる区切り。アコーディオンと違い、ほかに影響しない。" h={240}>
        <Collapsible />
      </Item>
      <Item en="Expandable Card" ja="展開可能カード" desc="押すとその場で縦に伸び、詳しい中身を見せるカード。" h={240}>
        <ExpandableCard />
      </Item>
      <Item en="Disclosure" ja="ディスクロージャー" desc="一つの見出しと、その下に隠れた中身。アコーディオンの部品になる最小の開閉。" h={200}>
        <Disclosure />
      </Item>
      <Item en="Nested Navigation" ja="階層ナビゲーション" desc="選ぶたびに一段下の一覧へ進み、戻るで上へ戻る形。設定画面の基本。" h={220}>
        <NestedNav />
      </Item>
      <Item en="Progressive Disclosure" ja="段階的情報開示" desc="最初は必要な項目だけを見せ、求められた時に次の項目を出す考え方。最初の迷いを減らす。" h={260}>
        <Progressive />
      </Item>
      <Item en="Inline Expansion" ja="インライン展開" desc="別の画面へ移らず、その場で文や項目を伸ばして全体を見せるもの。" h={180}>
        <InlineExpansion />
      </Item>
      <Item en="Hover Reveal" ja="ホバー時表示" desc="乗せた時だけ操作ボタンを出し、ふだんの見た目をすっきり保つもの。" h={240}>
        <HoverReveal />
      </Item>
      <Item en="Peek View" ja="プレビュー表示" desc="開く前に、押している間だけ中身を大きくのぞかせる表示。" h={220}>
        <PeekView />
      </Item>
      <Item en="Expandable Row" ja="展開可能行" desc="表の一行を押すと、その下に詳しい情報が開く形。" h={200}>
        <ExpandableRow />
      </Item>
    </Section>
  );
}
