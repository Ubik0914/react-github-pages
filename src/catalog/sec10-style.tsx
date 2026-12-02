"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Hint, Item, Lines, Pic, Section, useDrag } from "./kit";

function Glass() {
  return (
    <div className="uc-blobs relative h-full overflow-hidden">
      <span className="uc-blob" style={{ background: "#f472b6", left: "10%", top: "10%" }} />
      <span className="uc-blob" style={{ background: "#60a5fa", right: "8%", top: "30%", animationDelay: "-3s" }} />
      <span className="uc-blob" style={{ background: "#facc15", left: "35%", bottom: "-10%", animationDelay: "-6s" }} />
      <div className="uc-center">
        <div className="uc-glasscard">
          <p className="text-xs opacity-70">残高</p>
          <p className="text-2xl font-bold">¥128,400</p>
          <p className="mt-3 font-mono text-xs opacity-70">•••• 4821</p>
        </div>
      </div>
    </div>
  );
}

function Neu() {
  const [on, setOn] = useState(false);
  return (
    <div className="uc-neu-bg flex h-full items-center justify-center gap-6">
      <button type="button" className="uc-neu" data-on={on || undefined} onClick={() => setOn((o) => !o)}>
        {on ? "ON" : "OFF"}
      </button>
      <div className="uc-neu-well">
        <span className="uc-neu-knob" style={{ translate: on ? "28px 0" : "0 0" }} />
      </div>
      <Hint>背景と同じ色で、光と影だけで浮き沈みを描く</Hint>
    </div>
  );
}

function Skeuo() {
  const [on, setOn] = useState(true);
  const [vol, setVol] = useState(40);
  const drag = useDrag({
    onMove: (_, dy) => setVol((v) => Math.max(0, Math.min(100, v - dy * 0.05))),
  });
  return (
    <div className="uc-skeuo-bg flex h-full items-center justify-center gap-8">
      <button type="button" className="uc-skeuo-switch" data-on={on || undefined} onClick={() => setOn((o) => !o)} aria-label="電源">
        <span />
      </button>
      <div className="flex flex-col items-center gap-1">
        <div {...drag} className="uc-knob touch-none" style={{ rotate: `${-135 + vol * 2.7}deg` }} role="slider" aria-valuenow={Math.round(vol)}>
          <span />
        </div>
        <span className="font-mono text-[11px] text-stone-600">VOL {Math.round(vol)}</span>
      </div>
      <Hint>実物の質感をまねる。つまみは上下に引いて回す</Hint>
    </div>
  );
}

function SoftUI() {
  const [i, setI] = useState(0);
  return (
    <div className="uc-soft-bg flex h-full flex-col items-center justify-center gap-3 p-4">
      <div className="uc-soft-card">
        <p className="text-sm font-semibold text-slate-700">今日の気分</p>
        <div className="mt-3 flex gap-2">
          {["😌", "🙂", "🤩"].map((e, j) => (
            <button key={e} type="button" className="uc-soft-chip" data-on={i === j || undefined} onClick={() => setI(j)}>
              {e}
            </button>
          ))}
        </div>
      </div>
      <Hint>淡い色、大きな丸み、やわらかい影。押す時もやさしく沈む</Hint>
    </div>
  );
}

function BentoUI() {
  return (
    <div className="grid h-full grid-cols-3 grid-rows-3 gap-2 p-3">
      <div className="uc-bento col-span-2 row-span-2 !items-start !justify-between">
        <span className="text-xs font-semibold">今週の歩数</span>
        <span className="text-3xl font-extrabold tabular-nums">48,210</span>
      </div>
      <div className="uc-bento">
        <span className="text-2xl">☀️</span>
        <span className="text-xs">22°</span>
      </div>
      <div className="uc-bento">
        <span className="uc-pulse" />
        <span className="text-[10px]">心拍 72</span>
      </div>
      <div className="uc-bento col-span-2">
        <Lines n={2} widths={[90, 60]} />
      </div>
      <Pic hue={280} className="uc-bento !p-0" />
      <Hint>ベントーグリッドを使った見た目全体の作風。役割の違う中身を一枚ずつのタイルに収める</Hint>
    </div>
  );
}

function CommandDriven() {
  const [log, setLog] = useState<string[]>(["help と打つと使える命令が出る"]);
  const [v, setV] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [color, setColor] = useState(350);
  function run(cmd: string) {
    const [c, arg] = cmd.trim().split(/\s+/);
    let out = `不明な命令: ${c}`;
    if (c === "help") out = "theme light|dark ／ color <0-360> ／ clear";
    if (c === "theme" && (arg === "light" || arg === "dark")) { setTheme(arg); out = `テーマを ${arg} にしました`; }
    if (c === "color" && arg && !isNaN(+arg)) { setColor(+arg); out = `色を ${arg} にしました`; }
    if (c === "clear") return setLog([]);
    setLog((l) => [...l.slice(-3), `> ${cmd}`, out]);
  }
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="flex flex-1 gap-2">
        <div className="flex-1 rounded-xl p-3 transition-colors duration-500" style={{ background: theme === "dark" ? "#18181b" : "#f4f4f5", color: theme === "dark" ? "#fafafa" : "#18181b" }}>
          <span className="inline-block size-6 rounded-full transition-colors duration-500" style={{ background: `hsl(${color} 80% 55%)` }} />
          <p className="mt-1 text-xs">画面の状態</p>
        </div>
        <div className="uc-term flex-[1.4]">
          {log.map((l, i) => (
            <p key={i + l} className="uc-rise">
              {l}
            </p>
          ))}
        </div>
      </div>
      <input
        className="uc-input font-mono"
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && v && (run(v), setV(""))}
        placeholder="theme dark と打って Enter"
      />
    </div>
  );
}

