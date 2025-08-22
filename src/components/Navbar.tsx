type Props = {
  title: string;
};

export default function Navbar({ title }: Props) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="flex align-middle font-sans justify-center font-bold text-4xl py-4 h-20">
      <span
        onClick={handleClick}
        className="hover:text-accent-3 transition-colors duration-500"
      >
        {title}
      </span>
    </nav>
  );
}
