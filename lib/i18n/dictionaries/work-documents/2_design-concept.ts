import type { DesignPart, WorkDocument } from "./types";

// 「デザインコンセプト」のタブ
const tab: WorkDocument<DesignPart> = {
  name: "デザインコンセプト",
  topics: [
    {
      label: "テーマ",
      parts: [
        { kind: "keywords", items: ["デジタル", "近未来", "スピーディー"] },
      ],
    },
    {
      label: "モチーフ",
      parts: [
        {
          kind: "motifs",
          items: [
            { icon: "machine", name: "機械感",             shapes: ["斜線・斜めのカット", "角を切り落とした形状", "平行四辺形"] },
            { icon: "monitor", name: "デジタル・モニター", shapes: ["ブラケット装飾", "グリッド", "スキャンライン", "半透明パネル"] },
            { icon: "circuit", name: "電子回路・基板",     shapes: ["折れ曲がるライン", "幾何学装飾"] },
          ],
        },
      ],
    },
    {
      label: "配色",
      parts: [
        {
          kind: "colors",
          items: [
            { code: "#F5F5F5", name: "白",     reason: "真っ白より、明度を下げてコントラストを和らげます" },
            { code: "#252736", name: "黒",     reason: "青みでライム色を際立たせます" },
            { code: "#C6FF33", name: "ライム", reason: "自然界で少ない、デジタルな色" },
            { code: "#7F3CEE", name: "紫",     reason: "ゴーストを表す、不気味な色" },
          ],
        },
      ],
    },
    {
      label: "使用フォント",
      parts: [
        {
          kind: "fonts",
          items: [
            {
              names: [{ font: "goldman", text: "Goldman（700）" }],
              usage: "セクション見出し",
              reason: "メカニックで力強く、派手すぎないので、スクロール時にも目立ちます",
            },
            {
              names: [{ font: "orbitron", text: "Orbitron（800）" }],
              usage: "システムカードの見出し",
              reason: "近未来の端末を連想させ、作品の没入感を高める目的です",
            },
            {
              names: [{ font: "audiowide", text: "Audiowide（400）" }],
              usage: "メニュー",
              reason: "世界観は維持しつつ、複数並んだ時の圧迫感を減らします",
            },
            {
              names: [
                { font: "arimo",      text: "Arimo" },
                { font: "gelasio",    text: "Gelasio" },
                { font: "notoSansJp", text: "Notoシリーズ" },
              ],
              usage: "本文、各言語の文字",
              reason: "周囲となじんで、違和感なく読めるフォントです",
            },
          ],
        },
      ],
    },
  ],
};

export default tab;
