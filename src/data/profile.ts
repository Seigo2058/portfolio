import cyclingPhoto from "../assets/about/cycling.webp";
import fishingPhoto from "../assets/about/fishing.webp";
import hikingPhoto from "../assets/about/hiking.webp";
import workingPhoto from "../assets/about/working.webp";
import baseballHobby from "../assets/about/hobby/baseball.webp";
import climbingHobby from "../assets/about/hobby/climbing.webp";
import cyclingHobby from "../assets/about/hobby/cycling.webp";
import skiingHobby from "../assets/about/hobby/skiing.webp";
import university1 from "../assets/about/timeline/university-1.webp";
import university2 from "../assets/about/timeline/university-2.webp";
import rpg1 from "../assets/about/timeline/rpg-1.webp";
import rpg2 from "../assets/about/timeline/rpg-2.webp";
import malaysia1 from "../assets/about/timeline/malaysia-1.webp";
import malaysia2 from "../assets/about/timeline/malaysia-2.webp";
import spKoken1 from "../assets/about/timeline/sp-koken-1.webp";
import spKoken2 from "../assets/about/timeline/sp-koken-2.webp";
import thailand1 from "../assets/about/timeline/thailand-1.webp";
import thailand2 from "../assets/about/timeline/thailand-2.webp";
import taiwan1 from "../assets/about/timeline/taiwan-1.webp";
import taiwan2 from "../assets/about/timeline/taiwan-2.webp";
import smf1 from "../assets/about/timeline/smf-1.webp";
import smf2 from "../assets/about/timeline/smf-2.webp";
import type { Slide } from "../components/ui/Slideshow";

type Photo = { src: string; alt: string };

export const profile = {
  siteName: "Seigo's Portfolio",
  nameJa: "吉永 誠悟",
  nameEn: "Seigo Yoshinaga",
  role: "Webアプリケーションエンジニア",
  affiliation: "北海道情報大学 情報メディア学部 情報メディア学科",
  laboratory: "安田研究室 21期生",
  graduation: "2028年卒業予定",
  strengths: "ディレクション力・マネジメント力・リサーチ力・リーダーシップ",
  intro:
    "WebサイトやWebアプリ開発が好きです。大学でデザインからバックエンドまで学び、インターンでマーケティングを学びました。ただ開発するだけでなく、なぜ必要なのかをペルソナや要件定義から考えて開発できます。",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Next.js",
    "GSAP",
    "p5.js",
    "C++",
    "Astro",
    "Python",
    "PHP",
  ],
  github: "https://github.com/Seigo2058",
  facebook: "https://www.facebook.com/profile.php?id=100045747380948",
  email: "s2421218@s.do-johodai.ac.jp",
};

/** Portrait on the About page. */
export const aboutPhoto: Slide = {
  src: workingPhoto,
  alt: "カフェでノートPCに向かって作業する吉永誠悟",
  position: "40% center",
};

/** Hero slideshow photos, in display order. `position` keeps the subject in frame when cropped. */
export const heroPhotos: Slide[] = [
  {
    src: workingPhoto,
    alt: "カフェでノートPCに向かって作業する吉永誠悟",
    position: "40% center",
  },
  {
    src: hikingPhoto,
    alt: "山頂で湖を背にピースする吉永誠悟",
    position: "center 65%",
  },
  {
    src: cyclingPhoto,
    alt: "湖畔でロードバイクと並ぶ吉永誠悟",
    position: "25% center",
  },
  {
    src: fishingPhoto,
    alt: "釣った魚を掲げる吉永誠悟",
    position: "center 30%",
  },
];

/** Skill levels, lowest first: level 1 is `skillLevels[0]`. */
export const skillLevels = [
  "学習中",
  "授業で使用",
  "基本的な文法",
  "自由に設計",
];

export type Skill = { name: string; level: 1 | 2 | 3 | 4 };

const skills: Skill[] = [
  { name: "HTML", level: 4 },
  { name: "CSS", level: 4 },
  { name: "JavaScript", level: 3 },
  { name: "C++", level: 2 },
  { name: "Python", level: 2 },
  { name: "PHP", level: 2 },
  { name: "Next.js", level: 1 },
  { name: "Astro", level: 1 },
];

