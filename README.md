# Seigo's Portfolio

採用担当者やエンジニアの方に、吉永 誠悟の経歴と、制作した4作品の背景・技術選定・課題解決を伝えるポートフォリオサイトです。

- デモURL: https://portfolio-beta-gold-4t2jjvy782.vercel.app

<p align="center"><img src="https://raw.githubusercontent.com/Seigo2058/portfolio/main/src/assets/works/thumbs/allerqual-card.webp" alt="ALLERQUAL" width="410"> <img src="https://raw.githubusercontent.com/Seigo2058/portfolio/main/src/assets/works/thumbs/patto-card.webp" alt="パッと見通学" width="410"> <img src="https://raw.githubusercontent.com/Seigo2058/portfolio/main/src/assets/works/thumbs/higuma-card.webp" alt="となりのデカくて不器用なヤツ" width="410"> <img src="https://raw.githubusercontent.com/Seigo2058/portfolio/main/src/assets/works/thumbs/ebetsu-card.webp" alt="野鳥と暮らす街、江別" width="410"></p>

## 概要・背景

- ターゲット: エンジニア採用の担当者
- 解決する課題: 制作物だけでは伝わりにくい、担当範囲・技術選定の理由・課題への向き合い方をまとめて伝える
- 主な機能:
  - 自己紹介、作品一覧、連絡先
  - 経歴、スキル、受賞・インターン
  - 作品ごとの詳細ページ（構成図、主な機能、振り返り）

## 技術スタック・選定理由

- フロントエンド: React (v19.2)、TypeScript (v5.9) — ページと部品を分けて管理
- スタイリング: Tailwind CSS (v4.2)
- ビルド: Vite (v8.0)
- バックエンド / DB: なし（文章とデータは `src/data` で管理）
- インフラ: Vercel

## 構成図

```mermaid
flowchart LR
  DATA["src/data<br>プロフィール・作品"] --> PAGES["src/pages<br>Home・About me・作品"]
  UI["src/components<br>レイアウト・UI部品"] --> PAGES
  PAGES -->|Viteでビルド| V["Vercel"]
```

## 工夫した点・苦労した点

- 原稿の修正がページのコードに影響しないようにする → 文章とデータを `src/data` に分離
- PCとスマートフォンの両方で読めるようにする → 画面幅に合わせたレイアウトと構成図を用意
- 日本語の約物で文字間が空いて見える → YakuHanJPで約物を半角に

## ローカル起動手順

必要なもの: Node.js 22、pnpm 11

```bash
git clone https://github.com/Seigo2058/portfolio.git
cd portfolio
pnpm install
pnpm dev      # http://localhost:8443
```

## 今後の展望

- 作品の追加と、各作品の更新内容の反映
- 表示速度とアクセシビリティの改善
