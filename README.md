# My Portfolio Website

This repository contains the source code for my previous personal portfolio website, designed to showcase my projects, skills, and experience as a software developer. 

Live demo: [https://.adewara.vercel.app]

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)



## Features

- **Modern UI/UX**: Clean, intuitive, and visually engaging design.
- **Responsive Design**: Optimized for various screen sizes, from desktops to mobile devices.
- **Project Showcase**: Dedicated section to highlight key projects with descriptions, links to live demos, and GitHub repositories.
- **Dynamic Content**: Easily manage projects and blog posts through structured data files.
- **Performance**: Built with Next.js for server-side rendering and static site generation benefits.
- **Animations**: Subtle and engaging animations powered by Framer Motion.

## Technologies Used

This project leverages a powerful stack of modern web technologies:

- **Next.js 15.x**: A React framework for building fast, scalable, and SEO-friendly applications.
- **React 19.x**: A JavaScript library for building user interfaces.
- **TypeScript 5.x**: A typed superset of JavaScript that compiles to plain JavaScript, enhancing code quality and developer experience.
- **Tailwind CSS 4.x**: A utility-first CSS framework for rapidly building custom designs.
- **Framer Motion 12.x**: A production-ready motion library for React, enabling fluid animations.
- **Lucide React**: A collection of beautiful and customizable open-source icons.
- **React Icons**: A library for popular icon sets.
- **clsx**: A tiny utility for constructing `className` strings conditionally.

## Project Structure

The project follows a standard Next.js directory structure, with a focus on modularity and maintainability:

```
my-portfolio-website/
├── .next/                    # Next.js build output
├── node_modules/             # Project dependencies
├── public/                   # Static assets (images, favicon, etc.)
│   └── images/
├── src/
│   ├── app/                  # Next.js App Router root
│   │   ├── favicon.ico
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout for the application
│   │   └── page.tsx          # Home page component
│   ├── components/           # Reusable UI components
│   ├── context/              # React Context API for global state (e.g., theme)
│   ├── data/                 # Data files for projects, blog posts, etc.
│   │   ├── blogPosts.ts
│   │   └── projects.ts
│   └── sections/             # Components for distinct sections of the website (e.g., Hero, About, Projects)
├── .gitignore                # Specifies intentionally untracked files to ignore
├── README.md                 # Project README file
├── eslint.config.mjs         # ESLint configuration
├── next-env.d.ts             # TypeScript declaration for Next.js environment variables
├── next.config.ts            # Next.js configuration
├── package-lock.json         # Dependency lock file
├── package.json              # Project metadata and scripts
├── postcss.config.mjs        # PostCSS configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

### Key Files and Directories:

- `src/app/page.tsx`: The main page component that renders the portfolio's homepage.
- `src/app/layout.tsx`: Defines the root layout, including HTML structure, global styles, and context providers.
- `src/data/projects.ts`: Contains an array of `Project` objects, each defining a project to be displayed on the portfolio.
- `src/data/blogPosts.ts`: Contains an array of `BlogPost` objects, intended for a blog section (currently with placeholder "Coming Soon..." posts).
- `src/components/`: Houses various reusable React components used throughout the site.
- `src/sections/`: Organizes larger, section-specific components, improving code organization for different parts of the portfolio.
- `public/images/`: Stores images used in projects or other parts of the website.
