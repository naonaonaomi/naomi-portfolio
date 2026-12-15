import type { WorkDocument } from "./types";

// 「制作プロセス」のタブ
const tab: WorkDocument = {
  name: "制作プロセス",
  topics: [
    {
      label: "制作プロセス",
      parts: [
        { kind: "text", lines: ["ここに制作プロセスを書きます。"] },
      ],
    },
  ],
};

export default tab;
