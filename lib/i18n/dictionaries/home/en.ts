import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  work: {
    title: "[Work] Post-Launch Official Site for the Fictional Game “{game}”",
    description: "An official information hub for a game with a fully original IP.",
    visit: "Visit site",
    meta: {
      period: "Period",
      periodValue: "July–December 2026 (approx. 220 hours)",
      role: "Role",
      roleValue: "Planning, Information Architecture, Design, Coding",
      stack: "Stack",
    },
    overview: "Overview",
    documents: "Documents",
  },
  profile: {
    about: {
      heading: "Profile",
      lines: [
        "Building on my development experience, I aim to be a web designer who conveys the world and appeal of a work while also pursuing ease of use.",
      ],
    },
    skills: {
      heading: "Skills",
      design: {
        name: "Design",
        items: ["Screen Design", "UI Improvement", "Responsive Design", "Component Design"],
      },
    },
    career: {
      heading: "Career",
      items: [
        { period: "2020.04 – 2024.01", role: "System Development, Operation and Maintenance" },
        { period: "2024.02 – 2025.07", role: "Web System Development" },
        { period: "2025.08 – 2026.10", role: "Web Front-End Development" },
      ],
    },
  },
};

export default messages;
