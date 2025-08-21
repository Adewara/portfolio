type Props = {
  children: string;
};

export default function Navbar({ children }: Props) {
  return (
    <nav className="flex align-middle font-sans justify-center font-bold text-4xl py-4 h-20">
      {children}
    </nav>
  );
}
