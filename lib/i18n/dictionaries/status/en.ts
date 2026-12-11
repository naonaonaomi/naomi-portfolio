import type { StatusMessages } from "./ja";

const messages: StatusMessages = {
  notFound: {
    label: "Page not found",
    heading: "Page\nnot found",
    body: [
      "The page you are looking for may have been moved or deleted. ",
      "Please check the URL, or start again from the top page.",
    ],
  },
  toTop: "Back to top page",
};

export default messages;
