"use client";

import { useEffect, useRef, useState } from "react";
import { Btn, Hint, Item, Pic, Section } from "./kit";

function Toast() {
  const [list, setList] = useState<{ id: number; text: string; leaving?: boolean }[]>([]);
  const seq = useRef(0);
  const msgs = ["保存しました", "コピーしました", "送信しました", "追加しました"];
  function push() {
    const id = ++seq.current;
    setList((l) => [...l.slice(-2), { id, text: msgs[id % msgs.length] }]);
    window.setTimeout(() => setList((l) => l.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 2200);
    window.setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 2500);
  }
  return (
    <div className="relative h-full">
      <div className="uc-center">
        <Btn tone="accent" onClick={push}>通知を出す</Btn>
      </div>
      <div className="absolute inset-x-0 top-3 flex flex-col items-center gap-2">
        {list.map((t) => (
          <div key={t.id} className="uc-toast ws-glass" data-leaving={t.leaving || undefined}>
            <span className="uc-toast-dot">✓</span>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function Snackbar() {
  const [items, setItems] = useState(["メール 1", "メール 2", "メール 3"]);
  const [bar, setBar] = useState<{ item: string; index: number } | null>(null);
  const t = useRef<number | null>(null);
  function remove(i: number) {
    const item = items[i];
    setItems((x) => x.filter((_, j) => j !== i));
    setBar({ item, index: i });
    if (t.current) clearTimeout(t.current);
    t.current = window.setTimeout(() => setBar(null), 4000);
  }
  return (
    <div className="relative h-full p-3">
      {items.map((it, i) => (
        <div key={it} className="uc-list-row justify-between">
          {it}
          <button type="button" className="text-xs text-[var(--zen-muted)]" onClick={() => remove(i)}>
            アーカイブ
          </button>
        </div>
      ))}
      {items.length === 0 && <p className="text-center text-xs text-[var(--zen-muted)]">空です</p>}
      <div className="uc-snackbar" data-open={bar !== null || undefined}>
        <span>アーカイブしました</span>
        <button
          type="button"
          onClick={() => {
            if (!bar) return;
            setItems((x) => {
              const n = [...x];
              n.splice(bar.index, 0, bar.item);
              return n;
            });
            setBar(null);
          }}
        >
          元に戻す
        </button>
      </div>
    </div>
  );
}

function useLoad(ms = 1400) {
  const [loading, setLoading] = useState(true);
  const [k, setK] = useState(0);
  useEffect(() => {
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), ms);
    return () => window.clearTimeout(t);
  }, [k, ms]);
  return { loading, reload: () => setK((x) => x + 1) };
}

function Skeleton() {
  const { loading, reload } = useLoad();
  return (
    <div className="p-4">
      <div className="flex gap-3">
        {loading ? <span className="uc-skel size-12 shrink-0 rounded-full" /> : <Pic hue={300} className="uc-fade size-12 shrink-0 rounded-full" />}
        <div className="flex-1">
          {loading ? (
            <div className="flex flex-col gap-2 pt-1">
              <span className="uc-skel h-3 w-2/5 rounded" />
              <span className="uc-skel h-3 w-full rounded" />
              <span className="uc-skel h-3 w-4/5 rounded" />
            </div>
          ) : (
            <div className="uc-fade">
              <p className="text-sm font-semibold">佐藤 花子</p>
              <p className="text-sm text-[var(--zen-fg-dim)]">今日は新しい企画の打ち合わせ。楽しみ。</p>
            </div>
          )}
        </div>
      </div>
      <Btn className="mt-4" onClick={reload}>読み込み直す</Btn>
      <Hint>中身の形だけを先に見せ、どこに何が来るかを知らせる</Hint>
    </div>
  );
}

function Shimmer() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-4">
      <div className="uc-shimmer h-20 rounded-xl" />
      <div className="uc-shimmer h-3 w-3/5 rounded" />
      <div className="uc-shimmer h-3 w-4/5 rounded" />
      <Hint>光の帯が流れることで「動いている、待てば来る」と伝える</Hint>
    </div>
  );
}

function Optimistic() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(41);
  const [fail, setFail] = useState(false);
  const [msg, setMsg] = useState("");
  function toggle() {
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    setMsg("送信中…");
    window.setTimeout(() => {
      if (fail) {
        setLiked(!next);
        setCount((c) => c + (next ? -1 : 1));
        setMsg("失敗したので元に戻しました");
      } else setMsg("保存できました");
    }, 1200);
  }
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-4">
      <button type="button" className="uc-like" data-on={liked || undefined} onClick={toggle}>
        <span className="uc-like-heart">♥</span>
        <span className="tabular-nums">{count}</span>
      </button>
      <p key={msg} className="uc-fade h-4 text-xs text-[var(--zen-muted)]">
        {msg}
      </p>
      <label className="flex items-center gap-2 text-xs">
        <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="accent-[var(--zen-accent)]" />
        通信を失敗させる
      </label>
    </div>
  );
}

