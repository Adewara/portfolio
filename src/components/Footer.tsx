import { FaXTwitter, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="flex gap-6 items-center justify-center border-t-2 border-yellow-500 h-20">
      <a
        href="https://github.com/adewara"
        target="_blank"
        rel="noopener noreferrer"
        className="text-2xl hover:text-yellow-500 transition-colors"
      >
        <FaGithub />
      </a>

      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-2xl hover:text-yellow-500 transition-colors"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://x.com/great_vado"
        target="_blank"
        rel="noopener noreferrer"
        className="text-2xl hover:text-yellow-500 transition-colors"
      >
        <FaXTwitter />
      </a>

      <a
        href="https://wa.me/+2349042692212"
        target="_blank"
        rel="noopener noreferrer"
        className="text-2xl hover:text-green-500 transition-colors"
      >
        <FaWhatsapp />
      </a>
    </footer>
  );
}
