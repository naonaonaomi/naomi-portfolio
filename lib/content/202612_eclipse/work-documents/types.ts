import type { SampleFont } from "@/lib/content/202612_eclipse/fonts";

// どのタブでも使える本文
export type BasicPart =
  | { kind: "text"; lines: string[] }  // 文章。1要素が1行
  | { kind: "list"; items: string[] }; // 箇条書き

// 小見出しと本文
type DocumentTopic<Part = BasicPart> = {
  label: string;
  parts: Part[];
};

// タブ1つ分の資料
export type WorkDocument<Part = BasicPart> = {
  name: string; // タブの名前
  topics: DocumentTopic<Part>[];
};

// ターゲットのアイコンの名前
export type PersonaIcon = "fan" | "newcomer";

// ターゲットの1件
type Persona = {
  icon: PersonaIcon;
  tag: string;     // メインターゲットなどの区分
  name: string;    // どんな人か
  needs: string[]; // 求めていること
};

// 「プロジェクト概要」の本文
export type ProjectPart =
  | BasicPart
  | { kind: "goals"; lead: string; items: string[] } // 目標
  | { kind: "personas"; items: Persona[] };          // ターゲット

// モチーフのアイコンの名前
export type MotifIcon = "machine" | "monitor" | "circuit";

// モチーフの1件
type Motif = {
  icon: MotifIcon;
  name: string;
  shapes: string[]; // モチーフを表す形
};

// 色見本の1件
type ColorSample = {
  code: string;   // # と6桁のカラーコード
  name: string;
  reason: string; // 選んだ理由
};

// 書体見本の1件
type FontSample = {
  names: { font: SampleFont; text: string }[]; // 書体と名前。1件が1行
  usage: string;                               // 使っている場所
  reason: string;                              // 選んだ理由
};

// 「デザインコンセプト」の本文
export type DesignPart =
  | BasicPart
  | { kind: "keywords"; items: string[] }    // 短い言葉
  | { kind: "motifs"; items: Motif[] }       // モチーフ
  | { kind: "colors"; items: ColorSample[] } // 色見本
  | { kind: "fonts"; items: FontSample[] };  // 書体見本

// 工程のアイコンの名前
export type ProcessIcon = "brief" | "research" | "idea" | "draft" | "adjust" | "code";

// 工程の説明
type ProcessDetail =
  | { card: { icon: ProcessIcon; name: string }; lines: string[] } // カード。lines は1要素が1行
  | { badges: string[] };                                          // 短い言葉

// 工程の1件
type ProcessStep = {
  label: string; // 01 などの番号
  title: string; // 工程の名前
  details: ProcessDetail[];
};

// 「制作プロセス」の資料
export type ProcessDocument = {
  name: string; // タブの名前
  steps: ProcessStep[];
};

// 「ゲーム概要」の本文
export type GamePart =
  | BasicPart
  | { kind: "keywords"; items: string[] }; // 短い言葉
