import React from "react";
import { Mail, MessageCircle, Twitter } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Let’s Connect 👋
      </h1>

      <p className="max-w-2xl text-gray-300 mb-8">
        I’d love to hear from you! Whether you’ve got a question, an idea, or
        just want to say hi, my inbox and DMs are always open. Don’t be shy —
        I’ll get back to you as soon as I can. ✨
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* WhatsApp */}
        <a
          href="https://wa.me/2348012345678" // replace with your WhatsApp number
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full 
                     font-medium shadow-md hover:bg-green-400 transition"
        >
          <MessageCircle size={18} />
          WhatsApp Me
        </a>

        {/* Email */}
        <a
          href="mailto:adewara@example.com"
          className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-full 
                     font-medium shadow-md hover:bg-yellow-300 transition"
        >
          <Mail size={18} />
          Send Email
        </a>

        {/* Twitter */}
        <a
          href="https://twitter.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-sky-500 text-white px-6 py-3 rounded-full 
                     font-medium shadow-md hover:bg-sky-400 transition"
        >
          <Twitter size={18} />
          DM on Twitter
        </a>
      </div>
    </section>
  );
};

export default Contact;
