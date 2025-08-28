import { FaXTwitter, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";
import Icon from "./Icon";

const socials = [
  {
    href: "https://github.com/adewara",
    hover: "hover:bg-gray-800",
    icon: <FaGithub />,
  },
  {
    href: "https://linkedin.com",
    hover: "hover:bg-blue-700",
    icon: <FaLinkedin />,
  },
  {
    href: "https://x.com/great_vado",
    hover: "hover:bg-black",
    icon: <FaXTwitter />,
  },
  {
    href: "https://wa.me/+2349042692212",
    hover: "hover:bg-green-600",
    icon: <FaWhatsapp />,
  },
];

export default function Footer() {
  return (
    <footer className="lg:fixed bottom-0 left-0 w-full h-20 flex items-center justify-center z-10 bg-background">
      <div className="flex gap-6">
        {socials.map(({ href, hover, icon }, index) => (
          <Icon key={index} href={href} hover={hover} size="lg">
            {icon}
          </Icon>
        ))}
      </div>
    </footer>
  );
}
