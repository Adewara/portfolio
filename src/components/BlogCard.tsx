import React from "react";
import { BlogPost } from "../data/blogPosts";
import { Folder, ArrowRightCircle } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div
      className="relative flex flex-col bg-white/5 backdrop-blur-lg border border-white/10 
                 rounded-xl p-5 shadow-sm cursor-pointer 
                 transition-transform duration-300 hover:scale-105 hover:bg-white/10 group"
    >
      {/* Top Left Folder Icon */}
      <Folder className="w-5 h-5 text-accent-3 mb-3" />

      {/* Title + Topic */}
      <div className="mb-3">
        <h2 className="text-lg font-semibold">{post.title}</h2>
        <span className="text-sm text-accent-3">{post.topic}</span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-400 flex-1">{post.description}</p>

      {/* Bottom Right Redirect Icon */}
      <div className="absolute bottom-4 right-4">
        <ArrowRightCircle className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );
};

export default BlogCard;
