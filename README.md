# Seigo's Portfolio

吉永 誠悟のポートフォリオサイトです。自己紹介、経歴、制作した4作品の背景・技術選定・課題と解決方法をまとめています。

**公開URL:** https://portfolio-beta-gold-4t2jjvy782.vercel.app

## ページ構成

| ページ | 内容 |
| --- | --- |
| Home | 自己紹介、作品一覧、連絡先 |
| About me | 強み、スキル、将来の目標、受賞・インターン、経歴 |
| 作品ページ | 概要、担当範囲、制作背景、技術選定の理由と構成図、主な機能、課題と解決方法、振り返り |

## 使用技術

- React 19、TypeScript
- Tailwind CSS v4
- Vite 8
- フォント: LINE Seed JP、YakuHanJP
- デザイン: Figma
- ホスティング: Vercel

## 設計のポイント

- 文章とデータは `src/data` に集約し、ページのコンポーネントと分けています
- 共通のUI部品は `src/components/ui` にまとめています
- PCとスマートフォンの両方に対応しています

## セットアップ

必要なもの: Node.js 22、pnpm 11（`.mise.toml` に指定しています）

```bash
git clone https://github.com/Seigo2058/portfolio.git
cd portfolio
pnpm install
pnpm dev      # http://localhost:8443
```

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバー |
| `pnpm build` | 本番ビルド |
| `pnpm preview` | ビルド結果の確認 |

## ディレクトリ構成

```
src/
├── pages/        # Home、About me、作品ページ
├── components/   # レイアウト、UI部品
├── data/         # プロフィールと作品の原稿
├── lib/          # ルーティング
└── assets/       # 画像、動画、構成図
```
