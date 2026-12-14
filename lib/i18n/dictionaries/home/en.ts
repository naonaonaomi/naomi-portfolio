import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  work: {
    label: "Work",
    title: "Official Site for a Fictional Game",
    description: "An official information hub for a game with a fully original IP.",
    visit: "Visit site",
    meta: {
      period: "Period",
      periodValue: "July–December 2026 (approx. 200 hours)",
      role: "Role",
      roleValue: "Planning, Information Architecture, Design, Coding",
      tools: "Tools",
      stack: "Stack",
    },
    notes: [
      { term: "Overview", body: "Notes will be written here." },
      { term: "Documents", body: "Notes will be written here." },
    ],
  },
  profile: [
    { heading: "Profile", body: "A self-introduction will be written here." },
    { heading: "Skills", body: "Skills will be written here." },
    { heading: "Career", body: "Career history will be written here." },
  ],
};

export default messages;
