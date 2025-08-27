import React from "react";
import { blogPosts } from "../data/blogPosts";
import BlogCard from "@/components/BlogCard";

const Blog: React.FC = () => {
  return (
    <section id="blog" className="min-h-screen py-16">
      <h1 className="text-6xl font-bold text-center mb-6">Blog</h1>
      <p className="text-center max-w-2xl mx-auto mb-12 text-gray-400">
        Thoughts, tutorials, and insights from my journey in web development.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default Blog;
