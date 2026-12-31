import type { CSSProperties } from "react";
import pattoRoutePoster from "../assets/works/videos/patto-route-poster.webp";
import pattoRouteVideo from "../assets/works/videos/patto-route.mp4";
import pattoSchedulePoster from "../assets/works/videos/patto-schedule-poster.webp";
import pattoScheduleVideo from "../assets/works/videos/patto-schedule.mp4";
import pattoTimetablePoster from "../assets/works/videos/patto-timetable-poster.webp";
import pattoTimetableVideo from "../assets/works/videos/patto-timetable.mp4";
import allerqualBand from "../assets/works/thumbs/allerqual-band.webp";
import allerqualBg from "../assets/works/thumbs/allerqual-bg.webp";
import allerqualCard from "../assets/works/thumbs/allerqual-card.webp";
import pattoBand from "../assets/works/thumbs/patto-band.webp";
import pattoBg from "../assets/works/thumbs/patto-bg.webp";
import pattoCard from "../assets/works/thumbs/patto-card.webp";
import higumaBand from "../assets/works/thumbs/higuma-band.webp";
import higumaBg from "../assets/works/thumbs/higuma-bg.webp";
import higumaCard from "../assets/works/thumbs/higuma-card.webp";
import allerqualCapture from "../assets/works/allerqual-screen-capture.webp";
import higumaHome from "../assets/works/higuma-home.webp";
import ebetsuBand from "../assets/works/thumbs/ebetsu-band.webp";
import ebetsuBg from "../assets/works/thumbs/ebetsu-bg.webp";
import ebetsuCard from "../assets/works/thumbs/ebetsu-card.webp";
import allerqualAllergies from "../assets/works/allerqual-feature-allergies.webp";
import allerqualDetail from "../assets/works/allerqual-feature-detail.webp";
import ebetsuBirds from "../assets/works/ebetsu-feature-birds.webp";
import ebetsuForest from "../assets/works/ebetsu-feature-forest.webp";
import ebetsuHome from "../assets/works/ebetsu-feature-home.webp";
import ebetsuLife from "../assets/works/ebetsu-feature-life.webp";
import higumaCause from "../assets/works/higuma-feature-cause.webp";
import higumaEcology from "../assets/works/higuma-feature-ecology.webp";
import higumaMeasures from "../assets/works/higuma-feature-measures.webp";
import processDesign from "../assets/works/process/design.webp";
import processEmpathy from "../assets/works/process/empathy.webp";
import processIdeate from "../assets/works/process/ideate.webp";
import processMap from "../assets/works/process/map.webp";
import processPersona from "../assets/works/process/persona.webp";
import processPrototype from "../assets/works/process/proto.webp";
import allerqualStackPc from "../assets/works/stack/allerqual-pc.svg";
import allerqualStackSp from "../assets/works/stack/allerqual-sp.svg";
import pattoStackPc from "../assets/works/stack/patto-pc.svg";
import pattoStackSp from "../assets/works/stack/patto-sp.svg";
import higumaStackPc from "../assets/works/stack/higuma-pc.svg";
import higumaStackSp from "../assets/works/stack/higuma-sp.svg";
import ebetsuStackPc from "../assets/works/stack/ebetsu-pc.svg";
import ebetsuStackSp from "../assets/works/stack/ebetsu-sp.svg";
import allerqualBandSp from "../assets/works/thumbs/allerqual-band-sp.webp";
import pattoBandSp from "../assets/works/thumbs/patto-band-sp.webp";

/**
 * Work data. The work page (pages/WorkPage.tsx) is a template driven entirely
 * by `WorkDetail`. Optional sections render only when they contain content.
 */

export type ImageSlot = { src: string; alt: string };

/** Position of an image inside its slot, as % of the slot. */
export type Crop = {
  width?: number;
  height: number;
  left?: number;
  top: number;
};

export type ScreenVideo = { src: string; poster: string };

export type WorkFeature = {
  title: string;
  description: string;
} & (
  | { image: ImageSlot & { crop?: Crop }; video?: never }
  /** A screen recording shown instead of a picture. */
  | { video: ScreenVideo; image?: never }
);

