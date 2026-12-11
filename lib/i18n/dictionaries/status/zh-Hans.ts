import type { StatusMessages } from "./ja";

const messages: StatusMessages = {
  notFound: {
    label: "找不到页面",
    heading: "找不到\n页面",
    body: [
      "您要查找的页面可能已被移动或删除。",
      "请确认网址后，从首页重新查找。",
    ],
  },
  toTop: "返回首页",
};

export default messages;
