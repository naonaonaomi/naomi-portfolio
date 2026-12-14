import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  work: {
    label: "Work",
    title: "Official Site for a Fictional Game",
    description: "An official information hub for a game with a fully original IP.",
    visit: "Visit site",
    meta: {
      year: "Year",
      role: "Role",
      roleValue: "Design & Implementation",
      stack: "Stack",
    },
    notes: [
      { term: "Project Overview", body: "Notes will be written here." },
      { term: "Project Intent", body: "Notes will be written here." },
    ],
  },
  profile: [
    { heading: "Profile", body: "A self-introduction will be written here." },
    { heading: "Skills", body: "Skills will be written here." },
    { heading: "Career", body: "Career history will be written here." },
  ],
};

export default messages;
