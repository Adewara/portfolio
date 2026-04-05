export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A modern responsive portfolio built with Next.js, TailwindCSS, and Framer Motion.",
    image: "/images/portfolio.png",
    link: "https://adewara.vercel.app",
    github: "https://github.com/adewara/portfolio",
  },
  {
    id: 2,
    title: "Football Blog",
    description:
      "A football blog with bookmarks, authentication and article management.",
    image: "/images/football-blog.png",
    link: "https://football-blog-project.netlify.app",
    github: "https://github.com/adewara/football-blog",
  },

  {
    id: 3,
    title: "Signalist App",
    description:
      "An app for monitoring investments in the stock market",
    image: "/images/portfolio.png",
    link: "https://signalist-stocks-app.com",
    github: "https://github.com/adewara/signalist",
  },

  //
  //
  // {
  //   id: 4,
  //   title: "E-commerce Store",
  //   description:
  //     "An online store with product pages, shopping cart, and Stripe checkout.",
  //   image: "/images/portfolio.png",
  //   link: "https://yourecommerce.com",
  //   github: "https://github.com/adewara/football-blog",
  // },
];
