// 404ページの文章
const messages = {
  notFound: {
    label: "ページが見つかりません",     // タブに出す名前
    heading: "ページが\n見つかりません", // \n は改行の位置
    // 文と文の間は、PCの幅だけで改行する
    body: [
      "お探しのページは、移動または削除された可能性があります。",
      "URLをご確認のうえ、トップページからお探しください。",
    ],
  },
  toTop: "トップページへ戻る",
};

export type StatusMessages = typeof messages;

export default messages;
