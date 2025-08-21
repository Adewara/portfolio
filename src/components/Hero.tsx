import { Folder, User, BookOpen, Mail } from "lucide-react";
import Button from "./Button";
import Box from "./Box";

const Hero = () => {
  return (
    <div className="flex h-[calc(100vh-5.5rem-5rem)]">
      {/* Left side */}
      <div className="w-1/2 flex flex-col justify-center items-start gap-5 px-6">
        <h1 className="text-3xl text-accent-3">Hello👋</h1>
        <h2 className="text-7xl font-display leading-tight">
          I build things for the web
        </h2>
        <p className="mb-6 text-xl font-sans text-accent-3">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta sint
          recusandae ipsa quas officia voluptatibus laudantium totam earum,
          ullam provident similique aspernatur eligendi ab hic?
        </p>
        <Button>Download Resume</Button>
      </div>

      {/* Right side */}
      <div className="w-1/2 flex justify-center items-center p-6">
        <div className="grid grid-cols-2 gap-6">
          <Box icon={<Folder />} label="My Projects" rounded="rounded-tl-2xl" />
          <Box icon={<User />} label="About Me" rounded="rounded-tr-2xl" />
          <Box icon={<BookOpen />} label="My Blog" rounded="rounded-bl-2xl" />
          <Box icon={<Mail />} label="Contact Me" rounded="rounded-br-2xl" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
