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

// 想定するユーザーの1件
export type Persona = {
  tag: string;     // メインターゲットなどの区分
  name: string;    // どんな人か
  needs: string[]; // その人が求めていること
};

// どのタブでも使える本文のひとかたまり
export type BasicPart =
  | { kind: "text"; lines: string[] }  // 文章。1要素が1行
  | { kind: "list"; items: string[] }; // 箇条書き

// 「プロジェクト概要」のタブで使える本文
export type ProjectPart =
  | BasicPart
  | { kind: "goals"; lead: string; items: string[] } // 番号を付けて並べる目標
  | { kind: "personas"; items: Persona[] };          // 想定するユーザー

// 「デザインコンセプト」のタブで使える本文
export type DesignPart =
  | BasicPart
  | { kind: "keywords"; items: string[] }    // 横に並べる短い言葉
  | { kind: "colors"; items: ColorSample[] } // 色見本
  | { kind: "fonts"; items: FontSample[] };  // 書体見本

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