const hobbyPhotos: Photo[] = [
  { src: climbingHobby, alt: "登山で訪れた山頂からの眺め" },
  { src: cyclingHobby, alt: "湖畔に停めたロードバイク" },
  { src: skiingHobby, alt: "スキー場のゲレンデと雪をかぶった山" },
  { src: baseballHobby, alt: "野球場のスタンドから見た試合" },
];

export const aboutProfile = {
  title: "Webアプリケーションエンジニア志望",
  belong: [
    { term: "大学", value: "北海道情報大学 情報メディア学部 情報メディア学科" },
    { term: "研究室", value: "安田研究室 21期生" },
    { term: "卒業予定", value: "2028年" },
  ],
  strength: [
    "私の強みはコーディングに留まらない幅広い経験です。Webデザインコンテストや国際コラボレーション、ゼミのプロジェクトにエンジニアとして参加してきました。WebサイトやWebアプリケーションのチーム開発経験があるだけでなく、基本的なデザインやマーケティングの知識を活かして、課題を多面的に捉えて解決してきた経験があります。",
    "例えば、株式会社ルック・ヒライ様と行った「居酒屋 瑠玖」様のWebサイトリニューアルでは、課題の洗い出し、目的の整理からデザイン・コーディング、SEO対策までの工程を学生2名で行いました。",
  ],
  skills,
  libraries: ["GSAP", "p5.js", "Slick.js"],
  goal: "地元北海道の中小企業を支援するFDEを目指しています。そのために、エンジニアとしての幅広い知識と、根本的な課題を見つけて解決する能力を伸ばしたいです。",
  awards: [
    { date: "2026年4月〜", text: "株式会社エレメント Webエンジニアインターン" },
    { date: "2026年6月", text: "学内Webデザインコンテスト 優秀賞" },
    { date: "2026年9月", text: "SAPPORO IT CAMP 2026 準優勝" },
    { date: "2026年10月", text: "SMFコトバワークショップ2026 個人賞1位" },
  ],
  hobby: "登山・サイクリング・スキー・野球観戦",
  hobbyPhotos,
};

export type TimelineTag =
  | "大学"
  | "学外"
  | "プロジェクト"
  | "イベント"
  | "海外"
  | "インターン";

/** List 大学 / 学外 first in `tags`. URLs in `detail` become links. */
export type TimelineItem = {
  date: string;
  text: string;
  tags: TimelineTag[];
  detail: string;
  photos?: Photo[];
  /** Embed URL of a slide deck, shown as wide as two photos. */
  slides?: { src: string; title: string };
};

