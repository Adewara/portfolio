// src/components/BlogCard.tsx
import React from "react";
import { BlogPost } from "../data/blogPosts";
import { Folder } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div
      className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 
                    shadow-md transition-transform duration-300 hover:scale-105 hover:bg-white/10"
    >
      <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
      <p className="text-sm text-gray-400 mb-6">{post.description}</p>

      {/* Bottom right icon + topic */}
      <div
        className="absolute bottom-4 right-4 flex items-center gap-2 
                      opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      >
        <Folder size={18} />
        <span className="text-sm">{post.topic}</span>
      </div>
    </div>
  );
};

export default BlogCard;
