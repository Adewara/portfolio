import { ReactNode } from "react";

interface BoxProps {
  icon: ReactNode;
  label: string;
  rounded?: string;
}

const Box = ({ icon, label, rounded }: BoxProps) => {
  return (
    <div
      className={`border-2 border-accent-3 w-52 h-52 flex flex-col items-center justify-center cursor-pointer 
                  hover:bg-accent-3 hover:text-accent-1 transform hover:scale-103 transition-all duration-500 group ${rounded}`}
    >
      {/* Icon */}
      {icon && (
        <span className="w-14 h-14 text-accent-3 group-hover:text-accent-1 flex items-center justify-center text-5xl">
          {icon}
        </span>
      )}

      {/* Label */}
      <span className="text-lg font-semibold">{label}</span>
    </div>
  );
};

export default Box;
