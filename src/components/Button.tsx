type Props = {
  children: string;
};

export default function Button({ children }: Props) {
  return (
    <button className="bg-yellow-600 py-8 px-16 cursor-pointer hover:bg-yellow-950 transition-colors duration-400 text-xl font-serif font-semibold">
      {children}
    </button>
  );
}
