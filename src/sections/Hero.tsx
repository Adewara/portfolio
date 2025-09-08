import Button from "../components/Button";

const Hero = () => {
  return (
    <section id="hero" className="flex h-dvh pt-20 lg:pt-0 scroll-mt-20">
      <div className="flex flex-col justify-center items-start gap-5">
        <h1 className="text-2xl text-accent-3">Welcome🎉</h1>
        <h2 className="lg:text-6xl md:text-5xl text-4xl font-display leading-tight font-medium">
          I build things for the web
        </h2>
        <p className="mb-6 text-md text-accent-3">
          I&apos;m a front-end developer, proficient in a wide range of modern
          technologies and frameworks. From simple landing pages to complex,
          full-scale web applications, I specialize in crafting intuitive
          interfaces that not only look great but also feel seamless to use. I
          enjoy transforming ideas into clean, scalable, and user-friendly
          digital experiences—front-end solutions that work beautifully across
          devices, accessible to everyone, and tailored to meet both creative
          and business goals.
        </p>
        <Button className="mx-auto block sm:mx-0 sm:inline-flex">
          Download Resume
        </Button>
      </div>
    </section>
  );
};

export default Hero;
