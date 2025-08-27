export interface BlogPost {
  id: number;
  title: string;
  topic: string;
  description: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with HTML",
    topic: "HTML",
    description:
      "A beginner-friendly introduction to structuring web pages with HTML.",
  },
  {
    id: 2,
    title: "Mastering Flexbox Layouts",
    topic: "CSS",
    description: "Learn how to create responsive layouts with CSS Flexbox.",
  },
  {
    id: 3,
    title: "CSS Grid for Modern Web Design",
    topic: "CSS",
    description: "An overview of building complex layouts with CSS Grid.",
  },
  {
    id: 4,
    title: "Understanding JavaScript Closures",
    topic: "JavaScript",
    description: "A deep dive into closures and how they work in JavaScript.",
  },
  {
    id: 5,
    title: "TypeScript Basics",
    topic: "TypeScript",
    description:
      "A guide to getting started with TypeScript for scalable JavaScript apps.",
  },
  {
    id: 6,
    title: "React Components 101",
    topic: "React",
    description: "An introduction to building reusable UI components in React.",
  },

  {
    id: 7,
    title: "Styling with Tailwind CSS",
    topic: "CSS",
    description: "How to rapidly build modern websites using Tailwind CSS.",
  },
  {
    id: 8,
    title: "Git & GitHub Workflow",
    topic: "Git",
    description:
      "Master the essential Git commands and GitHub collaboration workflow.",
  },
  {
    id: 9,
    title: "Deploying with Vercel",
    topic: "Deployment",
    description:
      "A quick guide to deploying your frontend projects with Vercel.",
  },
];