function EmptyState() {
  const [items, setItems] = useState<string[]>([]);
  return (
    <div className="h-full p-4">
      {items.length === 0 ? (
        <div className="uc-fade flex h-full flex-col items-center justify-center gap-2 text-center">
          <span className="uc-empty-art">☐</span>
          <p className="text-sm font-semibold">まだタスクがありません</p>
          <p className="text-xs text-[var(--zen-muted)]">最初の一つを足してみましょう</p>
          <Btn tone="accent" onClick={() => setItems(["最初のタスク"])}>タスクを追加</Btn>
        </div>
      ) : (
        <div>
          {items.map((it) => (
            <p key={it} className="uc-list-row uc-pop">
              ☐ {it}
            </p>
          ))}
          <Btn className="mt-2" onClick={() => setItems([])}>空に戻す</Btn>
        </div>
      )}
    </div>
  );
}

function ErrorState() {
  const [state, setState] = useState<"error" | "loading" | "ok">("error");
  const [tries, setTries] = useState(0);
  return (
    <div className="uc-center flex-col gap-2 text-center">
      {state === "error" && (
        <div key={tries} className="uc-shake flex flex-col items-center gap-2">
          <span className="uc-err-icon">!</span>
          <p className="text-sm font-semibold">読み込めませんでした</p>
          <p className="text-xs text-[var(--zen-muted)]">通信を確かめて、もう一度試してください</p>
          <Btn
            onClick={() => {
              setState("loading");
              window.setTimeout(() => {
                setTries((t) => t + 1);
                setState(tries >= 1 ? "ok" : "error");
              }, 900);
            }}
          >
            再試行
          </Btn>
        </div>
      )}
      {state === "loading" && <span className="uc-spinner" />}
      {state === "ok" && (
        <div className="uc-pop">
          <p className="text-sm">読み込めました</p>
          <Btn className="mt-2" onClick={() => (setState("error"), setTries(0))}>もう一度</Btn>
        </div>
      )}
    </div>
  );
}

function LoadingState() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="uc-center flex-col gap-3">
      <button
        type="button"
        className="uc-btn uc-loadbtn"
        data-tone="accent"
        data-loading={loading || undefined}
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1800);
        }}
      >
        <span className="uc-spinner uc-spinner-sm" />
        <span>{loading ? "送信中" : "送信する"}</span>
      </button>
      <Hint>待っている間は押せなくし、動いていることを見せる</Hint>
    </div>
  );
}

function SuccessState() {
  const [s, setS] = useState<"idle" | "busy" | "done">("idle");
  return (
    <div className="uc-center">
      <button
        type="button"
        className="uc-success"
        data-state={s}
        onClick={() => {
          if (s !== "idle") return setS("idle");
          setS("busy");
          window.setTimeout(() => setS("done"), 1100);
        }}
      >
        {s === "idle" && "支払う"}
        {s === "busy" && <span className="uc-spinner uc-spinner-sm border-white/40 border-t-white" />}
        {s === "done" && (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="uc-draw" d="m5 12 5 5 9-10" />
          </svg>
        )}
      </button>
    </div>
  );
}

function Progress() {
  const [p, setP] = useState(0);
  const run = useRef<number | null>(null);
  function start() {
    if (run.current) clearInterval(run.current);
    setP(0);
    run.current = window.setInterval(() => {
      setP((x) => {
        const n = Math.min(100, x + Math.random() * 12);
        if (n >= 100 && run.current) clearInterval(run.current);
        return n;
      });
    }, 180);
  }
  useEffect(() => () => {
    if (run.current) clearInterval(run.current);
  }, []);
  const c = 2 * Math.PI * 22;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
      <div className="flex w-full items-center gap-4">
        <div className="uc-bar flex-1">
          <span style={{ width: `${p}%` }} />
        </div>
        <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
          <circle cx="28" cy="28" r="22" stroke="var(--zen-code-bg)" strokeWidth="6" fill="none" />
          <circle cx="28" cy="28" r="22" stroke="var(--zen-accent)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p / 100)} style={{ transition: "stroke-dashoffset 200ms" }} />
        </svg>
        <span className="w-10 text-right text-sm tabular-nums">{Math.round(p)}%</span>
      </div>
      <div className="uc-bar uc-bar-indet w-full">
        <span />
      </div>
      <Btn onClick={start}>アップロード開始</Btn>
    </div>
  );
}

