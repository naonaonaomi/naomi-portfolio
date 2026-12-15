import type { SampleFont } from "@/lib/fonts";

// 書体見本の1件
export type FontSample = {
  names: { font: SampleFont; text: string }[]; // 書体の名前と、その書体。1件が1行
  usage: string;                               // 使っている場所
  reason: string;                              // この書体を選んだ理由
};

// 色見本の1件
export type ColorSample = {
  code: string;   // カラーコード（#F5F5F5 など、# と6桁）
  name: string;   // 色の名前
  reason: string; // この色を選んだ理由
};

// ターゲットのカードに付けるアイコンの名前
export type PersonaIcon = "fan" | "newcomer";

// 想定するユーザーの1件
export type Persona = {
  icon: PersonaIcon; // 見出しに付けるアイコン
  tag: string;       // メインターゲットなどの区分
  name: string;      // どんな人か
  needs: string[];   // その人が求めていること
};

// どのタブでも使える本文のひとかたまり
export type BasicPart =
  | { kind: "text"; lines: string[] }  // 文章。1要素が1行
  | { kind: "list"; items: string[] }; // 箇条書き

// 「プロジェクト概要」のタブで使える本文
export type ProjectPart =
  | BasicPart
  | { kind: "goals"; lead: string; items: string[] } // 並べて出す目標
  | { kind: "personas"; items: Persona[] };          // 想定するユーザー

// モチーフのカードに付けるアイコンの名前
export type MotifIcon = "machine" | "monitor" | "circuit";

// モチーフの1件
export type Motif = {
  icon: MotifIcon;  // 見出しに付けるアイコン
  name: string;     // モチーフの名前
  shapes: string[]; // モチーフを表す形
};

// 「デザインコンセプト」のタブで使える本文
export type DesignPart =
  | BasicPart
  | { kind: "keywords"; items: string[] }    // 横に並べる短い言葉
  | { kind: "motifs"; items: Motif[] }       // モチーフの一覧
  | { kind: "colors"; items: ColorSample[] } // 色見本
  | { kind: "fonts"; items: FontSample[] };  // 書体見本

// 「実装の工夫」のカードに付けるアイコンの名前
export type FeatureIcon = "responsive" | "speed" | "accessibility" | "search";

// 「サイト概要」のタブで使える本文
export type SitePart =
  | BasicPart
  | { kind: "pages"; items: { name: string; sections?: string[] }[] }  // ページの一覧。sections はページ内の区切り
  | { kind: "stats"; items: { value: string; unit: string }[] }        // 大きく出す数字と、その単位
  | { kind: "features"; items: { icon: FeatureIcon; title: string; points: string[] }[] }; // 見出し付きの箇条書きを並べたカード

// 「ゲーム概要」のタブで使える本文
export type GamePart =
  | BasicPart
  | { kind: "keywords"; items: string[] }; // 横に並べる短い言葉

// 工程のカードに付けるアイコンの名前
export type ProcessIcon = "brief" | "research" | "idea" | "draft" | "code";

// 工程の説明のひとかたまり
export type ProcessDetail =
  | { card: { icon: ProcessIcon; name: string }; lines: string[] } // カード。name は見出し、lines は1要素が1行
  | { badges: string[] };                                          // 横に並べる短い言葉

// 制作の工程の1件
export type ProcessStep = {
  label: string;            // 01 などの番号
  title: string;            // 工程の名前
  details: ProcessDetail[]; // 説明
};

// 「制作プロセス」のタブの資料
export type ProcessDocument = {
  name: string; // タブに出す名前
  steps: ProcessStep[];
};

// 小見出しと、その下の本文
export type DocumentTopic<Part = BasicPart> = {
  label: string;
  parts: Part[];
};

// タブ1つ分の資料
export type WorkDocument<Part = BasicPart> = {
  name: string; // タブに出す名前
  topics: DocumentTopic<Part>[];
};
