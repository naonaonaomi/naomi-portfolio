import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  tagline: "Game websites, from design to implementation.",
  work: {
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
      { term: "Concept", body: "Notes will be written here." },
      { term: "Design", body: "Notes will be written here." },
      { term: "Implementation", body: "Notes will be written here." },
    ],
  },
  profile: [
    { heading: "Profile", body: "A self-introduction will be written here." },
    { heading: "Skills", body: "Skills will be written here." },
    { heading: "Career", body: "Career history will be written here." },
  ],
};

export default messages;