export type ProcessStep = {
  title: string;
  text: string;
  /** Shown whole when it has no `crop`. */
  image: ImageSlot & { crop?: Crop };
};

export type DiagramImage = { src: string; width: number; height: number };

export type WorkDetail = {
  lead: string;
  siteUrl: string;
  githubUrl: string;
  overview: {
    period: string;
    team: { role: string; count: string }[];
    role: string;
    tech: { label: string; items: string[] }[];
  };
  background: string;
  /** 原体験 */
  origin?: string;
  designThinking?: ProcessStep[];
  techReasons: string;
  /** Diagram of how the technologies fit together. */
  stack: { pc: DiagramImage; sp: DiagramImage; alt: string };
  features: WorkFeature[];
  highlights: string;
  challenges?: { title: string; text: string }[];
  /** Embed URL of the final presentation deck. */
  presentation?: { src: string; title: string };
  results?: string;
  retrospective?: { title: string; text: string };
  history: { date: string; text: string }[];
};

/** Colours taken from each product, applied to its list entry and page. */
export type WorkTheme = {
  main: string;
  /** Tags. */
  tagBg: string;
  /** Tag labels and feature numbers. */
  tagText: string;
  /** Rules between sections and around cards. */
  line: string;
  /** Rules around the overview, back button and previous / next cards. */
  border: string;
  /** Card arrows at the first and last card. */
  disabledBg: string;
  disabledLine: string;
};

/** The theme as CSS variables: `--main`, `--tag-bg`, `--line` … */
export function themeStyle(theme: WorkTheme) {
  return {
    "--main": theme.main,
    "--tag-bg": theme.tagBg,
    "--tag-text": theme.tagText,
    "--line": theme.line,
    "--border": theme.border,
    "--disabled-bg": theme.disabledBg,
    "--disabled-line": theme.disabledLine,
  } as CSSProperties;
}

export type Box = { x: number; y: number; width: number; height: number };

/** A background picture and the devices exported in front of it. */
export type Thumbnail = {
  background: string;
  alt: string;
  /** Home list: devices on a 588 × 368 canvas. */
  card: { src: string; box: Box };
  /** Work page band: devices on an 840 × 520 canvas. */
  band: { src: string; box: Box };
  /** Phone arrangement of the band, on a 368 × 264 canvas. Omit to scale `band`. */
  bandSp?: { src: string; box: Box };
};

export type Work = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  theme: WorkTheme;
  thumbnail: Thumbnail;
  /** Aspect ratio of the feature screenshots, as "width / height". */
  featureRatio: string;
  /** Title size on the work page; long titles step down. */
  compactTitle?: boolean;
  detail: WorkDetail;
};

const thumbnails = {
  allerqual: {
    background: allerqualBg,
    card: {
      src: allerqualCard,
      box: { x: 84, y: 44, width: 419, height: 296 },
    },
    band: {
      src: allerqualBand,
      box: { x: -18, y: 0, width: 876, height: 550 },
    },
    bandSp: {
      src: allerqualBandSp,
      box: { x: -8, y: -4, width: 384, height: 288 },
    },
  },
  patto: {
    background: pattoBg,
    card: { src: pattoCard, box: { x: 87, y: 44, width: 412.67, height: 298 } },
    band: { src: pattoBand, box: { x: -18, y: 0, width: 876, height: 550 } },
    bandSp: {
      src: pattoBandSp,
      box: { x: -8, y: -4, width: 384, height: 288 },
    },
  },
  higuma: {
    background: higumaBg,
    card: {
      src: higumaCard,
      box: { x: 76, y: 50, width: 435.67, height: 278.67 },
    },
    band: { src: higumaBand, box: { x: 0, y: 0, width: 840, height: 538 } },
  },
  ebetsu: {
    background: ebetsuBg,
    card: {
      src: ebetsuCard,
      box: { x: 76, y: 50, width: 435.67, height: 278.67 },
    },
    band: { src: ebetsuBand, box: { x: 0, y: 0, width: 840, height: 538 } },
  },
};

