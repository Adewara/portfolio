import Button from "./Button";

const Hero = () => {
  return (
    <div className="flex h-[calc(100vh-5rem-5rem)]">
      {/* Left side */}
      <div className="flex-1 flex flex-col justify-center items-start gap-5 p-6">
        <h1 className="text-4xl">Hero Section</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta sint
          recusandae ipsa quas officia voluptatibus laudantium totam earum,
          ullam provident similique aspernatur eligendi ab hic?
        </p>
        <Button>Download Resume</Button>
      </div>

      {/* Right side */}
      <div className="flex-1 flex flex-col gap-2 justify-center items-center p-6">
        <div className="border-4 w-20 h-20 rounded-tl-sm"></div>
        <div className="border-4 w-20 h-20 rounded-tr-sm"></div>
        <div className="border-4 w-20 h-20 rounded-bl-sm"></div>
        <div className="border-4 w-20 h-20 rounded-br-sm"></div>
      </div>
    </div>
  );
};

export default Hero;
