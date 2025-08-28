import Button from "../components/Button";

const Hero = () => {
  return (
    <section id="home" className="flex h-dvh px-4 xs:px-6 sm:px-10">
      <div className="flex flex-col justify-center items-start gap-5 w-full">
        <h1 className="text-lg xs:text-xl lg:text-2xl text-accent-3">
          Welcome🎉
        </h1>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-6xl font-display leading-tight font-medium">
          I build things for the web
        </h2>
        <p className="mb-6 text-sm xs:text-base text-accent-3 max-w-2xl">
          I&apos;m a front-end developer, proficient in a wide range of modern
          technologies and frameworks. From simple landing pages to complex,
          full-scale web applications, I specialize in crafting intuitive
          interfaces that not only look great but also feel seamless to use. I
          enjoy transforming ideas into clean, scalable, and user-friendly
          digital experiences—front-end solutions that work beautifully across
          devices, accessible to everyone, and tailored to meet both creative
          and business goals.
        </p>
        {/* <div className="w-full flex justify-center lg:justify-start"> */}
        <Button>Download Resume</Button>
        {/* </div> */}
      </div>
    </section>
  );
};

export default Hero;