function thumbnail(key: keyof typeof thumbnails, alt: string): Thumbnail {
  return { alt, ...thumbnails[key] };
}

export const works: Work[] = [
  {
    slug: "allerqual",
    title: "ALLERQUAL",
    summary:
      "タイの大学との国際コラボレーションで制作した、宗教・食物アレルギー対応の海外の料理がカメラで簡単に確認できるWebアプリ。",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "Gemini API"],
    theme: {
      main: "#e98b00",
      tagBg: "#fff0d8",
      tagText: "#8a4700",
      line: "#efdcc5",
      border: "#d6bda3",
      disabledBg: "#f8ebdd",
      disabledLine: "#efdcc5",
    },
    thumbnail: thumbnail(
      "allerqual",
      "ALLERQUALの撮影画面・ホーム画面・料理詳細画面",
    ),
    featureRatio: "350 / 720",
    detail: {
      lead: "タイの大学(RMUTT)と北海道情報大学の「国際コラボレーション」に参加し、Webサイト開発チームで制作しました。\n宗教・食物アレルギー対応で海外の料理がカメラで簡単に確認できるWebアプリです。",
      siteUrl: "https://iwdc-1-allerqual.vercel.app/",
      githubUrl: "https://github.com/Seigo2058/iWDC-1",
      overview: {
        period: "2週間",
        team: [
          { role: "デザイナー", count: "×2" },
          { role: "エンジニア", count: "×1" },
          { role: "AI開発エンジニア", count: "×1" },
        ],
        role: "企画・要件定義・技術選定・コーディング",
        tech: [
          {
            label: "アプリ側",
            items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
          },
          { label: "AI側", items: ["Python", "FastAPI", "Gemini API"] },
          { label: "DB", items: ["Supabase", "ChromaDB"] },
          { label: "インフラ", items: ["Vercel", "Render"] },
          { label: "デザイン", items: ["Figma", "Illustrator"] },
        ],
      },
      background:
        "ワークショップのテーマは「ツーリズム」で、観光で発生する問題を解決する課題でした。食物アレルギーや宗教上の理由で食べられない食材がある人が、現地語のメニュー表や看板しかないレストランでも、食べたい料理を安心して選べるようにすることを目指して開発しました。",
      origin:
        "北海道情報大学にタイの学生が訪れてワークショップを行った際、大学の食堂で昼食を注文する場面がありました。メニューは日本語と料理のサンプル写真だけで材料や味付けがわからないため、私たちがタイの学生に料理の内容を説明していました。そこで、外国にいるときに、料理の名前や写真だけでは何が入っているのかわからないことが多いと気づき、この課題を解決するWebアプリを制作することにしました。",
      designThinking: [
        {
          title: "共感(Empathize)",
          text: "原体験をもとに、現地の観光客へのインタビュー項目を考えました。あわせて、自分たちの体験の振り返りと、インターネットでの情報収集も行いました。",
          image: {
            src: processEmpathy,
            alt: "インタビュー項目を整理した付箋ボード",
            crop: { width: 123.86, height: 110.42, left: -8.81, top: -5.64 },
          },
        },
        {
          title: "定義(Define)：ペルソナ",
          text: "ペルソナを「旅行先のレストランでハラールや子どものアレルギーを避けた料理を選べるかが不安なソムチャイさん」にしました。このペルソナが「言語の壁に悩まされることなく、アレルゲン情報や子ども向けかといった情報を、得られるようにするには？」を目標として定義しました。",
          image: {
            src: processPersona,
            alt: "ペルソナと課題をまとめた資料",
            crop: { width: 125.13, height: 128.8, left: -8.32, top: -20.4 },
          },
        },
        {
          title: "定義(Define)：共感マップ",
          text: "共感マップでは、「写真や母国語の説明がなく選べない」「店員の呼び方がわからず緊張する」などの声を整理しました。アレルギーや宗教上食べられない物への不安が大きな悩みで、内容を理解して安心して注文したいというニーズがわかりました。",
          image: {
            src: processMap,
            alt: "共感マップ",
            crop: { width: 121.05, height: 124.6, left: -10.59, top: -14.97 },
          },
        },
        {
          title: "概念化・アイデア出し(Ideate)",
          text: "定義された課題をもとに、ユーザーの不安を解消する機能や、UI・UXの観点で必要な要素を議論しました。出たアイデアを「実現可能か不可能か・必要性の高さと低さ」で、4象限マトリクスに分類しました。その後、採用したアイデアたちを1つのアプリの機能として、まとめる作業をしました。",
          image: {
            src: processIdeate,
            alt: "アイデアを分類した4象限マトリクス",
            crop: { width: 122.44, height: 109.15, left: -14.01, top: -4.51 },
          },
        },
        {
          title: "情報設計・技術選定(Design)",
          text: "出たアイデアを形にするため、サイトの構成と画面の流れをホワイトボードで整理しました。料理の写真をOCRで読み取り、RAGとLLMで情報を返す仕組みや、Next.js・Supabaseなどの技術構成と役割分担も決め、試作の土台にしました。",
          image: {
            src: processDesign,
            alt: "サイト構成・画面の流れ・技術構成を書いた3枚のホワイトボード",
          },
        },
        {
          title: "試作(Prototype)",
          text: "決めた機能をもとにデザインチームがワイヤーフレームを制作しました。私を含めたエンジニアチームはそれぞれの機能が具体的に必要な技術を調査し、要件定義を行いました。",
          image: {
            src: processPrototype,
            alt: "画面のサンプルとワイヤーフレーム",
            crop: { width: 133.61, height: 119.1, left: -19.72, top: -9.51 },
          },
        },
      ],
      techReasons:
        "主な要件は、「ユーザーの情報をもとにサイトの内容を動的に変えられること」「料理の情報を保存するためにデータベースが必要なこと」「開発期間が短いため比較的開発しやすい言語でWebアプリで作ること」の3点でした。そこで、以前に使った経験のあるReactベースのフレームワーク、Next.jsを採用しました。データベースは、PostgreSQLで環境構築が容易なSupabaseを選び、ホスティングは、Next.jsとの親和性が高いVercelを採用しました。",
      stack: {
        pc: { src: allerqualStackPc, width: 792, height: 372 },
        sp: { src: allerqualStackSp, width: 342, height: 702 },
        alt: "ALLERQUALの構成図。アプリ側(Next.js・React・TypeScript・Tailwind、Vercelで稼働)からAI側(FastAPI・Python、Renderで稼働)へ写真を送信し、AI側はGemini APIで写真から料理名を判別する。DB(Supabase・PostgreSQL)を料理名で照合して料理データを受け取り、結果をアプリ側に表示する。",
      },
      features: [
        {
          title: "撮影画面",
          description:
            "現地の言語で書かれたメニュー表や看板を、アプリ内のカメラ機能で撮影します。",
          image: {
            src: allerqualCapture,
            alt: "ALLERQUALの撮影画面",
            crop: { height: 106.14, top: -4.42 },
          },
        },
        {
          title: "アレルギー選択画面",
          description:
            "自分が持つアレルギー・宗教上の理由で食べられない食材を選択できます。",
          image: {
            src: allerqualAllergies,
            alt: "ALLERQUALのアレルギー選択画面",
            crop: { height: 287.72, top: -4.41 },
          },
        },
        {
          title: "料理詳細画面",
          description:
            "画像から料理名を判別したあと、料理の詳細を閲覧できます。",
          image: {
            src: allerqualDetail,
            alt: "ALLERQUALの料理詳細画面",
            crop: { height: 106.89, top: -4.48 },
          },
        },
      ],
      highlights:
        "撮影画面を使いやすい動作にするために工夫しました。撮影した画像をスムーズに切り抜いて、送信できるように、直感的な操作感を実現しました。",
      challenges: [
        {
          title: "切り抜きの操作感",
          text: "撮影した画像を切り抜く際の要素の挙動とタッチ操作が、なかなか納得のいく形になりませんでした。AIを活用しつつ、細かいスタイルの変更とプログラムを調整して完成させました。",
        },
        {
          title: "データの送信",
          text: "撮影した画像をそのまま送信すると、画像のフォーマットが原因でシステム側の処理に問題が発生しました。そこで、撮影時にJPEG形式かつ1MB以内に変換してから送信するようにしました。",
        },
      ],
      history: [
        { date: "2026年8月19日〜8月29日", text: "ワークショップ前半(北海道)" },
        { date: "2026年9月6日〜9月16日", text: "ワークショップ後半(タイ)" },
        {
          date: "2026年10月〜12月",
          text: "機能の更新(ログイン機能の実装とマイページの追加)・UI・UXデザインの修正",
        },
      ],
    },
  },
  {
    slug: "patto-tsugaku",
    title: "パッと見通学",
    summary:
      "大学生の毎日異なる通学時間に合わせて、交通機関のルートと時間を表示できる、大学生のための交通系アプリ。",
    tags: ["Next.js", "Tailwind CSS", "Firebase", "TransitAPI"],
    theme: {
      main: "#3f7212",
      tagBg: "#ecfadd",
      tagText: "#3a6a10",
      line: "#dbe8cd",
      border: "#b9cfa3",
      disabledBg: "#e3eade",
      disabledLine: "#d4dfcb",
    },
    thumbnail: thumbnail(
      "patto",
      "パッと見通学 の時間割画面・ホーム画面・時刻表画面",
    ),
    featureRatio: "350 / 760",
    detail: {
      lead: "大学の授業で制作したWebアプリ",
      siteUrl: "https://pattomi-tsugaku.vercel.app/",
      githubUrl: "https://github.com/Seigo2058/pattomi-tsugaku",
      overview: {
        period: "4ヶ月",
        team: [
          { role: "デザイナー", count: "×2" },
          { role: "エンジニア", count: "×2" },
        ],
        role: "企画・技術選定・要件定義・コーディング",
        tech: [
          {
            label: "システム",
            items: [
              "Next.js",
              "Tailwind CSS",
              "Firebase",
              "Vercel",
              "TransitAPI",
            ],
          },
          { label: "デザイン", items: ["Figma"] },
        ],
      },
      background:
        "大学生は授業が入るコマによって通学時間が違い、変則的な予定も入りやすいため、毎日の通学で使うJRやバスの時間を全て記憶できません。特に北海道情報大学は、本数の限られたバスでの通学が必須なため、授業に合わせて通学時間を確認する必要があります。",
      techReasons:
        "Webアプリの開発が前提だったため、いくつかのフレームワークを候補に挙げました。開発期間が短いことから、構築が簡単に完了するVercelと、相性の良いNext.jsを採用しました。また、Tailwind CSSは、Next.jsのメリットであるServer Componentsと相性が良いため採用しました。\nまた、TransitAPIが大学近郊の一部の交通機関に対応していないため、自力で集めた時刻表や停留所のデータを置く場所が必要でした。開発期間が短かったことから、サーバー側のAPIを作らずにブラウザから直接データを読み込めるCloud Firestoreを採用しました。",
      stack: {
        pc: { src: pattoStackPc, width: 792, height: 268 },
        sp: { src: pattoStackSp, width: 342, height: 656 },
        alt: "パッと見通学の構成図。アプリ側(Next.js・React・TypeScript・Tailwind、Vercelで稼働)が、DB(Cloud Firestore)から時刻表・停留所・時限のデータを読み込み、外部APIのTransitAPIで乗換経路を検索して経路の候補を受け取る。",
      },
      features: [
        {
          title: "時間割からのルート計算",
          description: "時間割を入力すると、自動で毎日の通学時間が計算されます。",
          video: { src: pattoScheduleVideo, poster: pattoSchedulePoster },
        },
        {
          title: "ルートの検索・登録",
          description: "乗り場と行き先の駅や停留所を選択してルートを検索・Myルート登録できます。",
          video: { src: pattoRouteVideo, poster: pattoRoutePoster },
        },
        {
          title: "時刻表の表示・登録",
          description: "駅や停留所と路線名を選択して、時刻表を表示・Myルート登録できます。",
          video: { src: pattoTimetableVideo, poster: pattoTimetablePoster },
        },
      ],
      highlights:
        "既存の乗換アプリでは設定することが難しい、時間割に基づいたルート登録を主な機能として実装しました。ホーム画面では、登録した時間割やMyルート・時刻表を一覧で確認できるようにし、新たに検索する必要をなくしました。",
      challenges: [
        {
          title: "外部API制約への対処",
          text: "全国の交通機関の情報を無料で取得できる外部API、TransitAPIを採用しましたが、情報大近郊の交通機関すべてには対応していませんでした。そこで、北海道情報大学周辺の駅や停留所・時刻表の情報を自力で集めました。",
        },
        {
          title: "データの統合とルートの表示",
          text: "TransitAPIと自力で集めた交通情報をバックエンド上で統合し、矛盾がない形でルートを表示させるためのロジック設計に苦労しました。",
        },
      ],
      results: "アプリの完成度から、2026年度のゼミ紹介資料に掲載されました。",
      retrospective: {
        title: "振り返り",
        text: "短期間の開発だったため、AIに頼りきりな開発になってしまいました。一方で、初めてのアプリ開発ながら、開発方法を学びながらNext.jsからデータベースを使っての一連のアプリ開発を学ぶことができました。",
      },
      history: [
        { date: "2026年4月", text: "企画→情報収集→要件定義" },
        { date: "2026年5月", text: "デザイン開始" },
        { date: "2026年6月", text: "コーディング開始" },
        { date: "2026年7月", text: "完成" },
      ],
    },
  },
  {
    slug: "higuma",
    title: "となりのデカくて不器用なヤツ",
    summary:
      "ヒグマの正しい生態とヒグマ問題が起こっている原因を「キャッチーなイラスト」と「インタラクティブな解説」でわかりやすく理解できるWebサイト。",
    tags: ["HTML", "SCSS", "JavaScript", "GSAP", "p5.js"],
    theme: {
      main: "#90653a",
      tagBg: "#f6ebdf",
      tagText: "#6b4520",
      line: "#e6dacd",
      border: "#cbb59d",
      disabledBg: "#eee8e3",
      disabledLine: "#e5dcd3",
    },
    thumbnail: thumbnail("higuma", "となりのデカくて不器用なヤツ のトップ画面"),
    featureRatio: "554 / 312",
    compactTitle: true,
    detail: {
      lead: "Webデザインコンテスト フリー部門優秀賞。ヒグマの生態をインタラクティブに解説するWebサイト。",
      siteUrl: "https://seigo2058.github.io/webcon/",
      githubUrl: "https://github.com/Seigo2058/webcon",
      overview: {
        period: "5ヶ月",
        team: [
          { role: "デザイナー", count: "×1" },
          { role: "エンジニア", count: "×1" },
        ],
        role: "企画・調査・原稿・技術選定・コーディング",
        tech: [
          {
            label: "システム",
            items: ["HTML", "CSS(SCSS)", "JavaScript(GSAP, p5.js)"],
          },
          {
            label: "デザイン",
            items: ["Figma", "Illustrator", "After Effects"],
          },
        ],
      },
      background:
        "昨今のニュースでヒグマの問題個体が取り沙汰される中、ニュースやSNSの断片的な情報を受け取ってヒグマに対する極端な認識を若者が持っていることに問題意識を感じました。ヒグマの正しい生態やヒグマ問題個体が発生する根本的な原因を、正しくわかりやすく説明するために制作しました。",
      techReasons:
        "インタラクティブなWebサイトを作るにあたって、ストレスなく読みやすいアニメーションや視覚的な面白さが重要だと考えました。そこで、GSAPとp5.jsといったアニメーション特化のJavaScriptライブラリを導入し、表現の幅を増やしました。",
      stack: {
        pc: { src: higumaStackPc, width: 792, height: 268 },
        sp: { src: higumaStackSp, width: 342, height: 664 },
        alt: "となりのデカくて不器用なヤツの構成図。開発時にSass(SCSS)で書いたスタイルをCSSに変換し、HTML・CSS・JavaScriptをブラウザで表示する。GSAP(スクロール演出)、p5.js(背景アニメーション)、jQuery(アコーディオン)はCDNで読み込み、GitHub Pagesで公開している。",
      },
      features: [
        {
          title: "ホーム",
          description:
            "ニュースだけでは見えないヒグマの本当の姿を、イラストで伝える最初の画面です。",
          image: {
            src: higumaHome,
            alt: "となりのデカくて不器用なヤツ のトップ画面",
          },
        },
        {
          title: "ヒグマの生態",
          description:
            "ヒグマの生態をBento UIでインタラクティブに解説しています。",
          image: { src: higumaEcology, alt: "ヒグマの生態を解説するBento UI" },
        },
        {
          title: "問題の原因",
          description:
            "ヒグマ問題の原因をビジュアルとアコーディオンパネルで解説しています。",
          image: { src: higumaCause, alt: "ヒグマ問題の原因を解説するパネル" },
        },
        {
          title: "私たちにできる対策",
          description:
            "私たちにできるヒグマ対策をインタラクティブに解説しています。",
          image: { src: higumaMeasures, alt: "ヒグマ対策を解説するセクション" },
        },
      ],
      highlights:
        "既存の記事や動画は正確な情報がまとめられているものの、専門的な知識を含み、問題に関心がある人しか見ない状況になっています。そこで、イラストやインタラクティブ要素を多く使い、心理的なハードルを下げて学べることを重視しました。",
      challenges: [
        {
          title: "専門的な資料の原稿化",
          text: "北海道庁のヒグマ管理計画や学術論文を、正しく読みやすい構成に落とし込む過程に最も苦労しました。ヒグマに関する専門的な知識が不足していたため、書籍や自治体の資料、論文を読み込んで理解を深めました。その上で、ヒグマの生態と北海道が置かれている現状を体系的に理解できるように原稿を構成しました。",
        },
        {
          title: "アニメーションの制御",
          text: "技術面では、p5.jsのアニメーションを思い通りに発火させ、スムーズな動作を実現することに苦労しました。特に、アニメーションの発火位置やスクロールする長さの調整が難しい部分でした。",
        },
      ],
      results:
        "北海道情報大学Webデザインコンテスト2026で優秀賞を受賞しました。",
      retrospective: {
        title: "振り返りと今後の改善点",
        text: "ヒグマに関する膨大な資料を集約し、イラストを交えた読みやすい構成にできました。一方で、UI・UXの面でのわかりやすさや操作感には、まだ完成度を高められる部分が多いと感じています。今後は、完了していないレスポンシブ・スマホ版への対応と、さらに詳しく解説する子ページの開発を進めたいです。",
      },
      history: [
        { date: "2026年1月〜3月", text: "企画・調査・原稿" },
        { date: "2026年3月〜4月", text: "デザイン" },
        { date: "2026年5月", text: "コーディング" },
      ],
    },
  },
  {
    slug: "ebetsu",
    title: "野鳥と暮らす街、江別",
    summary:
      "野鳥が好きな人のために江別市への移住を提案するWebサイト。独自に撮影した野鳥の写真を使用し、なぜ江別市なのかを多面的に解説します。",
    tags: ["HTML", "CSS", "JavaScript", "GSAP", "Slick.js"],
    theme: {
      main: "#50772e",
      tagBg: "#eaf2e1",
      tagText: "#3c5b20",
      line: "#d9e2cf",
      border: "#b5c5a3",
      disabledBg: "#e6ebe1",
      disabledLine: "#d8e0d1",
    },
    thumbnail: thumbnail("ebetsu", "野鳥と暮らす街、江別 のトップ画面"),
    featureRatio: "554 / 312",
    detail: {
      lead: "大学の授業「Web制作プロジェクト」で制作しました。セカンドライフの移住先を探す、野鳥好きのシニア層に向けて、江別市への移住を提案します。",
      siteUrl: "https://seigo2058.github.io/EbetsuWithBird/",
      githubUrl: "https://github.com/Seigo2058/EbetsuWithBird",
      overview: {
        period: "3ヶ月",
        team: [
          { role: "デザイナー", count: "×1" },
          { role: "エンジニア", count: "×1" },
          { role: "撮影担当", count: "×1" },
        ],
        role: "企画・技術選定・要件定義・コーディング",
        tech: [
          {
            label: "システム",
            items: ["HTML", "CSS", "JavaScript(GSAP, Slick.js)"],
          },
          { label: "デザイン", items: ["Figma", "Illustrator", "Photoshop"] },
        ],
      },
      background:
        "江別市への移住を促進するアイデアを見つけてWebサイトを制作するという授業でした。江別市にある野幌森林公園は豊かな自然があり、シマエナガやシジュウカラなど人気のある野鳥が数多く生息しています。野鳥観察の趣味を生活の一部に取り入れた暮らしを提案しています。",
      techReasons:
        "保守を考慮しない静的なWebサイトの構築だったため、プレーンなHTML・CSS・JavaScriptで開発しました。画像のスライドショーにはSlick.jsを、要素が固定されるスクロールアニメーションにはGSAPを採用しました。",
      stack: {
        pc: { src: ebetsuStackPc, width: 792, height: 268 },
        sp: { src: ebetsuStackSp, width: 342, height: 392 },
        alt: "野鳥と暮らす街、江別の構成図。HTML・CSS・JavaScriptを基本に、画像のスライドショーにSlick.js(jQueryプラグイン)、画面を固定するスクロールアニメーションにGSAPのScrollTriggerを使い、GitHub Pagesで公開している。",
      },
      features: [
        {
          title: "ホーム",
          description:
            "江別が野鳥の趣味に最適な理由と、住みやすい理由を解説します。",
          image: { src: ebetsuHome, alt: "野鳥と暮らす街、江別 のホーム画面" },
        },
        {
          title: "野幌森林公園ページ",
          description:
            "野幌森林公園の魅力を周辺施設や散策コースを用いて解説します。",
          image: {
            src: ebetsuForest,
            alt: "野鳥と暮らす街、江別 の野幌森林公園ページ",
          },
        },
        {
          title: "江別で暮らすページ",
          description:
            "自然に近く、都会と同じような生活を送れる江別の良さを解説します。",
          image: {
            src: ebetsuLife,
            alt: "野鳥と暮らす街、江別 の江別で暮らすページ",
          },
        },
        {
          title: "野鳥紹介ページ",
          description: "野幌森林公園に住む野鳥たちを一覧で紹介します。",
          image: {
            src: ebetsuBirds,
            alt: "野鳥と暮らす街、江別 の野鳥紹介ページ",
          },
        },
      ],
      highlights:
        "ターゲットは、東京で定年退職を控え、セカンドライフを過ごす移住先を探している方々です。50代の年齢層に合わせて、落ち着いたデザインやアニメーションを選択しました。",
      challenges: [
        {
          title: "スライドショーの実装",
          text: "Slick.jsでスライドショーのアニメーションを作成しましたが、最初はまったく意図した動作にならず、修正に苦労しました。中心の写真が大きくなり、左から右へ野鳥の写真が順番に流れるアニメーションがスムーズに動作するようコードを調整しました。",
        },
      ],
      presentation: {
        src: "https://www.canva.com/design/DAHfNdozbUQ/M_ywvJDj4Y1chGbFsqfosQ/view?embed",
        title: "野鳥と暮らす街、江別の最終プレゼン資料",
      },
      retrospective: {
        title: "振り返り",
        text: "江別市の職員さんから「江別市の現状」を聞き、実際に効果が見込めるアイデアをサイトに落とし込む過程を初めて経験しました。ただ単に、見た目を作ってコードに起こすだけでなく、ペルソナに沿ったデザイン、動線設計を考える過程がやりがいがあって面白かったです。",
      },
      history: [
        { date: "2025年9月", text: "制作開始" },
        { date: "2025年10月", text: "アイデア・企画" },
        { date: "2025年11月〜12月", text: "デザイン" },
        { date: "2026年1月", text: "コーディング" },
      ],
    },
  },
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}

/** Previous / next works in list order (undefined at either end). */
export function getAdjacentWorks(slug: string) {
  const index = works.findIndex((work) => work.slug === slug);
  return {
    prev: works[index - 1] as Work | undefined,
    next: works[index + 1] as Work | undefined,
  };
}
