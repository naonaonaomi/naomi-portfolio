import type { StatusMessages } from "./ja";

const messages: StatusMessages = {
  notFound: {
    label: "페이지를 찾을 수 없습니다",
    heading: "페이지를\n찾을 수 없습니다",
    body: [
      "찾으시는 페이지가 이동되었거나 삭제되었을 수 있습니다. ",
      "URL을 확인하신 후 톱 페이지에서 다시 찾아 주세요.",
    ],
  },
  toTop: "톱 페이지로 돌아가기",
};

export default messages;
