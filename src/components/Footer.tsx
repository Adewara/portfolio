import { FaXTwitter, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className=" h-20">
      <div className="flex gap-6 items-center justify-center">
        <a
          href="https://github.com/adewara"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-deep-brown text-white hover:bg-gray-800 transition-colors duration-500"
        >
          <FaGithub className="text-xl" />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-deep-brown text-white hover:bg-blue-700 transition-colors duration-500"
        >
          <FaLinkedin className="text-xl" />
        </a>

        <a
          href="https://x.com/great_vado"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-deep-brown text-white hover:bg-black transition-colors duration-500"
        >
          <FaXTwitter className="text-xl" />
        </a>

        <a
          href="https://wa.me/+2349042692212"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center rounded-full bg-deep-brown text-white hover:bg-green-600 transition-colors duration-500"
        >
          <FaWhatsapp className="text-xl" />
        </a>
      </div>
    </footer>
  );
}
