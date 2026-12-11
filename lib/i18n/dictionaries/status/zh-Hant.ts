import type { StatusMessages } from "./ja";

const messages: StatusMessages = {
  notFound: {
    label: "找不到頁面",
    heading: "找不到\n頁面",
    body: [
      "您要尋找的頁面可能已被移動或刪除。",
      "請確認網址後，從首頁重新尋找。",
    ],
  },
  toTop: "返回首頁",
};

export default messages;
