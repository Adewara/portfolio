import React from "react";
import { BlogPost } from "../data/blogPosts";
import { Folder } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div
      className="relative bg-white/3 backdrop-blur-lg border border-white/6 rounded-lg p-4 
                 shadow-sm transition-transform duration-300 hover:scale-105 hover:bg-white/10"
    >
      <h2 className="text-lg font-semibold mb-1">{post.title}</h2>
      <p className="text-xs text-gray-400 mb-4">{post.description}</p>

      {/* Bottom right icon + topic */}
      <div
        className="absolute bottom-3 right-3 flex items-center gap-1.5 
                   opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      >
        <Folder size={16} />
        <span className="text-xs">{post.topic}</span>
      </div>
    </div>
  );
};

export default BlogCard;