/** Oldest first. */
export const timeline: TimelineItem[] = [
  {
    date: "2020年3月〜6月",
    text: "プログラミングスクール「SUNABACO 江別」でHTML・CSS・JavaScript・Pythonの基礎に触れる",
    tags: ["学外"],
    detail:
      "現役のエンジニアさんから、Webの仕組みやプログラミング言語とは何か、といった基礎知識からHTML・CSS・JavaScript(jQuery)・Pythonの基礎的な文法を学び、実際のサイト制作を人生で初めて行いました。\n当時制作したサイト：https://github.com/Seigo2058/oasa13-ebetsu",
  },
  {
    date: "2024年4月",
    text: "北海道情報大学 情報メディア学部に入学 / 自主ゼミ「デザイン道場ゼミ」に参加",
    tags: ["大学"],
    detail:
      "大学に入り、本格的に情報やWebに関する知識、デザインを学び始めました。1年生から2年生まで所属した「デザイン道場ゼミ」では、ゼミの公式Webサイトを制作し、構成からデザイン、コーディングまでを学生3名で協力して行いました(現在は非公開)。",
    photos: [
      { src: university1, alt: "ノートPCを囲んで作業するゼミのメンバー" },
      { src: university2, alt: "デザイン道場ゼミの公式Webサイト" },
    ],
  },
  {
    date: "2024年6月",
    text: "学内コンテスト「学生チャレンジプログラム」採択、江別市を舞台にしたRPGを制作",
    tags: ["大学", "プロジェクト"],
    detail:
      "江別市に住みながら、札幌市に遊びに行ってしまう大学生に向けて、江別市内の観光を提案するWebアプリ版のRPGを制作しました。私はプロジェクトリーダーとしてスタートし、EBRIやアースドリーム角山農場などの運営者から取材しました。実際の制作は技術的な問題とメンバー間のコミュニケーション不足で上手くいかず、完成前に頓挫してしまいました。ただ、アポを取って取材に行くことやプロジェクトを運営することの難しさなど、今後の活動に活かされる成功や失敗を経験できました。",
    photos: [
      { src: rpg1, alt: "展示施設で説明を聞く学生たち" },
      { src: rpg2, alt: "展示品を見学する学生たち" },
    ],
  },
  {
    date: "2024年8月",
    text: "マレーシア短期留学(10日間)",
    tags: ["大学", "海外"],
    detail:
      "人生初の海外留学で、マレーシア・クアラルンプールにあるUCSI大学に10日間行きました。英語の授業や文化体験・企業訪問をし、現地の学生とも交流しました。短い期間の留学でしたが、海外の街で学生のみで交通機関を乗り継いで観光する経験は、何事もやってみればできると気づくきっかけになりました。",
    photos: [
      { src: malaysia1, alt: "AI INNOVATION CENTERで説明を聞く学生たち" },
      { src: malaysia2, alt: "夜にライトアップされたペトロナスツインタワー" },
    ],
  },
  {
    date: "2025年2月",
    text: "ピッチコンテスト「HOKKAIDO INNOVATION HUNTER」に「学生チャレンジプログラム」のプロジェクトで参加",
    tags: ["学外", "イベント"],
    detail:
      "「学生チャレンジプログラム」でピッチコンテストに出場しました。今まで行ってきたプロジェクトを5分に短くまとめてプレゼン資料を作成し、観客に向けて説明しました。",
    slides: {
      src: "https://embed.figma.com/slides/doNPVZJecLn6GVgTY8uXKF/%E6%B1%9F%E5%88%A5%E3%82%B2%E3%83%BC%E3%83%A0%E9%96%8B%E7%99%BA_%E3%83%94%E3%83%83%E3%83%81%E3%82%B3%E3%83%B3%E3%83%86%E3%82%B9%E3%83%88?node-id=83-631&embed-host=share",
      title: "江別ゲーム開発のピッチコンテスト発表スライド",
    },
  },
  {
    date: "2025年4月",
    text: "学内の国際情報プログラム(IIP)に参加",
    tags: ["大学"],
    detail:
      "このプログラムは、情報メディア・経営・システムの幅広い知識を英語を通して学ぶプログラムです。毎週異なる授業テーマに沿って、英語でディスカッションを行う授業もしました。",
  },
  {
    date: "2026年1月",
    text: "安田研究室に21期生として所属決定",
    tags: ["大学"],
    detail:
      "3年次から配属されるゼミで、主に企業とのプロジェクトを行う安田研究室に、面談による選考を経て配属されました。",
  },
  {
    date: "2026年2月",
    text: "「HACK FOR IMPACT 共創で未来を生み出すハッカソン」に参加",
    tags: ["学外", "イベント"],
    detail:
      "HBA様主催のハッカソンに参加しました。学生プロジェクトの人集めが難しいという課題に対して、プロジェクトを運営する人とスキルを持っている人をマッチングするアイデアをグループ4名で考え、Webアプリのモックアップを制作しました。私は、アイデア出しとスライドの作成を担当しました。",
  },
  {
    date: "2026年4月",
    text: "株式会社エレメントでWebエンジニアインターン開始",
    tags: ["インターン"],
    detail:
      "札幌市に拠点を置くWebマーケティング会社で長期インターンを行っております。WordPressの保守管理を行うWebエンジニアとして、インターンを開始しました。セキュリティの更新やサイトの部分的な修正を3ヶ月ほど、社員のエンジニアさんの下で実施しました。その後は、Webコンテンツ制作業務の効率化のための自動化ツール制作を行っています。 主にスプレッドシートでGASを使って、GA4やGSCなどのAPIと連携し、収集したデータを特定の業務の効率化に活用するツールを作成しました。",
  },
  {
    date: "2026年4月",
    text: "北大未来開拓倶楽部・マーケティングゼミで運営メンバーに",
    tags: ["学外"],
    detail:
      "大学では学べない、社会と接続する知識を学ぶことを目的とした北大中心の勉強会やプロジェクトを行う団体のうちの1つ、マーケティングゼミに運営メンバーとして加わりました。講師の経営者とゼミ長の学生と毎週会議をして、学生生活を豊かにするマーケティングの知識が学べる企画を考えています。毎月10名以上の参加者を集めて、開催しています。",
  },
  {
    date: "2026年6月",
    text: "学内Webデザインコンテストで優秀賞",
    tags: ["大学"],
    detail:
      "大学内で毎年開催されるWebデザインコンテストで、ヒグマ問題を題材にしたWebサイトを制作し、フリー部門最高賞の優秀賞を獲得しました。詳しくは、作品ページで紹介しています。",
  },
  {
    date: "2026年6月",
    text: "産学連携プロジェクト「Creative Meet UP」でエスピー工研様と安田研究室Aチームでプロジェクトを実施",
    tags: ["大学", "プロジェクト"],
    detail:
      "安田研究室での学生プロジェクトとして、札幌の金属加工会社・株式会社エスピー工研様とのプロジェクトを行いました。会社の若者の人材不足という課題に対して、若者に魅力的な会社紹介資料とリクルートサイトを制作しました。私は、チーム全体のマネジメントとリクルートサイトのコーディングを担当しました。",
    photos: [
      { src: spKoken1, alt: "エスピー工研の方との打ち合わせ" },
      { src: spKoken2, alt: "作業着と溶接面を着けた溶接の体験" },
    ],
  },
  {
    date: "2026年8月",
    text: "「国際コラボレーション」Web部門に参加(20日間・タイ)",
    tags: ["大学", "海外"],
    detail:
      "Webデザインコンテストほか、学内4コンテストで選ばれた12名の学生が参加し、同じくタイのRMUTTからも12名が参加しました。北海道で10日間・バンコクで10日間のプログラムで、Web制作の4名のチームで「海外旅行でのアレルギーの不安を解消する」Webアプリを開発しました。私は、チームでのアイデア出しや調査、個別でWebアプリのコーディングを行いました。",
    photos: [
      { src: thailand1, alt: "タイの学生と相談しながら開発する様子" },
      { src: thailand2, alt: "3rd PRIZEの表彰を受ける様子" },
    ],
  },
  {
    date: "2026年9月",
    text: "「SAPPORO IT CAMP 2026」準優勝",
    tags: ["学外", "イベント"],
    detail:
      "札幌市が主催する札幌のIT企業と学生をつなぐ、3日間のイベントです。最初に個別でアイデア出しをし、魅力的なアイデアに賛同して、開発するチームを結成しました。1チーム4名にメンターとして札幌のIT企業1社がつき、アイデアをノーコードツールで開発しました。私のチームは札幌でベンチに座りたい人に向けて、ベンチ探しを手助けするアプリを開発し、私はDB設計とプレゼン資料の作成を担当しました。3日目にプレゼンを行い、8チーム中準優勝をいただきました。",
    slides: {
      src: "https://www.canva.com/design/DAHUAtKkxZs/6rfIRodXqBLu52CDQQW7Lw/view?embed",
      title: "SAPPORO IT CAMP 2026 デジタルガレージチームの発表スライド",
    },
  },
  {
    date: "2026年9月",
    text: "安田研究室・台湾合宿(7日間)",
    tags: ["大学", "海外"],
    detail:
      "安田研究室の3年生メインで、台湾の各地を研修する合宿を行いました。Gear8様(Web制作会社)やTSMC、台中科技大などを訪問し、台湾のITや文化を体験しました。台中科技大では現地学生と交流し、お互いの研究室を紹介しあったり、台湾のレモンティーを一緒に作ったりしました。",
    photos: [
      { src: taiwan1, alt: "会議室で説明を聞く学生たち" },
      { src: taiwan2, alt: "展示を見学する学生たち" },
    ],
  },
  {
    date: "2026年10月",
    text: "「SMFコトバワークショップ2026」個人賞1位",
    tags: ["学外", "イベント"],
    detail:
      "プロのコピーライターの方々から直接レクチャーを受けられる、コピーライティングワークショップに参加しました。初めに、コピーライターのイロハを教わり、その後2つのテーマに沿ってコピーライティングを体験しました。本番の実際のサービスをテーマに考えたコピーが、個人賞で1位を獲得しました。\n受賞が紹介された記事：https://www.do-johodai.ac.jp/topics/9700655/",
    photos: [
      { src: smf1, alt: "個人賞1位の発表スライドの前で話す様子" },
      { src: smf2, alt: "コピーの案を書いた手書きのメモ" },
    ],
  },
];
