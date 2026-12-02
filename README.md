# react-github-pages

UI コンポーネントを名前ごとに並べ、どれも触って動く実物で確かめられる一覧。
114 個を 10 の分類に分けている。日本語名が題名で、下の英語名を押すとコピーできる。

公開先: https://ubik0914.github.io/react-github-pages/

## 開発

```bash
npm install
npm run dev
```

`main` に push すると GitHub Actions がビルドし、`gh-pages` ブランチへ置く（`.github/workflows/deploy.yml`）。

## 構成

- Vite + React + TypeScript + Tailwind CSS v4
- `src/catalog/` — 一覧の本体。分類ごとに `sec*.tsx`、共通部品は `kit.tsx`
- `src/App.tsx` — 上のバー（テーマ切り替え・読んだ量の線）と通知
