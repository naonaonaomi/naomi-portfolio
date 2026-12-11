import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  tagline: "游戏网站，从设计到实现。",
  work: {
    title: "虚构游戏官方网站",
    description: "完全原创 IP 游戏的官方信息中心。",
    visit: "访问网站",
    meta: {
      year: "制作年份",
      role: "负责",
      roleValue: "设计 · 实现",
      stack: "使用技术",
    },
    notes: [
      { term: "概念", body: "解说将写在这里。" },
      { term: "设计", body: "解说将写在这里。" },
      { term: "实现", body: "解说将写在这里。" },
    ],
  },
  profile: [
    { heading: "简介", body: "自我介绍将写在这里。" },
    { heading: "技能", body: "技能将写在这里。" },
    { heading: "经历", body: "经历将写在这里。" },
  ],
};

export default messages;
