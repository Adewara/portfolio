import { StaticImageData } from "next/image";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string | StaticImageData;
  link?: string;
};

// LATER; add github and demo links to each project

export const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A modern responsive portfolio built with Next.js, TailwindCSS, and Framer Motion.",
    image: "/images/projects/portfolio.png",
    link: "https://adewara.vercel.com",
  },
  {
    id: 2,
    title: "Football Blog",
    description:
      "A football blog platform with bookmarks, dashboard, and article management.",
    image: "/images/projects/football-blog.png",
    link: "https://yourblog.com",
  },
  {
    id: 3,
    title: "Dashboard App",
    description:
      "A dashboard for managing blog posts with a sidebar, modals, and smooth UX.",
    image: "/images/projects/dashboard.png",
    link: "https://yourdashboard.com",
  },
  {
    id: 4,
    title: "E-commerce Store",
    description:
      "An online store with product pages, shopping cart, and Stripe checkout.",
    image: "/images/projects/store.png",
    link: "https://yourecommerce.com",
  },
];
