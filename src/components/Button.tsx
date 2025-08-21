type Props = {
  children: string;
};

export default function Button({ children }: Props) {
  return (
    <div>
      <button className="bg-accent-3 text-background py-6 px-12 cursor-pointer hover:bg-accent-2 transition-colors duration-400 text-xl font-serif font-semibold rounded">
        {children}
      </button>
    </div>
  );
}
