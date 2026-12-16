import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  work: {
    title: "[Work] Post-Launch Official Site for the Fictional Game “{game}”",
    description: "An official information hub for a game with a fully original IP.",
    visit: "Visit the site",
    site: "Website",
    source: "Source Code",
    meta: {
      period: "Period",
      periodValue: "July–December 2026 (approx. 220 hours)",
      role: "Scope",
      roleValue: "Planning, Information Architecture, UI Design, Front-End Implementation",
      environment: "Environment",
      environmentValue: "Images were edited in {tool}. Built with {stack}.",
    },
    overview: "Overview",
    documents: "Documents",
  },
  profile: {
    about: {
      heading: "Profile",
      lines: [
        "After working in system development, operation and maintenance, I moved into web front-end development.",
        "I am now working on self-initiated projects, aiming to become a web designer who conveys the appeal of games and entertainment works.",
        "Building on my development experience, I value web design that expresses the world of a work while also caring for clear information, usability, and display speed.",
      ],
    },
    skills: {
      design: {
        name: "Design",
        items: ["Information Architecture", "Screen Design", "UI Improvement", "Responsive Design"],
      },
      frontend: ["Component Design"],
      tools: {
        tool: "Tool",
        usage: "Used for",
        usages: {
          clipStudio: "Image editing, graphics, and UI parts",
          git: "Version control",
          chatGpt: "Exploring design ideas and generating images",
          claudeCode: "Implementation and revision support",
        },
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
