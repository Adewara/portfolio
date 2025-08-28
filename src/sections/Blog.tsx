import React from "react";
import { blogPosts } from "../data/blogPosts";
import BlogCard from "@/components/BlogCard";

const Blog: React.FC = () => {
  return (
    <section id="blog" className="h-screen py-20">
      <div className="flex flex-col justify-center items-start gap-5 h-full">
        <h2 className="text-2xl font-semibold mb-6 text-center uppercase text-accent-3 pl-5">
          Blog
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
