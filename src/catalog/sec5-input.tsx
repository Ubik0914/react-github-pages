"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Hint, Item, Section, useOutside, vibrate } from "./kit";

const CITIES = ["東京", "東大阪", "東広島", "大阪", "大津", "京都", "神戸", "名古屋", "福岡", "札幌", "仙台", "横浜"];

function Autocomplete() {
  const [v, setV] = useState("");
  const match = v ? CITIES.find((c) => c.startsWith(v) && c !== v) : undefined;
  return (
    <div className="p-4">
      <div className="uc-ac">
        <span className="uc-ac-ghost" aria-hidden>
          {v}
          <span>{match ? match.slice(v.length) : ""}</span>
        </span>
        <input
          className="uc-input w-full"
          value={v}
          placeholder="都市名（例: 東）"
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if ((e.key === "Tab" || e.key === "ArrowRight") && match) {
              e.preventDefault();
              setV(match);
            }
          }}
        />
      </div>
      <Hint>薄い続きが出たら Tab か → で確定</Hint>
    </div>
  );
}

function Combobox() {
  const [v, setV] = useState("");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const ref = useOutside<HTMLDivElement>(open, () => setOpen(false));
  const list = CITIES.filter((c) => c.includes(v)).slice(0, 5);
  return (
    <div className="p-4">
      <div ref={ref} className="relative">
        <div className="flex">
          <input
            className="uc-input w-full rounded-r-none"
            value={v}
            placeholder="選ぶか、打って絞る"
            onFocus={() => setOpen(true)}
            onChange={(e) => (setV(e.target.value), setOpen(true), setSel(0))}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter" && list[sel]) { setV(list[sel]); setOpen(false); }
            }}
          />
          <button type="button" className="uc-input rounded-l-none border-l-0 px-3" onClick={() => setOpen((o) => !o)} aria-label="一覧">
            <span className="uc-chev inline-block" data-open={open || undefined}>
              ⌄
            </span>
          </button>
        </div>
        {open && (
          <div className="uc-dropdown uc-surface uc-pop">
            {list.map((c, i) => (
              <button key={c} type="button" className="uc-menu-item" data-active={i === sel || undefined} onPointerMove={() => setSel(i)} onClick={() => (setV(c), setOpen(false))}>
                {c}
                {c === v && <span className="ml-auto text-[var(--zen-accent)]">✓</span>}
              </button>
            ))}
            {list.length === 0 && <p className="p-2 text-xs text-[var(--zen-muted)]">該当なし</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function MultiSelect() {
  const [sel, setSel] = useState<Set<string>>(() => new Set(["京都"]));
  const opts = ["東京", "京都", "大阪", "福岡", "札幌"];
  return (
    <div className="p-4">
      <p className="mb-2 text-xs">
        <span key={sel.size} className="uc-bump inline-block rounded-full bg-[var(--zen-accent)] px-2 py-0.5 font-bold text-[var(--zen-accent-fg)]">
          {sel.size}
        </span>{" "}
        件選択中
      </p>
      {opts.map((o) => (
        <label key={o} className="uc-list-row cursor-pointer">
          <input
            type="checkbox"
            className="uc-check"
            checked={sel.has(o)}
            onChange={() =>
              setSel((s) => {
                const n = new Set(s);
                if (n.has(o)) n.delete(o);
                else n.add(o);
                return n;
              })
            }
          />
          {o}
        </label>
      ))}
    </div>
  );
}

const SLASH = [
  ["/today", "今日の日付を入れる"],
  ["/todo", "チェックボックスを作る"],
  ["/table", "表を作る"],
  ["/image", "画像を入れる"],
];

function CommandInput() {
  const [v, setV] = useState("");
  const [out, setOut] = useState<string[]>([]);
  const q = v.startsWith("/") ? v : null;
  const list = q !== null ? SLASH.filter(([c]) => c.startsWith(q)) : [];
  function run(c: string) {
    setOut((o) => [...o.slice(-2), `${c} を実行`]);
    setV("");
  }
  return (
    <div className="p-4">
      <div className="relative">
        <input
          className="uc-input w-full font-mono"
          value={v}
          placeholder="/ を打つ"
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && list[0] && run(list[0][0])}
        />
        {list.length > 0 && (
          <div className="uc-dropdown uc-surface uc-pop">
            {list.map(([c, d]) => (
              <button key={c} type="button" className="uc-menu-item" onClick={() => run(c)}>
                <b className="font-mono">{c}</b>
                <span className="text-xs text-[var(--zen-muted)]">{d}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="mt-2">
        {out.map((o, i) => (
          <p key={`${o}${i}`} className="uc-rise text-xs text-[var(--zen-muted)]">
            {o}
          </p>
        ))}
      </div>
    </div>
  );
}

function SearchSuggestion() {
  const [v, setV] = useState("");
  const [focus, setFocus] = useState(false);
  const recent = ["コーヒー 豆", "キーボード"];
  const pool = ["UI デザイン", "UI コンポーネント", "UX とは", "ユーザーテスト", "UI 配色"];
  const sugg = v ? pool.filter((p) => p.toLowerCase().includes(v.toLowerCase())) : [];
  return (
    <div className="p-4">
      <div className="relative">
        <input className="uc-input w-full" placeholder="検索（例: UI）" value={v} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)} onChange={(e) => setV(e.target.value)} />
        {focus && (
          <div className="uc-dropdown uc-surface uc-pop">
            {!v && <p className="px-3 pt-2 text-[10px] font-bold tracking-widest text-[var(--zen-muted)]">最近の検索</p>}
            {(v ? sugg : recent).map((s) => {
              const i = s.toLowerCase().indexOf(v.toLowerCase());
              return (
                <button key={s} type="button" className="uc-menu-item" onClick={() => setV(s)}>
                  <span className="text-[var(--zen-muted)]">{v ? "⌕" : "↺"}</span>
                  {v && i >= 0 ? (
                    <span>
                      {s.slice(0, i)}
                      <b className="text-[var(--zen-accent)]">{s.slice(i, i + v.length)}</b>
                      {s.slice(i + v.length)}
                    </span>
                  ) : (
                    s
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function TokenInput() {
  const [tokens, setTokens] = useState(["yamada@example.com"]);
  const [v, setV] = useState("");
  const [bad, setBad] = useState(false);
  function add() {
    const t = v.trim().replace(/,$/, "");
    if (!t) return;
    if (!/^[^@\s]+@[^@\s]+$/.test(t)) {
      setBad(true);
      setTimeout(() => setBad(false), 400);
      return;
    }
    setTokens((x) => [...x, t]);
    setV("");
  }
  return (
    <div className="p-4">
      <div className="uc-tokenbox" data-bad={bad || undefined}>
        {tokens.map((t, i) => (
          <span key={t + i} className="uc-token uc-pop">
            {t}
            <button type="button" aria-label="消す" onClick={() => setTokens((x) => x.filter((_, j) => j !== i))}>
              ×
            </button>
          </span>
        ))}
        <input
          value={v}
          onChange={(e) => (e.target.value.endsWith(",") ? (setV(e.target.value), setTimeout(add)) : setV(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); add(); }
            if (e.key === "Backspace" && !v) setTokens((x) => x.slice(0, -1));
          }}
          placeholder="宛先を入れて Enter"
          className="min-w-24 flex-1 bg-transparent text-sm outline-none"
        />
      </div>
      <Hint>形の正しい値だけが一つの塊になる。空で ⌫ を押すと最後が消える</Hint>
    </div>
  );
}

function ChipInput() {
  const all = ["デザイン", "開発", "写真", "料理", "旅行", "音楽"];
  const [on, setOn] = useState<Set<string>>(() => new Set(["開発"]));
  return (
    <div className="p-4">
      <div className="flex flex-wrap gap-2">
        {all.map((c) => {
          const a = on.has(c);
          return (
            <button
              key={c}
              type="button"
              className="uc-chip"
              data-on={a || undefined}
              onClick={() =>
                setOn((s) => {
                  const n = new Set(s);
                  if (n.has(c)) n.delete(c);
                  else n.add(c);
                  return n;
                })
              }
            >
              <span className="uc-chip-check">✓</span>
              {c}
            </button>
          );
        })}
      </div>
      <Hint>決まった選択肢を、小さな札を押して選ぶ</Hint>
    </div>
  );
}

function DragDrop() {
  const [boxes, setBoxes] = useState<{ a: string[]; b: string[] }>({ a: ["りんご", "みかん", "ぶどう"], b: [] });
  const [drag, setDrag] = useState<{ item: string; from: "a" | "b"; x: number; y: number } | null>(null);
  const [over, setOver] = useState<"a" | "b" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  function zoneAt(x: number, y: number): "a" | "b" | null {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-zone]");
    return (el?.dataset.zone as "a" | "b") ?? null;
  }
  return (
    <div ref={root} className="relative grid h-full grid-cols-2 gap-3 p-3">
      {(["a", "b"] as const).map((z) => (
        <div key={z} data-zone={z} className="uc-zone" data-over={over === z || undefined}>
          <p className="mb-2 text-xs font-semibold">{z === "a" ? "かご" : "買う"}</p>
          {boxes[z].map((it) => (
            <div
              key={it}
              className="uc-dragitem uc-surface"
              style={{ opacity: drag?.item === it ? 0.3 : 1 }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                const r = root.current!.getBoundingClientRect();
                setDrag({ item: it, from: z, x: e.clientX - r.left, y: e.clientY - r.top });
              }}
              onPointerMove={(e) => {
                if (!drag) return;
                const r = root.current!.getBoundingClientRect();
                setDrag({ ...drag, x: e.clientX - r.left, y: e.clientY - r.top });
                setOver(zoneAt(e.clientX, e.clientY));
              }}
              onPointerUp={(e) => {
                const to = zoneAt(e.clientX, e.clientY);
                if (drag && to && to !== drag.from) {
                  setBoxes((bx) => ({ ...bx, [drag.from]: bx[drag.from].filter((x) => x !== drag.item), [to]: [...bx[to], drag.item] }));
                  vibrate();
                }
                setDrag(null);
                setOver(null);
              }}
            >
              {it}
            </div>
          ))}
        </div>
      ))}
      {drag && (
        <div className="uc-dragghost uc-surface" style={{ left: drag.x, top: drag.y }}>
          {drag.item}
        </div>
      )}
    </div>
  );
}

function DragHandle() {
  const [items, setItems] = useState(["牛乳を買う", "メールを返す", "部屋を片付ける", "本を読む"]);
  const [dragging, setDragging] = useState<number | null>(null);
  const [dy, setDy] = useState(0);
  const start = useRef(0);
  const ROW = 40;
  return (
    <div className="p-3">
      {items.map((it, i) => {
        let shift = 0;
        if (dragging !== null && i !== dragging) {
          const target = Math.max(0, Math.min(items.length - 1, dragging + Math.round(dy / ROW)));
          if (dragging < i && i <= target) shift = -ROW;
          if (dragging > i && i >= target) shift = ROW;
        }
        const me = dragging === i;
        return (
          <div
            key={it}
            className="uc-sortrow uc-surface"
            data-drag={me || undefined}
            style={{ translate: `0 ${me ? dy : shift}px`, transition: me ? "none" : undefined } as CSSProperties}
          >
            <span
              className="uc-handle"
              aria-label="並べ替え"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                start.current = e.clientY;
                setDragging(i);
                vibrate();
              }}
              onPointerMove={(e) => dragging === i && setDy(e.clientY - start.current)}
              onPointerUp={() => {
                if (dragging === null) return;
                const target = Math.max(0, Math.min(items.length - 1, dragging + Math.round(dy / ROW)));
                setItems((x) => {
                  const n = [...x];
                  const [m] = n.splice(dragging, 1);
                  n.splice(target, 0, m);
                  return n;
                });
                setDragging(null);
                setDy(0);
              }}
            >
              ⠿
            </span>
            {it}
          </div>
        );
      })}
      <Hint>左の ⠿ だけがつかめる。ほかの場所はふつうに押せる</Hint>
    </div>
  );
}

function RangeSlider() {
  const [lo, setLo] = useState(2000);
  const [hi, setHi] = useState(7000);
  const max = 10000;
  return (
    <div className="p-5">
      <p className="mb-4 text-center text-sm font-semibold tabular-nums">
        ¥{lo.toLocaleString()} 〜 ¥{hi.toLocaleString()}
      </p>
      <div className="uc-dual">
        <span className="uc-dual-fill" style={{ left: `${(lo / max) * 100}%`, right: `${100 - (hi / max) * 100}%` }} />
        <input type="range" min={0} max={max} step={500} value={lo} onChange={(e) => setLo(Math.min(+e.target.value, hi - 500))} aria-label="下限" />
        <input type="range" min={0} max={max} step={500} value={hi} onChange={(e) => setHi(Math.max(+e.target.value, lo + 500))} aria-label="上限" />
      </div>
    </div>
  );
}

function Stepper() {
  const [n, setN] = useState(1);
  const [dir, setDir] = useState(1);
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 p-4">
      <div className="uc-stepper">
        <button type="button" disabled={n <= 0} onClick={() => (setDir(-1), setN(n - 1))} aria-label="減らす">
          −
        </button>
        <span className="relative w-10 overflow-hidden text-center tabular-nums">
          <span key={n} className={dir > 0 ? "uc-num-up" : "uc-num-down"}>
            {n}
          </span>
        </span>
        <button type="button" disabled={n >= 9} onClick={() => (setDir(1), setN(n + 1))} aria-label="増やす">
          +
        </button>
      </div>
      <div className="flex w-full max-w-64 items-center">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <button type="button" className="uc-step-dot" data-state={s < step ? "done" : s === step ? "now" : undefined} onClick={() => setStep(s)}>
              {s < step ? "✓" : s}
            </button>
            {s < 3 && <span className="uc-step-line" data-done={s < step || undefined} />}
          </div>
        ))}
      </div>
      <Hint>数を一つずつ増減するものと、手順の何段目かを示すものの二種類がある</Hint>
    </div>
  );
}

function ColorPicker() {
  const [h, setH] = useState(340);
  const [l, setL] = useState(55);
  const swatches = [0, 30, 50, 140, 200, 260, 300, 340];
  const color = `hsl(${h} 80% ${l}%)`;
  return (
    <div className="flex h-full items-center gap-4 p-4">
      <div key={color} className="uc-swatch-big uc-bump" style={{ background: color }} />
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {swatches.map((s) => (
            <button key={s} type="button" aria-label={`色相 ${s}`} className="uc-swatch" data-on={s === h || undefined} style={{ background: `hsl(${s} 80% 55%)` }} onClick={() => setH(s)} />
          ))}
        </div>
        <input type="range" min={0} max={359} value={h} onChange={(e) => setH(+e.target.value)} className="uc-hue" aria-label="色相" />
        <input type="range" min={20} max={85} value={l} onChange={(e) => setL(+e.target.value)} className="uc-range" aria-label="明るさ" />
        <code className="text-xs text-[var(--zen-muted)]">{color}</code>
      </div>
    </div>
  );
}

function DateRange() {
  const [a, setA] = useState<number | null>(8);
  const [b, setB] = useState<number | null>(12);
  const [hover, setHover] = useState<number | null>(null);
  const days = 31;
  const offset = 2;
  const end = b ?? (a !== null ? hover : null);
  const lo = a !== null && end !== null ? Math.min(a, end) : a;
  const hi = a !== null && end !== null ? Math.max(a, end) : a;
  function pick(d: number) {
    if (a === null || b !== null) {
      setA(d);
      setB(null);
    } else setB(d);
  }
  return (
    <div className="p-3">
      <p className="mb-2 text-center text-xs font-semibold">
        12月 {lo !== null ? `${lo}日` : ""}
        {hi !== null && hi !== lo ? ` 〜 ${hi}日` : ""}
      </p>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[11px]">
        {["日", "月", "火", "水", "木", "金", "土"].map((d) => (
          <span key={d} className="text-[var(--zen-muted)]">
            {d}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1;
          const inRange = lo !== null && hi !== null && d > lo && d < hi;
          const edge = d === lo || d === hi;
          return (
            <button
              key={d}
              type="button"
              className="uc-day"
              data-range={inRange || undefined}
              data-edge={edge || undefined}
              data-start={d === lo && hi !== lo ? true : undefined}
              data-end={d === hi && hi !== lo ? true : undefined}
              onPointerEnter={() => setHover(d)}
              onClick={() => pick(d)}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function InputSection() {
  return (
    <Section id="input" no={5} title="Input & Selection" ja="入力・選択インタラクション">
      <Item en="Autocomplete" ja="オートコンプリート" desc="打ちかけの文字から続きを予想して、その場で補う入力欄。" h={160}>
        <Autocomplete />
      </Item>
      <Item en="Combobox" ja="コンボボックス" desc="打って絞り込める入力欄と、選択肢の一覧を合わせた部品。" h={260}>
        <Combobox />
      </Item>
      <Item en="Multi-Select" ja="複数選択" desc="一覧から複数を同時に選べる形。選んだ数を見せると迷いにくい。" h={250}>
        <MultiSelect />
      </Item>
      <Item en="Command Input" ja="コマンド入力" desc="「/」など決まった文字で始めると、命令の一覧が出る入力欄。" h={240}>
        <CommandInput />
      </Item>
      <Item en="Search Suggestion" ja="検索候補" desc="検索欄に触れると最近の検索を、打つと一致する候補を出すもの。" h={260}>
        <SearchSuggestion />
      </Item>
      <Item en="Token Input" ja="トークン入力" desc="入れた値を確定ごとに一つの塊にして並べる入力欄。メールの宛先が代表例。" h={180}>
        <TokenInput />
      </Item>
      <Item en="Chip Input" ja="チップ入力" desc="小さな札を押して選んだり外したりする選び方。絞り込みによく使う。" h={170}>
        <ChipInput />
      </Item>
      <Item en="Drag and Drop" ja="ドラッグ＆ドロップ" desc="つかんで運び、別の場所で離して移すこと。置ける場所を光らせて知らせる。">
        <DragDrop />
      </Item>
      <Item en="Drag Handle" ja="ドラッグハンドル" desc="ここをつかめば動かせる、という印の付いた持ち手。ほかの場所の操作とぶつからない。" h={240}>
        <DragHandle />
      </Item>
      <Item en="Range Slider" ja="範囲スライダー" desc="二つのつまみで、下限と上限の間の範囲を選ぶスライダー。" h={150}>
        <RangeSlider />
      </Item>
      <Item en="Stepper" ja="ステッパー" desc="−と＋で数を一つずつ変える部品。手順の何段目かを示す表示も同じ名前で呼ぶ。" h={240}>
        <Stepper />
      </Item>
      <Item en="Color Picker" ja="カラーピッカー" desc="色見本やつまみで色を選ぶ部品。選んだ色をその場で大きく見せる。" h={190}>
        <ColorPicker />
      </Item>
      <Item en="Date Range Picker" ja="日付範囲選択" desc="カレンダーで始まりと終わりの日を押して期間を選ぶ部品。間の日が帯でつながる。" h={260}>
        <DateRange />
      </Item>
    </Section>
  );
}
