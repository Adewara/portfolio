type Props = {
  children: string;
};

export default function Navbar({ children }: Props) {
  return (
    <nav className="flex align-middle font-sans justify-center text-4xl border-2 border-pink-500 py-4 h-20">
      {children}
    </nav>
  );
}