function StatusBadge() {
  const states = [
    ["下書き", "gray"],
    ["審査中", "amber"],
    ["公開中", "green"],
    ["エラー", "red"],
  ] as const;
  const [i, setI] = useState(0);
  return (
    <div className="uc-center flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {states.map(([l, c]) => (
          <span key={l} className="uc-badge" data-c={c}>
            {l}
          </span>
        ))}
      </div>
      <button type="button" className="uc-surface flex items-center gap-3 rounded-xl px-4 py-2" onClick={() => setI((i + 1) % states.length)}>
        記事 A
        <span key={i} className="uc-badge uc-pop" data-c={states[i][1]}>
          {states[i][0]}
        </span>
      </button>
      <Hint>押すと状態が進む</Hint>
    </div>
  );
}

function Pulse() {
  return (
    <div className="uc-center gap-8">
      <span className="flex items-center gap-2 text-sm">
        <span className="uc-pulse" /> 配信中
      </span>
      <span className="relative text-2xl">
        🔔
        <span className="uc-ping" />
      </span>
      <button type="button" className="uc-btn uc-cta-pulse" data-tone="accent">
        今すぐ参加
      </button>
    </div>
  );
}

export default function FeedbackSection() {
  return (
    <Section id="feedback" no={6} title="Feedback & State" ja="フィードバック・状態表現">
      <Item en="Toast Notification" ja="トースト通知" desc="画面の端に少しだけ出て、自動で消える短い知らせ。作業の邪魔をしない。" h={180}>
        <Toast />
      </Item>
      <Item en="Snackbar" ja="スナックバー" desc="下に出る短い知らせで、「元に戻す」など一つだけ操作を持てるもの。" h={220}>
        <Snackbar />
      </Item>
      <Item en="Skeleton Loading" ja="スケルトンローディング" desc="読み込み中に、中身の形だけを灰色で先に見せる表示。待ち時間を短く感じさせる。">
        <Skeleton />
      </Item>
      <Item en="Shimmer Effect" ja="シマーエフェクト" desc="スケルトンの上を光が流れる演出。止まっていないことを伝える。" h={180}>
        <Shimmer />
      </Item>
      <Item en="Optimistic UI" ja="楽観的UI" desc="通信の結果を待たず、成功した前提で先に画面を変える作り。失敗した時だけ元に戻す。">
        <Optimistic />
      </Item>
      <Item en="Empty State" ja="空状態" desc="中身がまだ無い時の画面。何をすればよいかと、そのためのボタンを置く。" h={220}>
        <EmptyState />
      </Item>
      <Item en="Error State" ja="エラー状態" desc="失敗した時の画面。何が起きたか、次に何をすればよいかを伝える。" h={220}>
        <ErrorState />
      </Item>
      <Item en="Loading State" ja="読み込み状態" desc="処理を待っている間の表示。ボタンの中で回る印などで、受け付けたことを示す。" h={170}>
        <LoadingState />
      </Item>
      <Item en="Success State" ja="成功状態" desc="処理が終わったことを、印や色の変化ではっきり知らせる表示。" h={170}>
        <SuccessState />
      </Item>
      <Item en="Progress Indicator" ja="進捗インジケーター" desc="どこまで進んだかを示す棒や輪。終わりが分からない時は流れる棒を使う。">
        <Progress />
      </Item>
      <Item en="Status Badge" ja="ステータスバッジ" desc="状態を短い言葉と色で示す小さな札。一覧でひと目で見分けられる。" h={200}>
        <StatusBadge />
      </Item>
      <Item en="Pulse Animation" ja="パルスアニメーション" desc="脈打つように広がる動き。「今動いている」「ここに注目」を静かに伝える。" h={160}>
        <Pulse />
      </Item>
    </Section>
  );
}