function Contextual() {
  const [bar, setBar] = useState<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  function check() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !box.current?.contains(sel.anchorNode)) return setBar(null);
    const r = sel.getRangeAt(0).getBoundingClientRect();
    const b = box.current.getBoundingClientRect();
    setBar({ x: r.left + r.width / 2 - b.left, y: r.top - b.top });
  }
  return (
    <div ref={box} className="relative h-full p-4" onPointerUp={() => setTimeout(check)} onKeyUp={check}>
      <p className="select-text text-sm leading-7">
        文字をなぞって選ぶと、その上に書式のボタンが出ます。選んでいない時は何も出ず、必要になった場所にだけ現れるのがコンテキスト依存の UI です。
      </p>
      {bar && (
        <div className="uc-ctxbar ws-glass uc-pop" style={{ left: bar.x, top: bar.y }}>
          {["B", "I", "U", "🔗"].map((x) => (
            <button key={x} type="button" onPointerDown={(e) => e.preventDefault()}>
              {x}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Adaptive() {
  const [mode, setMode] = useState<"auto" | "touch" | "mouse">("auto");
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(pointer: coarse)");
    setCoarse(m.matches);
    const on = () => setCoarse(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  const touch = mode === "touch" || (mode === "auto" && coarse);
  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <div className="flex gap-1 text-xs">
        {(["auto", "touch", "mouse"] as const).map((m) => (
          <button key={m} type="button" className="uc-chip" data-on={mode === m || undefined} onClick={() => setMode(m)}>
            {{ auto: "端末に合わせる", touch: "指", mouse: "マウス" }[m]}
          </button>
        ))}
      </div>
      <p className="text-xs text-[var(--zen-muted)]">今は「{touch ? "指" : "マウス"}」向け：ボタンの大きさと間隔が変わる</p>
      <div className="flex flex-wrap transition-all duration-500" style={{ gap: touch ? 12 : 4 }}>
        {["返信", "転送", "保存", "削除"].map((x) => (
          <button key={x} type="button" className="uc-btn transition-all duration-500" data-tone="plain" style={{ minHeight: touch ? 48 : 28, padding: touch ? "0 20px" : "0 10px", fontSize: touch ? 15 : 12 }}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

function Ambient() {
  const [mode, setMode] = useState<"focus" | "rest" | "alert">("focus");
  const look = { focus: ["#6366f1", "集中"], rest: ["#10b981", "休憩"], alert: ["#f43f5e", "締め切り間近"] }[mode];
  return (
    <div className="relative h-full overflow-hidden">
      <div className="uc-ambient" style={{ "--c": look[0] } as CSSProperties} />
      <div className="relative flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm font-semibold">{look[1]}</p>
        <div className="flex gap-2">
          {(["focus", "rest", "alert"] as const).map((m) => (
            <Btn key={m} onClick={() => setMode(m)}>
              {{ focus: "集中", rest: "休憩", alert: "締め切り" }[m]}
            </Btn>
          ))}
        </div>
        <p className="text-center text-xs text-[var(--zen-muted)]">文字を読まなくても、背景のゆるい光で今の状態が伝わる</p>
      </div>
    </div>
  );
}

function FloatingUI() {
  const [pos, setPos] = useState({ x: 120, y: 110 });
  const base = useRef(pos);
  const box = useRef<HTMLDivElement>(null);
  const drag = useDrag({
    onStart: () => {
      base.current = pos;
    },
    onMove: (dx, dy) => {
      const b = box.current!.getBoundingClientRect();
      setPos({ x: Math.max(20, Math.min(b.width - 20, base.current.x + dx)), y: Math.max(20, Math.min(b.height - 20, base.current.y + dy)) });
    },
  });
  const flip = pos.y < 70;
  const shiftX = Math.max(-pos.x + 70, Math.min((box.current?.clientWidth ?? 300) - pos.x - 70, 0));
  return (
    <div ref={box} className="uc-dashed relative h-full overflow-hidden">
      <div {...drag} className="uc-anchor-dot touch-none" style={{ left: pos.x, top: pos.y }} />
      <div className="uc-float-tip uc-surface" data-flip={flip || undefined} style={{ left: pos.x + shiftX, top: pos.y }}>
        {flip ? "下に回り込んだ" : "上に浮いている"}
      </div>
      <Hint>丸を端まで引くと、浮いた札は画面からはみ出さないように位置を変える</Hint>
    </div>
  );
}

function Layered() {
  const [explode, setExplode] = useState(false);
  const layers = [
    ["背景", 220],
    ["本文", 0],
    ["ツールバー", 40],
    ["モーダル", 330],
  ] as const;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-4" style={{ perspective: 900 }}>
      <div className="relative h-28 w-44 transition-transform duration-700" style={{ transformStyle: "preserve-3d", transform: explode ? "rotateX(55deg) rotateZ(-30deg)" : "none" }}>
        {layers.map(([name, h], i) => (
          <div
            key={name}
            className="absolute inset-0 grid place-items-center rounded-xl border border-white/40 text-xs font-semibold text-white transition-transform duration-700"
            style={{
              background: `hsl(${h} 70% 55% / ${i === 0 ? 1 : 0.85})`,
              transform: explode ? `translateZ(${i * 34}px)` : `scale(${1 - i * 0.12})`,
              transitionDelay: `${i * 60}ms`,
            }}
          >
            {explode && name}
          </div>
        ))}
      </div>
      <Btn onClick={() => setExplode((e) => !e)}>{explode ? "重ねる" : "層を分けて見る"}</Btn>
    </div>
  );
}

function Spatial() {
  const [r, setR] = useState({ x: 0, y: 0 });
  return (
    <div
      className="flex h-full items-center justify-center"
      style={{ perspective: 700 }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        setR({ x: ((e.clientY - b.top) / b.height - 0.5) * -24, y: ((e.clientX - b.left) / b.width - 0.5) * 30 });
      }}
      onPointerLeave={() => setR({ x: 0, y: 0 })}
    >
      <div className="relative h-32 w-48 transition-transform duration-200" style={{ transformStyle: "preserve-3d", transform: `rotateX(${r.x}deg) rotateY(${r.y}deg)` }}>
        <Pic hue={250} className="absolute inset-0 rounded-2xl" style={{ transform: "translateZ(0)" }} />
        <div className="uc-surface absolute left-3 top-3 rounded-lg px-2 py-1 text-[11px]" style={{ transform: "translateZ(40px)" }}>
          奥行き 40
        </div>
        <div className="uc-surface absolute bottom-3 right-3 rounded-lg px-2 py-1 text-[11px]" style={{ transform: "translateZ(80px)" }}>
          奥行き 80
        </div>
      </div>
      <Hint>上で指やマウスを動かす。手前の物ほど大きくずれる</Hint>
    </div>
  );
}

export default function StyleSection() {
  return (
    <Section id="style" no={10} title="Vocabulary for AI" ja="AIに指示するときに便利な用語">
      <Item en="Glassmorphism" ja="グラスモーフィズム" desc="すりガラスのように、後ろをぼかして透かす表現。重なりの前後が分かりやすい。">
        <Glass />
      </Item>
      <Item en="Neumorphism" ja="ニューモーフィズム" desc="背景と同じ色の面を、光と影だけで浮き出させたり沈ませたりする表現。">
        <Neu />
      </Item>
      <Item en="Skeuomorphism" ja="スキューモーフィズム" desc="金属や革など、実物の質感や形をまねて描く表現。">
        <Skeuo />
      </Item>
      <Item en="Soft UI" ja="ソフトUI" desc="淡い色と大きな丸み、やわらかい影で、やさしい印象にまとめた作風。">
        <SoftUI />
      </Item>
      <Item en="Bento UI" ja="ベントーUI" desc="タイルを組んだ弁当箱のような画面づくり全体を指す言葉。" h={240}>
        <BentoUI />
      </Item>
      <Item en="Command-Driven UI" ja="コマンド駆動UI" desc="ボタンを押すより、言葉や命令を打って操作することを中心にした作り。" h={240}>
        <CommandDriven />
      </Item>
      <Item en="Contextual UI" ja="コンテキスト依存UI" desc="今していることに合わせて、必要な操作だけをその場に出す作り。" h={200}>
        <Contextual />
      </Item>
      <Item en="Adaptive UI" ja="適応型UI" desc="端末や使う人の状況に合わせて、見た目や大きさを自動で変える作り。" h={200}>
        <Adaptive />
      </Item>
      <Item en="Ambient UI" ja="アンビエントUI" desc="背景の色や光などで、意識させずに状態を伝える控えめな作り。">
        <Ambient />
      </Item>
      <Item en="Floating UI" ja="フローティングUI" desc="ほかの要素の上に浮かべて置く部品。はみ出さないよう位置を自動で調整する。" h={220}>
        <FloatingUI />
      </Item>
      <Item en="Layered Interface" ja="レイヤー構造UI" desc="背景・本文・操作・モーダルなどを層として重ね、前後の関係で整理した作り。" h={240}>
        <Layered />
      </Item>
      <Item en="Spatial UI" ja="空間UI" desc="奥行きのある空間に物を置くように画面を作る考え方。視点に合わせて物の見え方が変わる。">
        <Spatial />
      </Item>
    </Section>
  );
}
