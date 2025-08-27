import { FaXTwitter, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";

const socials = [
  {
    href: "https://github.com/adewara",
    hover: "hover:bg-gray-800",
    icon: <FaGithub className="text-xl" />,
  },
  {
    href: "https://linkedin.com",
    hover: "hover:bg-blue-700",
    icon: <FaLinkedin className="text-xl" />,
  },
  {
    href: "https://x.com/great_vado",
    hover: "hover:bg-black",
    icon: <FaXTwitter className="text-xl" />,
  },
  {
    href: "https://wa.me/+2349042692212",
    hover: "hover:bg-green-600",
    icon: <FaWhatsapp className="text-xl" />,
  },
];

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full h-20 flex items-center justify-center z-10 bg-background">
      <div className="flex gap-6">
        {socials.map(({ href, hover, icon }, index) => (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-10 h-10 flex items-center justify-center rounded-lg bg-deep-brown text-white transition-colors duration-500 ${hover}`}
          >
            {icon}
          </a>
        ))}
      </div>
    </footer>
  );
}
