import React from "react";
import { Mail, MessageCircle, X } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Let’s Build Something Amazing ✨
      </h1>

      <p className="max-w-2xl text-gray-300 mb-8">
        Got an idea, a project, or just some inspiration to share? I’d love to
        collaborate and turn thoughts into reality. Let’s create, innovate, and
        make magic together. 🚀
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* WhatsApp */}
        <a
          href="https://wa.me/2349042692212"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full 
             font-medium shadow-md hover:bg-green-600 transition-all duration-300 ease-in-out"
        >
          <MessageCircle size={18} />
          WhatsApp Me
        </a>

        {/* Email */}
        <a
          href="mailto:adewaradan@gmail.com"
          className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-full 
             font-medium shadow-md hover:bg-yellow-300 transition-all duration-300 ease-in-out"
        >
          <Mail size={18} />
          Send Email
        </a>

        {/* X */}
        <a
          href="https://x.com/great_vado"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full 
             font-medium shadow-md hover:bg-neutral-800 transition-all duration-300 ease-in-out"
        >
          <X size={18} />
          DM on X
        </a>
      </div>
    </section>
  );
};

export default Contact;
