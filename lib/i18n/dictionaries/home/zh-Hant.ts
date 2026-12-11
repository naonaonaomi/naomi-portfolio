import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  tagline: "遊戲網站，從設計到實作。",
  work: {
    title: "虛構遊戲官方網站",
    description: "完全原創 IP 遊戲的官方資訊中心。",
    visit: "造訪網站",
    meta: {
      year: "製作年份",
      role: "負責",
      roleValue: "設計 · 實作",
      stack: "使用技術",
    },
    notes: [
      { term: "概念", body: "解說將寫在這裡。" },
      { term: "設計", body: "解說將寫在這裡。" },
      { term: "實作", body: "解說將寫在這裡。" },
    ],
  },
  profile: [
    { heading: "簡介", body: "自我介紹將寫在這裡。" },
    { heading: "技能", body: "技能將寫在這裡。" },
    { heading: "經歷", body: "經歷將寫在這裡。" },
  ],
};

export default messages;
