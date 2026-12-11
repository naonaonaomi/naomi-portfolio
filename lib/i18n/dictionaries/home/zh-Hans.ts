import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  worksLead: "这里是我制作的作品。",
  work: {
    label: "作品",
    title: "虚构游戏官方网站",
    description: "完全原创 IP 游戏的官方信息中心。",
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
